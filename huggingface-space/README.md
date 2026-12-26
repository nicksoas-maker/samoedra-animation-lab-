---
title: NEXUS Image Engine
emoji: 🎨
colorFrom: purple
colorTo: blue
sdk: gradio
app_file: app.py
pinned: false
license: apache-2.0
---

# NEXUS Image Engine

Free-tier image generation Space for the NEXUS assistant, powered by Hugging Face ZeroGPU and **FLUX.1-schnell** (Apache-2.0).

## Notes
- Select **ZeroGPU** as the Space hardware.
- Accept the FLUX.1-schnell model terms on its Hugging Face model page if prompted.
- A free Hugging Face account currently receives a limited daily ZeroGPU allowance; this is not unlimited compute.
- Keep the Hugging Face access token private. Configure it as the Cloudflare Worker secret `HF_TOKEN`, never in browser code.
