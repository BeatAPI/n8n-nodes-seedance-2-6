<p align="center"><a href="https://beatapi.io/seedance-2.6-api?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-seedance-2-6"><img src="./assets/readme-hero.webp" alt="Seedance 2.6 for n8n by BeatAPI" width="100%" /></a></p>

# Seedance 2.6 & 2.6 Flash for n8n · compare live video tasks

**[Seedance 2.6 API (Launching Soon)](https://beatapi.io/seedance-2.6-api?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-seedance-2-6) · [Seedance 2.5 API](https://beatapi.io/seedance-2.5-api?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-seedance-2-6) · [HappyWan 45s](https://beatapi.io/happywan-api?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-seedance-2-6) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-seedance-2-6) · [Prompt Gallery (60 Baselines)](https://github.com/BeatAPI/awesome-seedance-2-6-prompts) · [API Starter Kit](https://github.com/BeatAPI/seedance-2-6-api) · [MCP Server](https://github.com/BeatAPI/seedance-2-6-mcp) · [ComfyUI Nodes](https://github.com/BeatAPI/seedance-2-6-comfyui)**

> **BytePlus ModelArk specs confirmed (Seedance 2.6 Flagship `dreamina-seedance-2-6-261215`: 4–30s, 720p/1080p/native 4K, up to 50 refs, Video Edit & Extend · Seedance 2.6 Flash `dreamina-seedance-2-6-flash-261215`: 4–30s, 720p/1080p, up to 20 refs) · BeatAPI gateway & pricing Coming Soon · Live baselines on Seedance 2.5 & HappyWan.**

[![Seedance 2.6 API Preview: Official Specs & BeatAPI Migration Guide](https://i.ytimg.com/vi/Thd2qcbYQK4/maxresdefault.jpg)](https://www.youtube.com/watch?v=Thd2qcbYQK4)

**Watch & Listen (3:24 Walkthrough):** [YouTube (EN)](https://www.youtube.com/watch?v=Thd2qcbYQK4) / [日本語](https://www.youtube.com/watch?v=rcHOnrPj8CI) / [한국어](https://www.youtube.com/watch?v=SFbOhdvuQsA) / [Русский](https://www.youtube.com/watch?v=OBXK47Q3D80) / [VK Video](https://vkvideo.ru/video-243276986_456239037) · [Listen on Spotify (EP06)](https://open.spotify.com/episode/4YN3aCLXKOWS7ooVe0VbcF) · [Apple Podcasts](https://podcasts.apple.com/us/podcast/ai-agent-gateway-brief/id6845423699) · [Seedance 2.6 Guide (GitBook)](https://wmhub.gitbook.io/beatapi/model-guides/seedance-2-6-api-preview-45s-one-take-guide)

## Quick Start · import the native HTTP workflow

In the n8n workflow menu, choose **Import from URL** and paste this address.

```text
https://raw.githubusercontent.com/BeatAPI/n8n-nodes-seedance-2-6/main/workflows/seedance-2-6-native-http-workflow.json
```

1. Add your BeatAPI key as an HTTP Bearer Auth credential. Select it on **Create video** and **Get task**.
2. Open **Video settings** and enter your prompt. Choose `seedance-2.5` for a five-second control or `happywan` for a take longer than 30 seconds. Once Seedance 2.6 / 2.6 Flash API IDs open, enter the confirmed ID in the same field.
3. Select **Execute workflow** to submit one billable job. Open **Video result** for its URL. The workflow limits retries and reuses the submission idempotency key.

## Community node (`@beatapi/n8n-nodes-seedance-2-6`)

Install `@beatapi/n8n-nodes-seedance-2-6` via **Settings -> Community Nodes** in n8n (or clone this repo and run `npm install && npm run build && npm test && npm pack` for local installation). Import [the two-node quickstart](workflows/quickstart-workflow.json) after installing the node and selecting a BeatAPI credential. **Model ID** accepts the live model (`seedance-2.5`, `seedance-2.5-flash`, or `happywan`, plus the confirmed Seedance 2.6 / 2.6 Flash ID on Day-1). The three reference fields take one HTTPS URL per line. For a 70-reference HappyWan job, use up to 50 images, 10 videos and 10 audio files. The 2.5 image cap is 30.

The test suite type-checks the node, checks its packaged entry points and exercises the success, retry and terminal-failure branches in the native workflow.

## HappyWan vs Seedance 2.5 vs Seedance 2.6 (BytePlus ModelArk Specs · 18 Dec 2026)

| Model | Status on BeatAPI | Duration & Resolution | Reference inputs & features | Model ID / BytePlus ref |
| --- | --- | --- | --- | --- |
| [Seedance 2.5 / 2.5 Flash](https://beatapi.io/seedance-2.5-api?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-seedance-2-6) | Live on BeatAPI | 4–30s · 480p / 720p / 1080p / 4K (480p low-cost drafts live here) | 50 refs (30 images + 10 videos + 10 audio) | `seedance-2.5`, `seedance-2.5-flash` |
| [HappyWan](https://beatapi.io/happywan-api?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-seedance-2-6) | Live on BeatAPI | 4–45s · up to 1080p (4–45s also live on Kling 4.5 Preview) | 70 refs (50 images + 10 videos + 10 audio) | `happywan` |
| [Seedance 2.6 (Flagship)](https://beatapi.io/seedance-2.6-api?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-seedance-2-6) | Coming soon on BeatAPI | 4–30s (24 fps native audio) · 720p / 1080p / native 4K (no 480p) | Up to 50 refs (30 img / 10 vid / 10 aud) · Video Edit & Video Extend · BytePlus ref (no video input): ~$0.244/s (720p), ~$0.603/s (1080p), ~$0.972/s (4K) | BeatAPI ID coming soon (`dreamina-seedance-2-6-261215`) |
| [Seedance 2.6 Flash (Early Sale)](https://beatapi.io/seedance-2.6-api?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-seedance-2-6) | Coming soon on BeatAPI | 4–30s (24 fps native audio) · 720p / 1080p (1080p added, no 480p) | Up to 20 refs (10 img / 5 vid / 5 aud) · BytePlus ref (no video input): ~$0.160/s (720p), ~$0.399/s (1080p) | BeatAPI ID coming soon (`dreamina-seedance-2-6-flash-261215`) |

> **Spec boundary:** Single-take **45s clips and 70 multimodal references** belong to live **HappyWan** (with 4–45s also supported on **Kling 4.5 Preview**); **480p low-cost drafts** stay on live **Seedance 2.5 / 2.5 Flash**. BeatAPI gateway routing and retail pricing for Seedance 2.6 & 2.6 Flash remain **Coming soon**.

Pick an attributed prompt and its Seedance 2.5 baseline clip in the [comparison gallery](https://github.com/BeatAPI/awesome-seedance-2-6-prompts) or browse 300+ playable examples at [beatapi.io/seedance-2-5-prompts](https://beatapi.io/seedance-2-5-prompts?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-seedance-2-6).
