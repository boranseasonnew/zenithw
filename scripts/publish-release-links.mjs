// Only send version-bearing files, never arbitrary build outputs, to the GitHub API.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const git = (...args) => execFileSync('git', args, {encoding: 'utf8'}).trim();
const repo = 'boranseasonnew/zenithw';
assert.equal(process.env.GITHUB_REPOSITORY, repo);
const preview = process.env.PREVIEW !== 'false' || process.env.GITHUB_EVENT_NAME === 'push';
const head = git('rev-parse','HEAD');
const config = JSON.parse(readFileSync('shared/site-config.json'));
const { windows, android } = config;
const changed = git('diff','--name-only','HEAD').split('\n');
const paths = new Set(changed.filter(p =>
  /^(shared\/(?:site-config\.json|pages-cache-assets\.mjs)|README(?:\.[a-zA-Z-]+)?\.md|frontend\/(?:llms(?:-full)?\.txt|version\.js|pc-app\.html|settings\.html|sitemap\.xml|(?:[a-zA-Z-]+\/)?(?:downloads|index)\.html))$/.test(p)));
assert.ok(paths.has('shared/site-config.json'));
for (const name of ['linux','windows']) {
  const badge = 'assets/' + name + '-v' + windows.version + '.svg';
  if (!git('ls-files', '--', badge)) paths.add(badge);
}
const additions = [...paths].map(path => ({path, contents:readFileSync(path).toString('base64')}));
assert.equal([...paths].filter(p=>p.endsWith('/downloads.html')).length,13);
assert.equal([...paths].filter(p=>p.startsWith('README')).length,13);
console.log(preview ? 'Previewing' : 'Publishing', paths.size, 'files based on', head);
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
