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

## Admin page (add, edit, delete, reorder projects)

Projects now live in a Postgres database (Neon works well) and are managed at `/admin`.

1. Create a Neon database and copy `.env.example` to `.env`. Fill in `DATABASE_URL`, `DATABASE_URL_UNPOOLED`, `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET`.
2. `npm install`
3. `npm run db:push` creates the table.
4. `npm run db:seed` imports the five starter projects from `data/projects.ts` (run it once; running it again only re-adds starter projects you deleted).
5. `npm run dev`, then open http://localhost:3000/admin and sign in.

On Vercel, add the same four variables in Project Settings > Environment Variables and redeploy. If you connect Neon through the Vercel integration, `DATABASE_URL` and `DATABASE_URL_UNPOOLED` are added for you. Run steps 3 and 4 once against the production database.

Notes
- The public page refreshes right after you save in the admin, and at most every 60 seconds otherwise.
- If the database is missing or unreachable, the public page falls back to the starter list in `data/projects.ts`.
- Sign-in is one shared password with an 8-hour session. Use a long passphrase and keep it private.
- Image paths must point to a file in the `public/` folder, for example `/projects/my-project.png`.
