# Git commit authorship and messages

- Use `boranseasonnew <214559288+boranseasonnew@users.noreply.github.com>` as the default author and committer for new commits in this repository.
- Only when Boran explicitly requests publishing as Codex, use `Codex <codex@openai.com>` for that commit. Keep the default identity unchanged for subsequent commits.
- In both cases, omit automatic `Co-authored-by` trailers and attribution boilerplate. Write a concise, change-specific subject and a separate body explaining what changed and why. Include relevant user impact or verification when useful.
- Check the author, committer, subject and body before pushing. Do not rewrite published history to change attribution.

## Website dependency locks

- Cloudflare Pages installs with pnpm. When changing root dependencies, update both `package-lock.json` and `pnpm-lock.yaml`.
- Verify `pnpm install --frozen-lockfile` and the complete website production build in an isolated checkout before pushing dependency changes.
