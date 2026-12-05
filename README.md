# AVELCORIS

Starter repository for the independent software engineering team website. AVELCORIS is a working brand.

## Development

Use Node.js 24 and npm.

```bash
cd frontend
npm ci
npm run dev
```

Run `npm test`, `npm run lint`, and `npm run build` before opening a pull request. Use feature branches and merge reviewed PRs after CI passes.

## Deployment

Vercel: set Root Directory to `frontend`, framework to Vite, install to `npm ci`, build to `npm run build`, output to `dist`. Do not publish the draft before approval. Commercial hosting requires a suitable plan.

## Scope

Frontend only for now. Keep the brand in `src/brand.ts`. No real contact address, client claims, team biographies or secrets until approved. Add a backend only when needed.
