<p align="center"><a href="https://beatapi.io/seedance-2.6-api"><img src="./assets/readme-hero.webp" alt="Seedance 2.6 for n8n" width="100%" /></a></p>

# Seedance 2.6 and Flash for n8n

Seedance 2.6 is ByteDance's multimodal video generation model for 4–30 second clips with synchronized audio at 720p, 1080p or 4K. Seedance 2.6 accepts up to 50 references, compared with 20 for Flash.

Import the native HTTP workflow without installing a community node, or install the node to configure video tasks in n8n.

[Seedance 2.6 API](https://beatapi.io/seedance-2.6-api) · [Seedance 2.6 Flash API](https://beatapi.io/seedance-2.6-flash-api) · [Seedance 2.6 video examples and prompts](https://beatapi.io/seedance-2-6-prompts) · [API pricing](https://beatapi.io/pricing) · [Seedance 2.6 API docs](https://beatapi.io/docs/api-reference/video-api/seedance-2-6)

| Model | 720p · 8s, no video input | Best for |
|---|---:|---|
| [Seedance 2.6 Flash API](https://beatapi.io/seedance-2.6-flash-api) | $0.653112 | Iterating on shots at 58.4% less than standard |
| [Seedance 2.6 API](https://beatapi.io/seedance-2.6-api) | $1.570248 | Complex scenes with up to 50 references |
| [Muse Video 2 API](https://beatapi.io/muse-video-2-api) | $0.08 | Low-cost draft clips |

[Flash API guide](https://beatapi.io/docs/api-reference/video-api/seedance-2-6-flash) · Flash costs about $0.0394/s at 480p, $0.0816/s at 720p and $0.1641/s at 1080p. Use the direct API for 480p. The n8n integration supports Flash at 720p and 1080p. Check [current rates](https://api.beatapi.io/v1/pricing) before budgeting.

[Plan an 8-second ad on $5 (YouTube, 2:34)](https://www.youtube.com/watch?v=9qq0oqrYEpY) · [Send a cURL request (DEV)](https://dev.to/beatapi_io/seedance-26-flash-api-3-tier-video-pricing-0315-13138s-curl-setup-production-routing-5fh7) · [Budget for 100 clips (Hashnode)](https://vogueai.hashnode.dev/seedance-2-6-flash-api-cost-architecture-running-100-8-second-ads-across-480p-720p-1080p)

[![Seedance 2.6 API Walkthrough](https://i.ytimg.com/vi/Thd2qcbYQK4/maxresdefault.jpg)](https://www.youtube.com/watch?v=Thd2qcbYQK4)

**Watch & Listen (3:24 Walkthrough):** [YouTube (EN)](https://www.youtube.com/watch?v=Thd2qcbYQK4) / [日本語](https://www.youtube.com/watch?v=rcHOnrPj8CI) / [한국어](https://www.youtube.com/watch?v=SFbOhdvuQsA) / [Русский](https://www.youtube.com/watch?v=OBXK47Q3D80) / [VK Video](https://vkvideo.ru/video-243276986_456239037) · [Listen on Spotify (EP06)](https://open.spotify.com/episode/4YN3aCLXKOWS7ooVe0VbcF) · [Apple Podcasts](https://podcasts.apple.com/us/podcast/ai-agent-gateway-brief/id6845423699) · [Seedance 2.6 Guide (GitBook)](https://beatapi.gitbook.io/beatapi/model-guides/seedance-2-6-api-preview-45s-one-take-guide)

## Quick Start · Import the Native HTTP Workflow (Zero Community Node Needed)

In n8n, choose **Import from URL** and paste:

```text
https://raw.githubusercontent.com/BeatAPI/n8n-nodes-seedance-2-6/main/workflows/seedance-2-6-native-http-workflow.json
```

1. Add your BeatAPI key from [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys) as an HTTP Bearer Auth credential on **Create video** (`POST /v1/videos/tasks`) and **Get task** (`GET /v1/tasks/{task_id}`).
2. Open **Video settings** and enter your prompt. `BEATAPI_MODEL` defaults to **`seedance-2.6`** (or switch to **`seedance-2.6-flash`** for faster, lower-cost 720p/1080p runs).
3. Click **Execute workflow**. The workflow enforces a monotonic 10-minute deadline on both submission retries and polling to prevent infinite loops, reuses `Idempotency-Key`, and outputs the final MP4 URL in **Video result**.

## Community Node (`@beatapi/n8n-nodes-seedance-2-6@0.1.2`)

Install `@beatapi/n8n-nodes-seedance-2-6` via **Settings -> Community Nodes** in n8n (or run `npm install && npm run build && npm test && npm pack` locally). Import [the two-node quickstart](workflows/quickstart-workflow.json) and select your BeatAPI credential.

- **Operations:** `Generate Video`, `Edit Video` (`task_type: "edit"`, duration omitted), `Extend Video` (`task_type: "extend"`, `aspect_ratio: "adaptive"`), and `Get Task Result` (`GET /v1/tasks/{task_id}`).
- **Live Model IDs:** `seedance-2.6` (default), `seedance-2.6-flash`, `seedance-2.5`, `seedance-2.5-flash`, `happywan`.
- **Full 13-Parameter Support:** `model`, `prompt`, `aspect_ratio`, `duration`, `resolution`, `generate_audio`, `images` (1–2 URLs, mutually exclusive with `reference_*`), `reference_images`, `reference_videos`, `reference_audios`, `seed`, `task_type`, `callback_url`.

## Launch pricing (100% Failed-Task Refund)

| Model | Spec (8s Reference) | BeatAPI Price (USD) | Approx. Per-Sec | Reference Video Surcharge / Delta |
| --- | --- | --- | --- | --- |
| `seedance-2.6` | 8s · `720p` | **$1.570248** | `~$0.196/s` | N/A |
| `seedance-2.6` | 8s · `720p_v2v` (with 8s ref video) | **$1.88496** | N/A | `±$0.117504 / ref video sec` |
| `seedance-2.6` | 8s · `1080p` | **$3.876984** | `~$0.485/s` | N/A |
| `seedance-2.6` | 8s · `1080p_v2v` (with 8s ref video) | **$4.61538** | N/A | `±$0.287712 / ref video sec` |
| `seedance-2.6` | 8s · `4K` | **$6.2532** | `~$0.782/s` | N/A |
| `seedance-2.6` | 8s · `4K_v2v` (with 8s ref video) | **$7.73388** | N/A | `±$0.482112 / ref video sec` |
| `seedance-2.6-flash` | 8s · `480p` | **$0.315005** | `~$0.0394/s` | N/A |
| `seedance-2.6-flash` | 8s · `720p` | **$0.653112** | `~$0.0816/s` | N/A |
| `seedance-2.6-flash` | 8s · `480p_v2v` (with 8s ref video) | **$0.386694** | N/A | `±$0.024106 / ref video sec` |
| `seedance-2.6-flash` | 8s · `720p_v2v` (with 8s ref video) | **$0.77616** | N/A | `±$0.048384 / ref video sec` |
| `seedance-2.6-flash` | 8s · `1080p` | **$1.313172** | `~$0.1641/s` | N/A |
| `seedance-2.6-flash` | 8s · `1080p_v2v` (with 8s ref video) | **$1.55925** | N/A | `±$0.0972 / ref video sec` |

## Model Spec Comparison

| Model | Model ID | Duration & Resolution | Reference Inputs & Features |
| --- | --- | --- | --- |
| [Seedance 2.6 (Flagship GA)](https://beatapi.io/docs/api-reference/video-api/seedance-2-6) | `seedance-2.6` | 4–30s · `720p` / `1080p` / `4K` (no `480p`) | Up to 50 refs (30 img / 10 vid / 10 aud) · `auto`/`reference`/`edit`/`extend` |
| [Seedance 2.6 Flash (Early Sale)](https://beatapi.io/docs/api-reference/video-api/seedance-2-6-flash) | `seedance-2.6-flash` | 4–30s · 480p / 720p / 1080p | Up to 20 refs (10 img / 5 vid / 5 aud) · `auto`/`reference`/`edit`/`extend` |
| [Seedance 2.5 / 2.5 Flash](https://beatapi.io/seedance-2.5-api) | `seedance-2.5`, `seedance-2.5-flash` | 4–30s · `480p` / `720p` / `1080p` / `4K` | 50 refs (30 img / 10 vid / 10 aud) · `480p` drafts & `draft`/`return_last_frame` |
| [HappyWan](https://beatapi.io/happywan-api) | `happywan` | **4–45s** · `480p`–`1080p` | **70 refs** (50 img / 10 vid / 10 aud) |

## Companion repositories

| Repository | Use |
|---|---|
| [seedance-2-6-api](https://github.com/BeatAPI/seedance-2-6-api) | Python SDK and API examples |
| [seedance-2-6-mcp](https://github.com/BeatAPI/seedance-2-6-mcp) | MCP server |
| [n8n-nodes-seedance-2-6](https://github.com/BeatAPI/n8n-nodes-seedance-2-6) | n8n workflows |
| [seedance-2-6-comfyui](https://github.com/BeatAPI/seedance-2-6-comfyui) | ComfyUI nodes |
| [awesome-seedance-2-6-prompts](https://github.com/BeatAPI/awesome-seedance-2-6-prompts) | Prompt gallery |
