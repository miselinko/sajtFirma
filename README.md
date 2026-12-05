# AVELCORIS

Starter repository for an independent software engineering team website. AVELCORIS is a working brand.

## Development

Use Node.js 24 and npm.

```bash
cd frontend
npm ci
npm run dev
```

Run `npm test`, `npm run lint`, and `npm run build` before opening a pull request. Use feature branches and merge reviewed PRs after CI passes.

## Deployment

Vercel: set Root Directory to `frontend`, framework to Vite, install to `npm ci`, build to `npm run build`, output to `dist`. Automatic Git deployments are disabled until approval. Commercial hosting requires a suitable plan. Remove the noindex directive before public launch.

## Scope

Frontend only for now. Brand strings live in `src/brand.ts` and the HTML title. No real contact address, client claims, team biographies or secrets until approved. Add a backend only when needed.
