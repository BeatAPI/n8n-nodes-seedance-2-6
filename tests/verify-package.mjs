import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
assert.equal(pkg.name, '@beatapi/n8n-nodes-seedance-2-6', 'package.json name must be scoped @beatapi/n8n-nodes-seedance-2-6');
assert.equal(pkg.version, '0.1.2', 'package.json version must be 0.1.2');
assert.doesNotMatch(pkg.description, new RegExp('coming' + '\\s+soon', 'i'), 'package.json description must reflect LIVE status');
assert.ok(pkg.keywords?.includes('n8n-community-node-package'), 'package.json must include n8n-community-node-package keyword');
assert.equal(pkg.publishConfig?.access, 'public', 'publishConfig.access must be public');
assert.equal(pkg.homepage, 'https://beatapi.io/seedance-2.6-api', 'homepage must point to seedance-2.6-api');
assert.ok(pkg.n8n?.nodes?.length >= 1, 'package.json n8n.nodes must be declared');
assert.ok(pkg.n8n?.credentials?.length >= 1, 'package.json n8n.credentials must be declared');
for (const rel of [...pkg.n8n.nodes, ...pkg.n8n.credentials]) {
  assert.ok(fs.existsSync(path.resolve(rel)), `Missing compiled artifact: ${rel}`);
}
const wf = JSON.parse(fs.readFileSync('workflows/quickstart-workflow.json', 'utf8'));
assert.equal(wf.nodes.length, 2);
assert.equal(wf.nodes[1].type, '@beatapi/n8n-nodes-seedance-2-6.n8nnodesseedance26');
assert.equal(wf.nodes[1].parameters.model, 'seedance-2.6');
console.log('Verified n8n package metadata, dist artifacts, and LIVE quickstart workflow.');
