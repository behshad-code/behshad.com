# Repository instructions

Applies to this repository and all website development tasks.

**Mandatory first read for every new website development session:** [AI-assisted GitHub connection and release runbook](.github/ASSISTANT-DEVELOPMENT-RUNBOOK.md). Use the connected GitHub app for authenticated repository work. A local shell `git clone` or DNS/network failure does **not** mean the GitHub app is disconnected. Verify connector status using repo metadata, an authenticated file read, and (if necessary) a scoped non-production branch test before asking for reconnection or changing the established workflow.


1. Read `README.md` before editing. For any Men's Health Compass work also read `health/SITE-ARCHITECTURE.md` and `health/README.md` before changing pages. For Learning work, read [learning/README.md](learning/README.md) before editing; follow its editorial, sandbox, QA and approval gates. Treat the general `/health/` topic hub, `/health/<topic>/` home, and individual articles as separate content layers. Run `node health/check-hierarchy.mjs` before merging changes. Follow the approved preview hosting and security rules. The approved review method is a complete, navigable GitHub Pages sandbox in this repository at one stable `https://behshad.com/sandbox/<feature>-review/` entry URL. Keep an existing approved review URL unless the user requests a change.
2. Never create or share raw.githack.com, rawcdn.githack.com, RawGit, or equivalent third-party rendering/caching previews. Never introduce an alternative preview provider without the user's explicit instruction.
3. Public repositories and GitHub Pages sandboxes are public, even with `noindex`. Never commit credentials, confidential source documents, or private working material to any public branch.
4. Record current `main` before starting; inspect open work and preserve concurrent changes. Use a scoped branch and pull request. Do not force-push, bypass protections, merge unrelated feature drafts, or change DNS/CNAME as a workaround.
5. Preserve approved layouts, content, artwork, Ballot Compass, and analytics. Make surgical changes. Do not publish feature changes to the live site without explicit user approval. Do not delete active development branches or sandboxes as unrelated cleanup.
6. Verify source boundaries and links, then actually test the hosted sandbox on desktop and mobile. State unavailable checks honestly; a successful commit or build alone does not prove browser behavior.
7. Promote the exact approved content through a scoped PR. Verify the production deployment before separately removing obsolete sandbox files. Never claim that removing a branch or purging a cache erases public history or all existing copies.
