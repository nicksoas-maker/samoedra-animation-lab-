import asyncio
import os
import shutil
import uuid
from pathlib import Path
from typing import Dict, Any

from fastapi import FastAPI, File, Form, Header, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel

APP_DIR = Path(__file__).resolve().parent
WORK_DIR = Path(os.getenv("WAN_WORK_DIR", "/tmp/samoedra-wan"))
WAN_REPO = Path(os.getenv("WAN_REPO", "/opt/Wan2.1"))
MODEL_DIR = Path(os.getenv("WAN_MODEL_DIR", "/models/Wan2.1-I2V-14B-480P"))
WAN_PYTHON = os.getenv("WAN_PYTHON", "python")
API_KEY = os.getenv("SAMOEDRA_WAN_API_KEY", "")
MAX_UPLOAD_MB = int(os.getenv("MAX_UPLOAD_MB", "20"))

app = FastAPI(title="SAMOEDRA Wan 2.1 API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("CORS_ORIGINS", "*").split(","),
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type"],
)

jobs: Dict[str, Dict[str, Any]] = {}
gpu_lock = asyncio.Lock()


def check_auth(authorization: str | None):
    if API_KEY and authorization != f"Bearer {API_KEY}":
        raise HTTPException(status_code=401, detail="API key tidak valid.")


@app.get("/health")
async def health():
    return {
        "ok": True,
        "service": "SAMOEDRA Wan 2.1 I2V",
        "model_dir_exists": MODEL_DIR.exists(),
        "wan_repo_exists": (WAN_REPO / "generate.py").exists(),
    }


@app.post("/v1/generate")
async def generate(
    image: UploadFile = File(...),
    prompt: str = Form(...),
    size: str = Form("832*480"),
    authorization: str | None = Header(default=None),
):
    check_auth(authorization)
    if not (WAN_REPO / "generate.py").is_file():
        raise HTTPException(status_code=503, detail="Kode Wan 2.1 belum terpasang di server.")
    if not MODEL_DIR.exists():
        raise HTTPException(status_code=503, detail="Bobot model Wan 2.1 belum tersedia di server.")
    if size not in {"832*480", "480*832"}:
        raise HTTPException(status_code=400, detail="Ukuran hanya 832*480 atau 480*832.")
    if not prompt.strip():
        raise HTTPException(status_code=400, detail="Prompt gerakan wajib diisi.")
    if image.content_type not in {"image/jpeg", "image/png", "image/webp"}:
        raise HTTPException(status_code=415, detail="Gunakan gambar JPG, PNG, atau WebP.")

    job_id = uuid.uuid4().hex
    job_dir = WORK_DIR / job_id
    job_dir.mkdir(parents=True, exist_ok=True)
    suffix = {"image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp"}[image.content_type]
    image_path = job_dir / f"input{suffix}"
    data = await image.read()
    if len(data) > MAX_UPLOAD_MB * 1024 * 1024:
        shutil.rmtree(job_dir, ignore_errors=True)
        raise HTTPException(status_code=413, detail=f"Ukuran gambar maksimal {MAX_UPLOAD_MB} MB.")
    image_path.write_bytes(data)

    jobs[job_id] = {
        "id": job_id, "status": "queued", "progress": 0,
        "message": "Menunggu GPU tersedia.", "video": None,
    }
    asyncio.create_task(run_generation(job_id, image_path, prompt.strip(), size, job_dir))
    return {"job_id": job_id, "status": "queued"}


async def run_generation(job_id: str, image_path: Path, prompt: str, size: str, job_dir: Path):
    async with gpu_lock:
        job = jobs[job_id]
        job.update(status="running", progress=5, message="Wan 2.1 sedang membuat video. Proses dapat memerlukan beberapa menit.")
        output_path = job_dir / "result.mp4"
        command = [
            WAN_PYTHON, str(WAN_REPO / "generate.py"),
            "--task", "i2v-14B",
            "--size", size,
            "--ckpt_dir", str(MODEL_DIR),
            "--image", str(image_path),
            "--prompt", prompt,
            "--save_file", str(output_path),
        ]
        try:
            process = await asyncio.create_subprocess_exec(
                *command, cwd=str(WAN_REPO),
                stdout=asyncio.subprocess.PIPE,
                stderr=asyncio.subprocess.STDOUT,
            )
            output, _ = await process.communicate()
            log = output.decode("utf-8", errors="replace")[-6000:]
            if process.returncode != 0 or not output_path.is_file():
                job.update(status="failed", progress=0, message="Render Wan 2.1 gagal. Periksa log server.", error=log[-1800:])
                return
            job.update(status="completed", progress=100, message="Video berhasil dibuat.", video=str(output_path))
        except Exception as exc:
            job.update(status="failed", progress=0, message=f"Server gagal menjalankan Wan 2.1: {exc}")


@app.get("/v1/jobs/{job_id}")
async def job_status(job_id: str, authorization: str | None = Header(default=None)):
    check_auth(authorization)
    job = jobs.get(job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job tidak ditemukan.")
    return {k: v for k, v in job.items() if k != "video"}


@app.get("/v1/jobs/{job_id}/video")
async def job_video(job_id: str, authorization: str | None = Header(default=None)):
    check_auth(authorization)
    job = jobs.get(job_id)
    if not job or job.get("status") != "completed" or not job.get("video"):
        raise HTTPException(status_code=404, detail="Video belum tersedia.")
    return FileResponse(job["video"], media_type="video/mp4", filename=f"samoedra-{job_id[:8]}.mp4")
