# Web Work Hub

Portfolio site for Sampson Havor. Built with Next.js (App Router), TypeScript and Tailwind CSS 4.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check
```

Needs Node 20 or later.

## Edit your content

- `data/projects.ts`: add, remove or reorder projects. Each entry is one card.
- `data/site.ts`: your name, headline, intro, contact links and services.
- `public/projects/`: drop a screenshot named after the project (`homecoming.png`, `foothill-commons.png`, `studycircle.png`, `skill-share-hub.png`, `smart-study-planner.png`). The project ships with designed preview images there. Replace any of them with a real screenshot of the same name (about 1200 × 600, PNG) and the card updates automatically.
- `app/globals.css`: colours and fonts (change `--color-accent` to restyle the whole site).

## Deploy

1. Push this folder to a new GitHub repo.
2. Import the repo at vercel.com/new and press Deploy. No settings are needed.
