# Stockify

Stockify is a full-stack learning project built with React, Express and MongoDB. Its dashboard uses static sample prices for an educational simulation. This repository has no verified public demo URL.

[Project log](PROJECT_LOG.md) · [Public page routes](frontend/src/index.js) · [Accessibility test](frontend/src/landing_page/Notfound.test.js)

## Architecture

```mermaid
flowchart LR
  A[Public React pages] --> B[Express API]
  C[React dashboard] --> B
  B --> D[(MongoDB)]
```

| Directory | Responsibility |
| --- | --- |
| [frontend](frontend/) | Public pages, shared navigation and routing |
| [dashboard](dashboard/) | Charts and account views using sample market data |
| [backend](backend/) | Node.js API and database access |

## Accessibility example

When a visitor follows an outdated link, the [fallback page](frontend/src/landing_page/Notfound.js) moves focus to its heading and offers a link home. It restores the previous tab title on unmount. The component test checks these behaviors using accessible names and roles.

With frontend dependencies installed, run the focused test from the repository root.

```sh
cd frontend
npm test -- --watchAll=false --runInBand --runTestsByPath src/landing_page/Notfound.test.js
```

## Project notes

The original [feature descriptions](https://github.com/kushagrad-dev/Stockify_trading/blob/b5bfeed8efcbb67cd8a49bcb47e332bc00058134/README.md) are preserved in Git history. The [project log](PROJECT_LOG.md) records which changes have been checked and the limits of those checks.
