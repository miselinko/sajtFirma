# AVELCORIS

Independent software engineering team website. AVELCORIS is a working brand; this is a review draft, not a launched business website.

## Local development

Node.js 24 and npm.

```bash
cd frontend
npm ci
npm run dev
```

Before opening a PR: `npm test`, `npm run lint`, `npm run build`. CI also audits production dependencies.

## Website

One-page English site with an original isometric engineering drawing, accessible mobile navigation, expandable expertise, collaboration models and a client-side project brief builder. No data is transmitted or stored by the form. No team names, photographs, client claims or unverified references.

Brand: `src/brand.ts`; copy: `src/content.ts` and `src/App.tsx`; visual system: `src/index.css`; HTML title and favicon in `index.html` and `public/favicon.svg`.

## Deployment

Vercel: root `frontend`, Vite, Node 24, install `npm ci`, build `npm run build`, output `dist`. Git auto-deployment disabled; deploy reviewed commits explicitly. Keep noindex until launch. Use a suitable commercial hosting plan before business use.

## Before public launch

Approve brand and domain, verify team biographies and permission to publish them, connect a real contact address and secure form delivery if needed, finalize privacy information, remove preview labels and noindex after approval.
