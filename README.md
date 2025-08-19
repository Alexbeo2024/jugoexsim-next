
# JUGOEXSIM — Next.js site (EN/SR)

Modern, premium, SEO‑ready site for a PR/brand presence.

## Features
- Next.js 14 (App Router) + Tailwind
- i18n routes: `/en/*` and `/sr/*` (switcher in header)
- Blog from Markdown in `content/posts`
- EURO 6 guide page
- Contact form via Formspree (replace action URL)
- SEO: `metadata`, OpenGraph, `sitemap.ts`, `robots.txt`

## Quick start
```bash
npm i
npm run dev
# open http://localhost:3000/en
```
Deploy to Vercel/Netlify easily.

## Where to edit
- Home: `app/[locale]/page.tsx`
- EURO6: `app/[locale]/euro6/page.tsx`
- Blog list: `app/[locale]/blog/page.tsx`
- Blog posts: `content/posts/*.md`
- Styles: `styles/globals.css`
- i18n messages: `messages/{en,sr}.json`

© 2025 JUGOEXSIM D.O.O.
# jugoexsim-next
# jugoexsim-next
