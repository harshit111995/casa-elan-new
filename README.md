# The Casa Elan — Dimple Pandit Portfolio (Next.js)

Light beige and gold portfolio with a scroll-driven 3D camera, built with Next.js (App Router).

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
```

## Go live
Step-by-step for GitHub, Supabase (enquiry form), Calendly and Vercel: **[DEPLOY.md](DEPLOY.md)**.

Environment variables (see `.env.example`): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_CALENDLY_URL`.

## Build
```bash
npm run build      # static site written to /out
```
`/out` can be uploaded as-is to any static host. On Vercel or Netlify, import the repo; no settings needed.

## Where things live
- `lib/data.js` — all content: projects, studio pieces, skills, hero layout. Edit text here.
- `public/img/` — every image, cropped from the CV and portfolio PDF.
- `components/Sections.js` — page sections (hero, portal, about, projects, experience, skills, studio, contact).
- `components/ProjectPage.js`, `components/Lightbox.js` — project pages and the image viewer.
- `hooks/useEngine.js` — the scroll/camera engine (3D dolly, arch portal, gallery walk, marquees, cursor).
- `components/EnquiryForm.js` — enquiry form (saves to Supabase table `enquiries`; schema in `supabase/schema.sql`).
- `lib/config.js` — Calendly link, Supabase keys (from env vars), contact details.
- `app/globals.css` — styles and colour tokens (`--bg`, `--gold`, …) at the top.

Fonts (Cormorant Garamond, Jost, Pinyon Script) are self-hosted via `@fontsource`, so no external requests.
