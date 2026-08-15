# Equine Elevate

A digital-first operating site for low-barrier United States horse businesses: print-on-demand merch, digital products, content, event services, courses, and transport support.

Live: [https://equine-elevate-hub-2026.web.app](https://equine-elevate-hub-2026.web.app)

## Stack

- Next.js (static export)
- Firebase Hosting (`equine-elevate-hub-2026`)

## Local

```bash
npm install
npm run dev
```

## Ship

```bash
npm run build
firebase deploy --only hosting --project equine-elevate-hub-2026
```

The production build writes static files to `out/`.
