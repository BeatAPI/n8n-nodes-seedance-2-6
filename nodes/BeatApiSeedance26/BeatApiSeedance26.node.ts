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
      'Seedance 2.6 (4-30s, 720p/1080p/4K, 50 refs, Video Edit & Extend) & 2.6 Flash video node for n8n (BeatAPI gateway coming soon) with live Seedance 2.5, Seedance 2.5 Flash, and HappyWan support.',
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
          { name: 'Generate Video', value: 'generate', action: 'Generate video with the selected live model' },
          { name: 'Edit Video', value: 'edit', action: 'Edit video with the selected live model' },
          { name: 'Extend Video', value: 'extend', action: 'Extend video with the selected live model' },
          { name: 'Get Task Result', value: 'getTask', action: 'Get BeatAPI task result' },
        ],
        default: 'generate',
      },
      {
        displayName: 'Model ID',
        name: 'model',
        type: 'string',
        default: "seedance-2.5",
        displayOptions: { hide: { operation: ['getTask'] } },
        description: 'Live BeatAPI model ID (supported: seedance-2.5 or happywan; override when next-gen ships).',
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
        options: [{"name":"480p (Seedance 2.5 / HappyWan only)","value":"480p"},{"name":"720p","value":"720p"},{"name":"1080p","value":"1080p"},{"name":"4K","value":"4K"}],
        default: "720p",
        description: '480p is for live seedance-2.5 / happywan baselines; Seedance 2.6 starts at 720p (720p/1080p/4K).',
        displayOptions: { hide: { operation: ['getTask'] } },
      },
      {
        displayName: 'Aspect Ratio',
        name: 'aspectRatio',
        type: 'options',
        options: [{"name":"adaptive","value":"adaptive"},{"name":"21:9","value":"21:9"},{"name":"16:9","value":"16:9"},{"name":"4:3","value":"4:3"},{"name":"1:1","value":"1:1"},{"name":"3:4","value":"3:4"},{"name":"9:16","value":"9:16"}],
        default: "16:9",
        displayOptions: { hide: { operation: ['getTask'] } },
      },
      {
        displayName: 'Duration (Seconds)',
        name: 'duration',
        type: 'number',
        typeOptions: { minValue: 4, maxValue: 45 },
        default: 5,
        description: '4-30s for Seedance 2.5 / 2.6; 4-45s for HappyWan.',
        displayOptions: { show: { operation: ['generate', 'extend'] } },
      },
      {
        displayName: 'Reference Image URLs',
        name: 'imageUrls',
        type: 'string',
        default: '',
        typeOptions: { rows: 3 },
        description: 'One public HTTPS URL per line',
        displayOptions: { hide: { operation: ['getTask'] } },
      },
      {
        displayName: 'Reference Video URLs',
        name: 'videoUrl',
        type: 'string',
        default: '',
        typeOptions: { rows: 3 },
        description: 'One public HTTPS URL per line',
        displayOptions: { hide: { operation: ['getTask'] } },
      },
      {
        displayName: 'Reference Audio URLs',
        name: 'audioUrls',
        type: 'string',
        default: '',
        typeOptions: { rows: 3 },
        description: 'One public HTTPS URL per line',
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
        const body: IDataObject = {
          model: this.getNodeParameter('model', i) as string,
          prompt: this.getNodeParameter('prompt', i) as string,
          resolution: this.getNodeParameter('resolution', i) as string,
          aspect_ratio: this.getNodeParameter('aspectRatio', i) as string,
        };
        const urls = (name: string) => String(this.getNodeParameter(name, i)).split(/\s+/).filter(Boolean);
        const images = urls('imageUrls');
        const videos = urls('videoUrl');
        const audios = urls('audioUrls');
        if ([...images, ...videos, ...audios].some(url => !url.startsWith('https://'))) {
          throw new Error('Reference URLs must use HTTPS');
        }
        if (images.length > (body.model === 'seedance-2.5' ? 30 : 50) || videos.length > 10 || audios.length > 10) {
          throw new Error('Reference count exceeds the model limit');
        }
        if (body.model === 'happywan' && (body.resolution === '4K' || (audios.length && !images.length && !videos.length))) {
          throw new Error('HappyWan supports up to 1080p and needs a visual reference when audio is supplied');
        }
        if (images.length) body.reference_images = images;
        if (videos.length) body.reference_videos = videos;
        if (audios.length) body.reference_audios = audios;
        if (op === 'edit' || op === 'extend') {
          if (!videos.length) throw new Error('Select a source video for edit or extend');
          body.task_type = op;
          body.aspect_ratio = 'adaptive';
        }
        if (op !== 'edit') {
          body.duration = Number(this.getNodeParameter('duration', i));
          if (body.model === 'seedance-2.5' && body.duration > 30) throw new Error('Seedance 2.5 supports up to 30 seconds');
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
