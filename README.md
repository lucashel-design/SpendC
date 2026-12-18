# SpendC

A personal finance dashboard that shows my real CaixaBank transactions: how much I earned and spent this month, and whether each spending group and category is above or below its average of the last 3 months and its monthly goal.

**[Live demo](https://spendc-demo.vercel.app)**: runs with fake data generated from today's date.

> My real deployment is private because it shows my bank data. It uses Vercel Deployment Protection on all deployments, which also covers the `/api` routes, so it must never be switched to Standard protection. The demo sets `DEMO_MODE=true`, which returns generated transactions and has no GitHub token configured.

![SpendC screenshot](docs/screenshot.png)

## Features

- **Monthly summary**: income, expenses and balance for the current month, ignoring internal transfers (savings pots, investments).
- **Health bars**: fixed and variable expenses compared with the average of the previous 3 months. The bar fills up green and turns red when the month passes the average.
- **Spending goals**: a blue line on each category bar marks the monthly goal from my family budget spreadsheet. The goals live in the private data repository, next to the transactions.
- **Drill-down navigation**: group → categories → transactions of that category this month, newest first.
- **Last sync date**: shows when the bank data was last updated.
- **Loading and error states**.

## How it works

```mermaid
flowchart LR
    A[CaixaBank] -->|PSD2 open banking| B[Enable Banking API]
    B -->|GitHub Action, scheduled| C[caixabank-sync repo<br/>transactions.json]
    C -->|GitHub API + token| D[Vercel serverless functions<br/>/api/transactions<br/>/api/last-sync]
    D -->|fetch| E[SpendC<br/>React app]
```

1. A separate repository, caixabank-sync (private), runs a GitHub Action twice a day. It fetches new transactions through the Enable Banking API, categorizes them with keyword rules and commits them to a JSON file.
2. Two serverless functions on Vercel read that file and the date of the last successful sync, using a GitHub token that **never reaches the browser**.
3. The React app calls those functions and does all the calculations on the client.

## Tech stack

| Area | Tools |
| --- | --- |
| Front end | React 19, TypeScript, Vite |
| Styles | SCSS with CSS Modules, shared variables and mixins |
| Back end | Vercel serverless functions |
| Tests | Vitest |
| CI/CD | GitHub Actions (lint, tests, build on every PR), Vercel deploys |

## Technical decisions

- **Demo mode for privacy.** A separate Vercel project serves generated transactions, so the app can be public without exposing real data.
- **The token stays on the server.** The transactions live in a private repository. Reading them needs a GitHub token, so the React app calls my own `/api` functions instead of GitHub directly. Anything in the React bundle is visible to the user.
- **Least privilege.** The token is fine-grained: one repository, read-only access to contents and Actions.
- **Respecting the bank limits.** PSD2 allows about 4 unattended requests per day, so the sync runs on a schedule. I planned a "sync now" button, but dropped it: it used part of that limit and added a lot of complexity for little value.
- **Raw data in, formatting at render time.** Dates and amounts are stored as they come from the API and only formatted when shown, so comparisons and calculations never work on formatted text.
- **Never mutating state.** When sorting transactions I filter first (which creates a new array) and sort that copy, so the React state is never changed by accident.
- **Tests found a real bug.** A unit test showed that a month with no spending returned `-0` instead of `0`.
- **Simple code on purpose.** Most helpers use plain `for` loops and `if` statements, so every step is easy to read and explain.

## Project structure

```
api/                    Vercel serverless functions (server side)
src/
├── components/         one folder per component (.tsx + .module.scss + index.ts)
├── styles/             reset, variables, mixins and global styles
├── types/              shared TypeScript types
├── utils/              calculations and formatting, with unit tests
└── App.tsx             data loading, loading and error states
```

## Running locally

Requirements: Node.js 24 and access to the private data repository.

```bash
git clone https://github.com/lucashel-design/SpendC.git
cd SpendC
npm install
cp .env.example .env.local   # then add your GITHUB_TOKEN
npm run dev:full             # starts Vite and the /api functions (Vercel CLI via npx)
```

`npm run dev` starts only the front end, so the `/api` routes will not work with it.

No token? Add `DEMO_MODE` to the Vercel Development environment (`npx vercel env add DEMO_MODE development`, value `true`) to run with fake data.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev:full` | App and API functions locally |
| `npm test` | Unit tests in watch mode |
| `npm run test:run` | Unit tests once (used by CI) |
| `npm run lint` | ESLint |
| `npm run build` | Type check and production build |

## Workflow

Every change follows the same cycle: issue → branch → small [Conventional Commits](https://www.conventionalcommits.org/) → pull request → CI checks → squash merge.

## Roadmap

- Choose other months, not only the current one
- Responsive layout and accessibility review

## Author

Lucas Helfensteller Silva · [GitHub](https://github.com/lucashel-design)
