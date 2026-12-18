import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const workflow = JSON.parse(readFileSync(new URL('../workflows/seedance-2-6-native-http-workflow.json', import.meta.url)));
const nodes = new Map(workflow.nodes.map((node) => [node.name, node]));
const next = (name, output) => workflow.connections[name].main[output][0].node;

function expression(value, response, overrides = {}) {
  const settings = {
    deadline: Date.now() + 60000,
    BEATAPI_MODEL: 'seedance-2.6',
    prompt: 'Coastal cliffs',
    duration: 8,
    ...overrides,
  };
  return runInNewContext('(' + value.slice(3, -2) + ')', {
    $json: response,
    $: () => ({ first: () => ({ json: settings }) }),
    $workflow: { id: 'workflow' },
    $execution: { id: 'execution' },
  });
}

function branch(name, statusCode, data, overrides = {}) {
  const check = nodes.get(name).parameters.conditions.conditions[0].leftValue;
  return next(name, expression(check, { statusCode, body: { data } }, overrides) ? 0 : 1);
}

test('workflow uses native nodes and LIVE seedance-2.6 / 2.6-flash gateway requests', () => {
  assert.match(workflow.id, /^[a-zA-Z0-9]+$/);
  for (const node of nodes.values()) assert.ok(node.type.startsWith('n8n-nodes-base.'));
  for (const { main } of Object.values(workflow.connections)) {
    for (const edge of main.flat()) assert.ok(nodes.has(edge.node));
  }
  const settingsNode = nodes.get('Video settings');
  const modelAssignment = settingsNode.parameters.assignments.assignments.find((a) => a.name === 'BEATAPI_MODEL');
  assert.equal(modelAssignment.value, 'seedance-2.6');

  const create = nodes.get('Create video').parameters;
  assert.equal(create.url, 'https://api.beatapi.io/v1/videos/tasks');
  const body26 = expression(create.jsonBody);
  assert.equal(body26.model, 'seedance-2.6');
  assert.equal(body26.generate_audio, true);
  assert.equal(body26.task_type, 'auto');

  const bodyFlash = expression(create.jsonBody, {}, { BEATAPI_MODEL: 'seedance-2.6-flash' });
  assert.equal(bodyFlash.model, 'seedance-2.6-flash');

  assert.equal(create.headerParameters.parameters[0].name, 'Idempotency-Key');
  assert.equal(expression(create.headerParameters.parameters[0].value), 'video-workflow-execution');
  const poll = nodes.get('Get task').parameters;
  assert.match(poll.url, /\/v1\/tasks\/.*encodeURIComponent/);
  for (const request of [create, poll]) {
    assert.equal(request.genericAuthType, 'httpBearerAuth');
    assert.equal(request.options.response.response.neverError, true);
    assert.equal(request.options.redirect.redirect.followRedirects, false);
  }
});

test('submission validates 201 task ID and only retries transient failures with deadline guard', () => {
  assert.equal(branch('Created?', 201, { id: 'task_26' }), 'Accepted task');
  assert.equal(branch('Created?', 200, {}), 'Retry create?');
  for (const code of [429, 503]) assert.equal(branch('Retry create?', code), 'Wait before submit retry');
  assert.equal(branch('Retry create?', 401), 'Create error');
  assert.equal(branch('Submit time left?', 503, {}, { deadline: Date.now() - 1000 }), 'Submit expired');
});

test('poll retries running and throttled tasks, stops on terminal failures, and respects deadline', () => {
  assert.equal(
    branch('Video ready?', 200, { status: 'succeeded', output: { media: [{ url: 'https://example.org/video.mp4' }] } }),
    'Video result',
  );
  assert.equal(branch('Poll again?', 200, { status: 'running' }), 'Wait before poll');
  for (const code of [429, 503]) assert.equal(branch('Poll again?', code), 'Wait before poll');
  for (const response of [[401], [404], [200, { status: 'failed' }], [200, { status: 'canceled' }]]) {
    assert.equal(branch('Poll again?', ...response), 'Task error');
  }
  assert.equal(branch('Poll time left?', 200, { status: 'running' }, { deadline: Date.now() - 1000 }), 'Poll expired');
});
