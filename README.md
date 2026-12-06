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

One-page English site: services, track record, team, how we work and contact. The contact form opens a prefilled email to the brand address; nothing is stored or sent by the site.

Content rules: every claim must be traceable to a team member's CV or confirmed by the team. Work from previous employers is labelled as such and client names are withheld. Team profiles are published only with each member's approval; a member without a confirmed summary is shown as "profile in preparation". CVs never go into the repository (`*.pdf` is ignored).

Where things live: brand name, tagline, location and email in `src/brand.ts`; team in `src/team.ts`; copy in `src/content.ts`; sections in `src/components/`; visual system in `src/index.css` (colours, fonts and spacing are CSS variables at the top); logo in `src/components/Logo.tsx`; HTML title and meta tags in `index.html` (brand placeholders such as `%BRAND_NAME%` are filled from `brand.ts` at build time); favicon in `public/favicon.svg`; link preview image in `public/og.png` (1200×630). After changing the brand, regenerate it: run `npm run dev`, open `/og-card.html` and save a 1200×630 screenshot as `public/og.png`. The public address used in link previews is `url` in `brand.ts`.

## Deployment

Vercel: root `frontend`, Vite, Node 24, install `npm ci`, build `npm run build`, output `dist`. Git auto-deployment disabled; deploy reviewed commits explicitly. Keep noindex until launch. Use a suitable commercial hosting plan before business use.

## Before public launch

Approve brand and domain, verify team biographies and permission to publish them, connect a real contact address and secure form delivery if needed, finalize privacy information, remove preview labels and noindex after approval.
