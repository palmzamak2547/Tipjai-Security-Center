<div align="center">

<a href="README.md"><img src="web/public/logo.svg" alt="Tipjai" width="56" height="56" /></a>

# Contributing to Tipjai Security Center

[ไทย](CONTRIBUTING.th.md) · **English** · [Deutsch](CONTRIBUTING.de.md) · [日本語](CONTRIBUTING.ja.md) · [Русский](CONTRIBUTING.ru.md)

</div>

For changes to the documentation or translations, link the affected page and include the language. Use the [pull request template](https://github.com/palmzamak2547/Tipjai-Security-Center/blob/main/.github/pull_request_template.md) to record what you checked.

## First contribution

- **Share feedback.** Use the [project page](https://github.com/palmzamak2547/Tipjai-Security-Center) to check the available feedback channels. Describe what you expected, what happened, and what would help.
- **Report a problem.** Include a short reproduction and the relevant environment. For a UI issue, a sanitized screenshot and the browser version can help. Remove credentials, private URLs, and sensitive task data before posting.
- **Report a security issue.** Do not open a public issue for a vulnerability; follow [SECURITY.md](SECURITY.md) to report it privately.
- **Suggest a change.** Check [open pull requests](https://github.com/palmzamak2547/Tipjai-Security-Center/pulls) for related work. Link to an existing discussion if there is one.

## Pull requests

- Keep the documented limit of seven open pull requests per contributor, including drafts. If you reach it, wait for an existing change to be reviewed before opening another.
- **One focused change per PR.** If a change has independent parts, split it into a small number of PRs and say in each description what the other parts depend on.
- **Keep each PR reviewable.** Split independent parts and say in each description what the other parts depend on. Aim for one coherent change per PR, not an arbitrary line count. A large mechanical change (localization files, documentation, generated code, test fixtures) is fine when a key-parity check, a schema check or a test verifies it; say how you verified it. If a PR is too large to review or audit reliably, it is parked with the `feature` label and we ask you to split it by subsystem. The PR is the unit of review, not the unit of the feature.
- **Security, concurrency and database changes stay small.** They are reviewed line by line, with an automated audit pass before merge; split early and keep the risky part isolated.
- **Every PR gets a first answer.** A parked PR stays open; address the split request and ask for review again. Duplicate or superseded PRs are closed with the reason and the number of the PR that replaces them.
- **First come, first served on overlapping work.** When two or more PRs address the same issue or the same fix, the earliest one gets the first chance. Post the review findings on that PR and give its author time to address them. Merge a later duplicate, or open a maintainer-side replacement, only if the earlier PR is abandoned or cannot be fixed. When you replace it, say so in the closing comment and credit the original author.
- **Describe the change.** State the problem, the behavior change and what you tested. A pull request with no description is a request for changes.
- **Keep "Allow edits by maintainers" enabled.** Leave the maintainer-edit checkbox checked on pull requests from personal forks so maintainers can resolve small conflicts or apply minor polish fixes directly on your branch without extra back-and-forth.
- **Do not edit `CHANGELOG.md`.** Maintainers update the changelog at release time; leaving `CHANGELOG.md` untouched avoids unnecessary merge conflicts while `main` moves quickly.
- **Provider support stays generic.** Any OpenAI- or Anthropic-compatible endpoint works through a model profile; provider convenience goes in as a neutral preset (name and base URL) or a docs recipe, with no vendor logos, promotional codes, baked vendor endpoints, or vendor-specific environment variables. A new wire format needs a schema migration, a profile save/load test, and a live connection test.

## Checking the web app

Use Node 22 and run `bash scripts/verify.sh --web-only --keep-going` from the
repository root. This checks TypeScript and runs every `test:*` script in
`web/package.json`. The failure summary gives the command to rerun each
failed check. Omit `--keep-going` to stop at the first failure.

Add `--full` for Biome and the static build. Use a checkout with LF line
endings for Biome and a POSIX shell for the static build. To reproduce a
clean CI install, run `(cd web && npm ci)` first. The verifier reuses an
existing `web/node_modules` unless the lockfile is newer.

On memory-constrained hosts (< 4 GiB RAM), cap build workers with
`NEXT_BUILD_CPUS=1 npm run build:static` in `web/`; for fast local parallel
execution of all web unit test suites, run `node scripts/run-tests.mjs` in `web/`.

For each new `test:*` script, add a matching `npm run test:…` step to the
`web` job in `.github/workflows/ci.yml`. Run `bash scripts/test-verify.sh`
to check that the local and CI commands agree without installing dependencies.

## Checking Go dependencies

The main CI job and release builds use the Go version in `go.mod`. Before building, CI and
`scripts/verify.sh --go-only` run `go mod tidy -diff` to report stale module
files and `go mod verify` to check the downloaded module cache for changes.
If the first check shows a diff, run `go mod tidy` with the project's Go version
and review the changes to `go.mod` and `go.sum` together. If every line of
`go.sum` shows up as changed in an existing Windows checkout, save it with LF
line endings and repeat the check.

In Git Bash or WSL, `scripts/verify.sh` tries `go.exe` if `go` is missing
from `PATH` and `gofmt.exe` if `gofmt` is missing. To override either choice,
set `GO_CMD` or `GOFMT_CMD` to an executable name or path without arguments.
For example, to select the Windows tools explicitly:

```bash
GO_CMD=go.exe GOFMT_CMD=gofmt.exe bash scripts/verify.sh --go-only
```

## Updating Docker image pins

The Dockerfile and the PostgreSQL service in `docker-compose.yml` use a readable tag followed
by a digest. Review these pins regularly for upstream security updates. When refreshing a pin,
run `docker buildx imagetools inspect <image>:<tag>` and use the top-level index digest. Check
that the index includes `linux/amd64` and `linux/arm64` before proposing the update. Record the
old and new digests in the PR so reviewers can verify the change.

## Issues

- If Issues is enabled, report one problem at a time. Include the version or commit, what you expected and what you observed. When Issues is unavailable, put the context for a proposed fix in the pull request itself.

## Security

- Do not open a public issue for a vulnerability in Tipjai Security Center itself. Follow the [private reporting instructions](SECURITY.md#reporting-a-vulnerability).
