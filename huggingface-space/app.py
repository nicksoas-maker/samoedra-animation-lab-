import spaces
import gradio as gr
import torch
from diffusers import FluxPipeline

MODEL_ID = "black-forest-labs/FLUX.1-schnell"

# ZeroGPU emulates CUDA during initialization; keep model placement at module scope.
pipe = FluxPipeline.from_pretrained(
    MODEL_ID,
    torch_dtype=torch.bfloat16,
).to("cuda")

RATIOS = {
    "9:16": (768, 1344),
    "16:9": (1344, 768),
    "1:1": (1024, 1024),
}

@spaces.GPU(duration=120)
def generate(prompt: str, aspect_ratio: str):
    prompt = (prompt or "").strip()
    if not prompt:
        raise gr.Error("Tulis deskripsi gambar terlebih dahulu.")
    if len(prompt) > 4000:
        raise gr.Error("Prompt maksimal 4.000 karakter.")
    width, height = RATIOS.get(aspect_ratio, RATIOS["9:16"])
    result = pipe(
        prompt=prompt,
        width=width,
        height=height,
        num_inference_steps=4,
        guidance_scale=0.0,
        max_sequence_length=256,
    )
    return result.images[0]

with gr.Blocks(title="NEXUS Image Engine") as demo:
    gr.Markdown("# NEXUS Image Engine\nGenerate gambar dengan FLUX.1-schnell di Hugging Face ZeroGPU.")
    prompt = gr.Textbox(label="Prompt", lines=4, placeholder="Deskripsikan gambar yang ingin dibuat…")
    aspect_ratio = gr.Radio(choices=["9:16", "16:9", "1:1"], value="9:16", label="Rasio gambar")
    generate_button = gr.Button("Generate Image", variant="primary")
    output = gr.Image(label="Hasil gambar", type="pil")
    generate_button.click(
        fn=generate,
        inputs=[prompt, aspect_ratio],
        outputs=output,
        api_name="generate",
    )

demo.queue(max_size=8)
demo.launch()
