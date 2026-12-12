# SAMOEDRA Wan 2.1 I2V Server

This is the GPU-side API adapter for the SAMOEDRA Android/web studio. It runs the official Wan 2.1 **I2V-14B 480P** model; the phone only uploads an image and motion prompt, then downloads the resulting MP4.

## Requirements

- Linux server with a supported NVIDIA GPU and CUDA/PyTorch environment.
- Wan 2.1 repository and I2V-14B-480P model weights.
- Python packages in `requirements.txt`.
- Public HTTPS URL for the API (reverse proxy recommended).

Wan 2.1 is not executed on an Android phone. This API does not provide GPU compute; you must supply a GPU machine or GPU hosting account.

## Install model

Follow the official Wan 2.1 installation instructions first:

https://github.com/Wan-Video/Wan2.1

Clone the official repository to `/opt/Wan2.1`, install its pinned requirements in a CUDA-capable environment, and download the official `Wan2.1-I2V-14B-480P` checkpoint into `/models/Wan2.1-I2V-14B-480P`.

The service expects the official inference entry point `generate.py` and invokes its `i2v-14B` task.

## Run API

```bash
python -m venv .venv
. .venv/bin/activate
pip install -r requirements.txt
export WAN_REPO=/opt/Wan2.1
export WAN_MODEL_DIR=/models/Wan2.1-I2V-14B-480P
export WAN_PYTHON=/path/to/wan-python
export SAMOEDRA_WAN_API_KEY='use-a-long-random-secret'
export CORS_ORIGINS='https://nicksoas-maker.github.io'
uvicorn app:app --host 0.0.0.0 --port 7860
```

Set `WAN_PYTHON` to the Python executable in the environment where Wan's own dependencies are installed. Put HTTPS in front of port 7860; do not expose an unauthenticated GPU endpoint to the public internet.

## API contract

- `GET /health` — service/model readiness.
- `POST /v1/generate` — multipart fields: `image`, `prompt`, `size` (`832*480` or `480*832`); optional bearer token.
- `GET /v1/jobs/{job_id}` — queue/render status.
- `GET /v1/jobs/{job_id}/video` — resulting MP4.

The service runs one generation at a time to avoid concurrent GPU out-of-memory errors. Jobs are kept in server memory; restart clears the queue and job history. Configure persistent storage and a reverse proxy timeout appropriate for your GPU before production use.

## License

Wan 2.1 model and code licensing is described in the upstream repository. Review its Apache 2.0 terms and any dependency/model terms before deployment.
