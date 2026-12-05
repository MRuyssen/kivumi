# ADR-008: A public GitHub repository

## Status
Accepted

## Date
2026-12-05

## Context
Kivumi must be free to run. On GitHub's free plan a private repository gets no branch protection and no GitHub Pages; both need GitHub Pro. The workflow relies on branch protection (pull request and the `build` check before merging to `main`), and stage A of Eri's iPhone app is the Pages build.

## Decision
Keep the repository public on the free plan. The code stays unlicensed: being public grants no open-source licence.

## Alternatives Considered

### Private repository with GitHub Pro
Gives branch protection and Pages, but is a paid service.

### Private repository on the free plan
No branch protection, so nothing stops a merge with a failing `build`; the web app would go to Cloudflare Pages instead.

## Consequences
- Branch protection on `main`, GitHub Pages and GitHub Actions are free.
- Anyone can read the code, the issues and the pull requests. No secrets, personal data or household details go into the repo, issues or commits; `.env` and `.mcp.json` stay git-ignored.
- Household data lives in Dexie and Dexie Cloud, never in the repo.
- Choosing an open-source licence later is a separate decision.
