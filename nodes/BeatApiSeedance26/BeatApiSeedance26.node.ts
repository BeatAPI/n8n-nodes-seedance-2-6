import crypto from 'node:crypto';
import type { IDataObject, IExecuteFunctions, INodeExecutionData, INodeType, INodeTypeDescription } from 'n8n-workflow';

export class BeatApiSeedance26 implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'BeatAPI Seedance 2.6',
    name: 'n8nnodesseedance26',
    icon: 'file:beatapi.svg',
    group: ['transform'],
    version: 1,
    subtitle: '={{$parameter["operation"]}}',
    description:
      'LIVE Seedance 2.6 (4-30s, 720p/1080p/4K, 50 refs, edit/extend) & Seedance 2.6 Flash video node for n8n on BeatAPI (20% off launch pricing, 100% failed-task refund) + 2.5/HappyWan support.',
    defaults: { name: 'BeatAPI Seedance 2.6' },
    inputs: ['main'],
    outputs: ['main'],
    credentials: [{ name: 'beatApiApi', required: true }],
    properties: [
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        options: [
          { name: 'Generate Video', value: 'generate', action: 'Generate video with Seedance 2.6 or 2.6 Flash' },
          { name: 'Edit Video', value: 'edit', action: 'Edit video with task_type=edit' },
          { name: 'Extend Video', value: 'extend', action: 'Extend video with task_type=extend' },
          { name: 'Get Task Result', value: 'getTask', action: 'Poll GET /v1/tasks/{task_id}' },
        ],
        default: 'generate',
      },
      {
        displayName: 'Model ID',
        name: 'model',
        type: 'string',
        default: 'seedance-2.6',
        displayOptions: { hide: { operation: ['getTask'] } },
        description: 'Live BeatAPI model ID: seedance-2.6 (Flagship GA), seedance-2.6-flash (Early Sale), seedance-2.5, seedance-2.5-flash, or happywan.',
      },
      {
        displayName: 'Prompt',
        name: 'prompt',
        type: 'string',
        typeOptions: { rows: 4 },
        default: '',
        required: true,
        displayOptions: { hide: { operation: ['getTask'] } },
      },
      {
        displayName: 'Resolution',
        name: 'resolution',
        type: 'options',
        options: [
          { name: '720p', value: '720p' },
          { name: '1080p', value: '1080p' },
          { name: '4K (seedance-2.6 / 2.5)', value: '4K' },
          { name: '480p (seedance-2.5 / happywan only)', value: '480p' },
        ],
        default: '720p',
        description: 'seedance-2.6 supports 720p/1080p/4K; seedance-2.6-flash supports 720p/1080p (no 480p); 480p is for seedance-2.5/happywan.',
        displayOptions: { hide: { operation: ['getTask'] } },
      },
      {
        displayName: 'Aspect Ratio',
        name: 'aspectRatio',
        type: 'options',
        options: [
          { name: 'adaptive', value: 'adaptive' },
          { name: '21:9', value: '21:9' },
          { name: '16:9', value: '16:9' },
          { name: '4:3', value: '4:3' },
          { name: '1:1', value: '1:1' },
          { name: '3:4', value: '3:4' },
          { name: '9:16', value: '9:16' },
        ],
        default: '16:9',
        displayOptions: { hide: { operation: ['getTask'] } },
      },
      {
        displayName: 'Duration (Seconds)',
        name: 'duration',
        type: 'number',
        typeOptions: { minValue: 4, maxValue: 45 },
        default: 5,
        description: '4-30s for Seedance 2.6 / 2.6 Flash / 2.5; 4-45s for HappyWan (omitted for Edit Video).',
        displayOptions: { show: { operation: ['generate', 'extend'] } },
      },
      {
        displayName: 'Generate Native Audio',
        name: 'generateAudio',
        type: 'boolean',
        default: true,
        description: 'Generate synchronized 24fps native audio (included at no extra cost).',
        displayOptions: { hide: { operation: ['getTask'] } },
      },
      {
        displayName: 'First/Last Frame Image URLs (images)',
        name: 'firstLastImages',
        type: 'string',
        default: '',
        typeOptions: { rows: 2 },
        description: '1-2 public HTTPS URLs (first frame or first+last frames). Cannot be combined with Reference URLs.',
        displayOptions: { show: { operation: ['generate'] } },
      },
      {
        displayName: 'Reference Image URLs',
        name: 'imageUrls',
        type: 'string',
        default: '',
        typeOptions: { rows: 3 },
        description: 'One public HTTPS URL per line (up to 30 for seedance-2.6, 10 for seedance-2.6-flash).',
        displayOptions: { hide: { operation: ['getTask'] } },
      },
      {
        displayName: 'Reference Video URLs',
        name: 'videoUrl',
        type: 'string',
        default: '',
        typeOptions: { rows: 3 },
        description: 'One public HTTPS URL per line (up to 10 for seedance-2.6, 5 for seedance-2.6-flash).',
        displayOptions: { hide: { operation: ['getTask'] } },
      },
      {
        displayName: 'Reference Audio URLs',
        name: 'audioUrls',
        type: 'string',
        default: '',
        typeOptions: { rows: 3 },
        description: 'One public HTTPS URL per line (up to 10 for seedance-2.6, 5 for seedance-2.6-flash).',
        displayOptions: { hide: { operation: ['getTask'] } },
      },
      {
        displayName: 'Seed',
        name: 'seed',
        type: 'string',
        default: '',
        description: 'Optional integer seed (-1 to 4294967295). Leave empty for random.',
        displayOptions: { hide: { operation: ['getTask'] } },
      },
      {
        displayName: 'Callback URL',
        name: 'callbackUrl',
        type: 'string',
        default: '',
        description: 'Optional public HTTPS webhook callback URL (<=2048 chars).',
        displayOptions: { hide: { operation: ['getTask'] } },
      },
      {
        displayName: 'Task ID',
        name: 'taskId',
        type: 'string',
        default: '',
        required: true,
        displayOptions: { show: { operation: ['getTask'] } },
      },
      {
        displayName: 'Wait Until Completed',
        name: 'waitUntilDone',
        type: 'boolean',
        default: true,
      },
    ],
  };

  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    const items = this.getInputData();
    const out: INodeExecutionData[] = [];
    const creds = await this.getCredentials('beatApiApi');
    const baseUrl = String(creds.baseUrl || 'https://api.beatapi.io').replace(/\/+$/, '');

    for (let i = 0; i < items.length; i++) {
      const op = this.getNodeParameter('operation', i) as string;
      const wait = this.getNodeParameter('waitUntilDone', i) as boolean;

      let taskId: string;
      let latest: IDataObject;

      if (op === 'getTask') {
        taskId = this.getNodeParameter('taskId', i) as string;
        const res = (await this.helpers.httpRequestWithAuthentication.call(this, 'beatApiApi', {
          method: 'GET',
          url: `${baseUrl}/v1/tasks/${encodeURIComponent(taskId)}`,
          json: true,
        })) as IDataObject;
        latest = (res.data as IDataObject) ?? res;
      } else {
        const model = String(this.getNodeParameter('model', i) || 'seedance-2.6').trim();
        const resolution = String(this.getNodeParameter('resolution', i) || '720p');
        const body: IDataObject = {
          model,
          prompt: this.getNodeParameter('prompt', i) as string,
          resolution,
          aspect_ratio: this.getNodeParameter('aspectRatio', i) as string,
          generate_audio: Boolean(this.getNodeParameter('generateAudio', i, true)),
        };

        const urls = (name: string) =>
          String(this.getNodeParameter(name, i, ''))
            .split(/\s+/)
            .filter(Boolean);
        const firstLast = op === 'generate' ? urls('firstLastImages') : [];
        const images = urls('imageUrls');
        const videos = urls('videoUrl');
        const audios = urls('audioUrls');

        if ([...firstLast, ...images, ...videos, ...audios].some((url) => !url.startsWith('https://'))) {
          throw new Error('All image, video, and audio URLs must use https://');
        }
        if (firstLast.length > 0 && (images.length > 0 || videos.length > 0 || audios.length > 0)) {
          throw new Error('images (first/last frame) cannot be combined with reference_images, reference_videos, or reference_audios');
        }
        if (firstLast.length > 2) {
          throw new Error('images supports 1-2 HTTPS URLs (first frame or first+last frames)');
        }

        if (model === 'seedance-2.6') {
          if (resolution === '480p') throw new Error('seedance-2.6 does not support 480p; use 720p, 1080p, or 4K');
          if (images.length > 30 || videos.length > 10 || audios.length > 10) {
            throw new Error('seedance-2.6 supports at most 30 reference_images, 10 reference_videos, and 10 reference_audios');
          }
        } else if (model === 'seedance-2.6-flash') {
          if (resolution !== '720p' && resolution !== '1080p') {
            throw new Error('seedance-2.6-flash supports only 720p and 1080p (no 480p and no 4K)');
          }
          if (images.length > 10 || videos.length > 5 || audios.length > 5) {
            throw new Error('seedance-2.6-flash supports at most 10 reference_images, 5 reference_videos, and 5 reference_audios');
          }
        } else if (model === 'seedance-2.5' || model === 'seedance-2.5-flash') {
          if (images.length > 30 || videos.length > 10 || audios.length > 10) {
            throw new Error('Seedance 2.5 supports at most 30 reference_images, 10 reference_videos, and 10 reference_audios');
          }
        } else if (model === 'happywan') {
          if (images.length > 50 || videos.length > 10 || audios.length > 10) {
            throw new Error('HappyWan supports at most 50 reference_images, 10 reference_videos, and 10 reference_audios');
          }
          if (resolution === '4K' || (audios.length && !images.length && !videos.length)) {
            throw new Error('HappyWan supports up to 1080p and needs a visual reference when audio is supplied');
          }
        }

        if (firstLast.length) body.images = firstLast;
        if (images.length) body.reference_images = images;
        if (videos.length) body.reference_videos = videos;
        if (audios.length) body.reference_audios = audios;

        if (op === 'edit' || op === 'extend') {
          if (!videos.length) throw new Error('Provide at least one reference video URL for edit or extend');
          body.task_type = op;
          body.aspect_ratio = 'adaptive';
        } else {
          body.task_type = images.length || videos.length || audios.length ? 'reference' : 'auto';
        }

        if (op !== 'edit') {
          const duration = Number(this.getNodeParameter('duration', i));
          const maxDur = model === 'happywan' ? 45 : 30;
          if (!Number.isInteger(duration) || duration < 4 || duration > maxDur) {
            throw new Error(`${model} supports integer duration between 4 and ${maxDur} seconds`);
          }
          body.duration = duration;
        }

        const rawSeed = String(this.getNodeParameter('seed', i, '')).trim();
        if (rawSeed) {
          const parsedSeed = Number(rawSeed);
          if (!Number.isInteger(parsedSeed) || parsedSeed < -1 || parsedSeed > 4294967295) {
            throw new Error('seed must be an integer between -1 and 4294967295');
          }
          body.seed = parsedSeed;
        }

        const cbUrl = String(this.getNodeParameter('callbackUrl', i, '')).trim();
        if (cbUrl) {
          if (!cbUrl.startsWith('https://') || cbUrl.length > 2048) {
            throw new Error('callback_url must be a public https:// URL up to 2048 characters');
          }
          body.callback_url = cbUrl;
        }

        const created = (await this.helpers.httpRequestWithAuthentication.call(this, 'beatApiApi', {
          method: 'POST',
          url: `${baseUrl}/v1/videos/tasks`,
          headers: { 'Idempotency-Key': crypto.randomUUID() },
          body,
          json: true,
        })) as IDataObject;
        latest = (created.data as IDataObject) ?? created;
        taskId = String(latest.id);
      }

      if (wait) {
        const deadline = Date.now() + 600_000;
        while (
          latest.status !== 'succeeded' &&
          latest.status !== 'failed' &&
          latest.status !== 'canceled' &&
          Date.now() < deadline
        ) {
          const waitSec = Math.max(4, Math.min(15, Number(latest.poll_after_seconds) || 6));
          await new Promise((r) => setTimeout(r, waitSec * 1000));
          const polled = (await this.helpers.httpRequestWithAuthentication.call(this, 'beatApiApi', {
            method: 'GET',
            url: `${baseUrl}/v1/tasks/${encodeURIComponent(taskId)}`,
            json: true,
          })) as IDataObject;
          latest = (polled.data as IDataObject) ?? polled;
        }
      }

      out.push({ json: latest, pairedItem: { item: i } });
    }

    return [out];
  }
}
