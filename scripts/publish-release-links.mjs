// Only send version-bearing files, never arbitrary build outputs, to the GitHub API.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

import { plannedChanges, synchronize } from './sync-releases.mjs';

const git = (...args) => execFileSync('git', args, {encoding:'utf8', maxBuffer: 8 * 1024 * 1024});
const repo = 'boranseasonnew/zenithw';
assert.equal(process.env.GITHUB_REPOSITORY, repo);
const preview = process.env.PREVIEW !== 'false' || process.env.GITHUB_EVENT_NAME === 'push';
const head = git('rev-parse','HEAD').trim();
const original = path => git('show', head + ':' + path);
const config = JSON.parse(original('shared/site-config.json'));

// Reproduce the exact permitted patch from the checked-out commit and verified releases.
// Never publish arbitrary files from the build directory, even inside Downloads.
let get;
if (preview) {
  const { previewFixture } = await import('../tests/release-fixture.mjs');
  get = previewFixture(config).get;
}
const { next } = synchronize(config, get);
const { windows, android } = next;
const expected = plannedChanges(config, next, original);
assert.ok(expected.size, 'No verified update to publish');
const changed = git('diff','--name-only','-z','HEAD').split('\0').filter(Boolean);
assert.deepEqual(changed.sort(), [...expected.keys()].sort(), 'Unexpected files in release update');
const additions = [...expected].map(([path, content]) => {
  const actual = readFileSync(path, 'utf8').replaceAll('\r\n','\n');
  assert.ok(actual === content, 'Unexpected content in ' + path);
  return {path, contents:Buffer.from(content).toString('base64')};
});
console.log(preview ? 'Previewing' : 'Publishing', expected.size, 'files based on', head);
const input = {
  branch: {repositoryNameWithOwner:repo, branchName:'main'},
  expectedHeadOid:head,
  message:{headline:'Sync downloads for Desktop ' + windows.version + ' and Android ' + android.version},
  fileChanges:{additions},
};
const request = { query:'mutation($input: CreateCommitOnBranchInput!) { createCommitOnBranch(input: $input) { commit { url } } }',variables:{input} };
if (preview) {
  console.log('Preview only. No remote write.');
  process.exit(0);
}
const result = execFileSync('gh',['api','graphql','--input','-'],{input:JSON.stringify(request),encoding:'utf8'});
console.log(JSON.parse(result).data.createCommitOnBranch.commit.url);
