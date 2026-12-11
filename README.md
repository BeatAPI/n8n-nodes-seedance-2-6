# Seedance 2.6 for n8n · compare live video tasks

**Pre-Release / Partner Teaser Tracker · Pre-Release Watchlist · 11 December 2026.** [Renoise's partner teaser](https://x.com/renoiseai/status/2131021912281338347) describes 45-second takes, 70 reference files and character continuity across styles. ByteDance has yet to confirm a public Seedance 2.6 API ID.

The native HTTP workflow submits one job and polls its task ID. Use a five-second Seedance 2.5 run to check your credentials. Change the model to HappyWan when you need to test a continuous take beyond 30 seconds.

## Import without a community node

1. Import [the native HTTP workflow](workflows/seedance-2-6-native-http-workflow.json) into n8n.
2. Create an HTTP Bearer Auth credential with your BeatAPI key. Select it on both **Create video** and **Get task**.
3. In **Video settings**, choose `seedance-2.5` or `happywan`, enter the prompt and set the duration. Run the workflow to submit a billable job. **Video result** exposes the returned URL. The workflow bounds retries and keeps a submission idempotency key.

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
