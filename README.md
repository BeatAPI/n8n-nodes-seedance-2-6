<p align="center"><a href="https://beatapi.io/happywan-api?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-seedance-2-6"><img src="https://raw.githubusercontent.com/BeatAPI/awesome-seedance-2-6-prompts/main/assets/readme-hero.webp" alt="Seedance 2.6 by BeatAPI" width="100%" /></a></p>

# Seedance 2.6 for n8n · compare live video tasks

**[Prompt Gallery (60 Clips)](https://github.com/BeatAPI/awesome-seedance-2-6-prompts) · [API Starter Kit](https://github.com/BeatAPI/seedance-2-6-api) · [MCP Server](https://github.com/BeatAPI/seedance-2-6-mcp) · [n8n Node](https://github.com/BeatAPI/n8n-nodes-seedance-2-6) · [ComfyUI Nodes](https://github.com/BeatAPI/seedance-2-6-comfyui) · [Live HF MCP Explorer](https://huggingface.co/spaces/karmen-beatapi/seedance-2-6-mcp?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-seedance-2-6) · [BeatAPI HappyWan 45s](https://beatapi.io/happywan-api?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-seedance-2-6) & [Seedance 2.5 API](https://beatapi.io/seedance-2.5-api?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-seedance-2-6)**

## Quick Start · import the native HTTP workflow

In the n8n workflow menu, choose **Import from URL** and paste this address.

```text
https://raw.githubusercontent.com/BeatAPI/n8n-nodes-seedance-2-6/main/workflows/seedance-2-6-native-http-workflow.json
```

1. Add your BeatAPI key as an HTTP Bearer Auth credential. Select it on **Create video** and **Get task**.
2. Open **Video settings** and enter your prompt. Choose `seedance-2.5` for a five-second control or `happywan` for a take longer than 30 seconds.
3. Select **Execute workflow** to submit one billable job. Open **Video result** for its URL. The workflow limits retries and reuses the submission idempotency key.

**Pre-Release / Partner Teaser Tracker · Pre-Release Watchlist · 11 December 2026.** [Renoise's partner teaser](https://x.com/renoiseai/status/2131021912281338347) describes 45-second takes, 70 reference files and character continuity across styles. ByteDance has yet to confirm a public Seedance 2.6 API ID.

## Community node

Clone the repository. Run `npm ci && npm test`, then `npm pack` to create the installable package for a self-hosted n8n instance. Import [the two-node quickstart](workflows/quickstart-workflow.json) after installing the node and selecting a BeatAPI credential. **Model ID** accepts the live model. The three reference fields take one HTTPS URL per line. For a 70-reference HappyWan job, use up to 50 images, 10 videos and 10 audio files. The 2.5 image cap is 30.

The test suite type-checks the node, checks its packaged entry points and exercises the success, retry and terminal-failure branches in the native workflow.

## HappyWan vs Seedance 2.6

| Model | Evidence on 11 Dec 2026 | Maximum single generation | Reference inputs | API model ID |
| --- | --- | --- | --- | --- |
| [Seedance 2.5](https://beatapi.io/seedance-2.5-api?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-seedance-2-6) | Live on BeatAPI | 30 seconds | 30 images + 10 videos + 10 audio files | `seedance-2.5` |
| [HappyWan](https://beatapi.io/happywan-api?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-seedance-2-6) | Live on BeatAPI | 45 seconds | 50 images + 10 videos + 10 audio files | `happywan` |
| [Seedance 2.6](https://x.com/renoiseai/status/2131021912281338347) | Renoise partner teaser | 45 seconds claimed | 70 total claimed. Media split unconfirmed. | Awaiting official ID |

Pick an attributed prompt and its Seedance 2.5 baseline clip in the [comparison gallery](https://github.com/BeatAPI/awesome-seedance-2-6-prompts). The teaser supplies no matched 2.6 output for measuring quality.
