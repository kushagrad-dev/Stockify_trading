# Stockify project log

[Overview](README.md) · [Full commit history](https://github.com/kushagrad-dev/Stockify_trading/commits/main/)

Add one dated entry per meaningful change, newest first. Group related fixes. Describe the problem, decision, evidence and outstanding checks. Link the change to a file, commit or pull request. Keep credentials and personal data out of the log.

## 2026-12-27 — Public page accessibility and documentation

- **Problem** — The missing-page view gave visitors no direct way home. The README contained a deployment placeholder and ended inside a code block.
- **Decision** — Give the [404 heading](frontend/src/landing_page/Notfound.js) programmatic focus without adding a tab stop. Restore the previous title on unmount. Replace the placeholder with a clear deployment status and link the previous feature notes.
- **Verification** — The [component test](frontend/src/landing_page/Notfound.test.js) passed in isolation with React 19.2.4, Testing Library, jsdom and a Node test harness. It covered the named landmark, focus, title cleanup and link destination.
- **Open checks** — The repository's React Scripts runner, deployed routing and screen reader behavior remain unverified.

## Earlier milestones

These entries summarize commit messages. They do not establish runtime behavior.

| Date | Change | Evidence |
| --- | --- | --- |
| 2026-09-08 | Dashboard display revisions | [6f0a00f](https://github.com/kushagrad-dev/Stockify_trading/commit/6f0a00fd841057311fa49939c1ea34d72d4ed9b3) through [b5bfeed](https://github.com/kushagrad-dev/Stockify_trading/commit/b5bfeed8efcbb67cd8a49bcb47e332bc00058134) |
| 2026-09-07 | README revision and routing changes | [b9d75d4](https://github.com/kushagrad-dev/Stockify_trading/commit/b9d75d4781c71827d69caaa30ad5545010375f0d), [92e4f58](https://github.com/kushagrad-dev/Stockify_trading/commit/92e4f587847c599394d514c2f44bb04cd6ebe177) |
| 2026-09-05 | Login and routing revisions | [67c3380](https://github.com/kushagrad-dev/Stockify_trading/commit/67c3380ec077a2b910b499f74dbc34538ff9c459), [0b39e8c](https://github.com/kushagrad-dev/Stockify_trading/commit/0b39e8c910045e5d408392d4b85ece6d05915506) |
