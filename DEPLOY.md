# Going live — The Casa Elan

About 20 minutes, done once. You'll set up three free accounts, each with your own email:

| Service | What it does here |
|---|---|
| **GitHub** | Stores the website's code |
| **Supabase** | Saves every enquiry from the website form |
| **Vercel** | Publishes the website and rebuilds it whenever the code changes |

Calendly you already have — you only need its link.

---

## 1. Supabase — where enquiries are saved

1. Go to **supabase.com** → **Start your project** → sign in (signing in with GitHub is easiest).
2. **New project**. Name: `the-casa-elan`. Choose a strong database password and save it somewhere safe. Region: **Mumbai (ap-south-1)**. Click **Create new project** and wait a minute or two.
3. In the left menu open **SQL Editor** → **New query**. Open the file `supabase/schema.sql` from this project, copy everything, paste it in, and click **Run**. You should see "Success. No rows returned".
4. Open **Project Settings → API** (in some dashboards: **Project Settings → Data API** and **API Keys**). Copy two values and keep them for step 3:
   - **Project URL** — looks like `https://abcdefghijk.supabase.co`
   - **anon public** key — a long text starting with `eyJ…` (or a "publishable" key starting with `sb_publishable_…`)

   Use the **anon / publishable** key only. Never put the `service_role` / secret key into the website.

**Reading enquiries:** Supabase → **Table Editor** → `enquiries`. Newest first is easiest: sort by `created_at`. You can change the `status` column to `contacted` or `closed` as you go.

*Why this is safe:* the website's key can only **add** enquiries. Nobody can read, change or delete them except you, signed in to Supabase.

---

## 2. Calendly — the booking link

In Calendly open the event people should book (for example "Consultation") → **Copy link**. It looks like `https://calendly.com/your-name/consultation`. Keep it for step 3.

---

## 3. GitHub — store the code

**Option A — someone else uploads it for you (easiest for you)**
1. Sign in at **github.com** → **+** (top right) → **New repository**. Name: `the-casa-elan`. Choose **Private**. Don't tick any boxes. **Create repository**.
2. In the new repository: **Settings → Collaborators → Add people** → enter the GitHub username of the person helping you → they accept the invite and push the code.

**Option B — upload it yourself**
With Git installed, in the project folder:
```bash
git init
git add .
git commit -m "The Casa Elan website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/the-casa-elan.git
git push -u origin main
```
(Or use **GitHub Desktop**: File → Add local repository → Publish repository.)

Never upload a `.env.local` file — it's excluded automatically.

---

## 4. Vercel — put the site online

1. Go to **vercel.com** → **Sign up** → **Continue with GitHub** (use the same GitHub account).
2. **Add New… → Project** → find `the-casa-elan` → **Import**. (If it isn't listed, click **Adjust GitHub App Permissions** and allow access to that repository.)
3. Vercel detects **Next.js** automatically — leave the build settings as they are.
4. Open **Environment Variables** and add these three (names exactly as written):

   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | the Project URL from step 1 |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | the anon / publishable key from step 1 |
   | `NEXT_PUBLIC_CALENDLY_URL` | the Calendly link from step 2 |

5. Click **Deploy**. In about a minute you get a live address like `the-casa-elan.vercel.app`.

**Changed a variable later?** Vercel → Project → **Settings → Environment Variables** → edit → then **Deployments** → latest → **⋯ → Redeploy**. (These values are built into the site, so a redeploy is needed.)

**Your own domain (e.g. thecasaelan.com):** Vercel → Project → **Settings → Domains** → **Add** → follow the DNS instructions it shows for your domain provider.

---

## 5. Check it works

1. Open the live site → **Contact** → send a test enquiry. You should see "Your enquiry is in."
2. Supabase → **Table Editor → enquiries** — your test row is there. Delete it if you like.
3. Click **Book an appointment** — your Calendly page opens.

If the form says *"Online enquiries aren't switched on yet"*, the two Supabase variables are missing or misspelled in Vercel — fix them and **Redeploy**.

---

## Optional: an email for every new enquiry

Supabase can call another service when a row is added: **Integrations → Database Webhooks** (older dashboards: **Database → Webhooks**) → create a webhook on the `enquiries` table for **Insert** events, pointed at a Zapier or Make "catch hook" URL that sends you an email or WhatsApp message.

---

## Editing the site later

- Text, projects, captions: `lib/data.js`
- Contact details: `lib/config.js`
- Images: `public/img/`
- Colours: top of `app/globals.css`

Commit and push to GitHub — Vercel rebuilds and publishes automatically within a minute or two.

Local preview: `npm install`, copy `.env.example` to `.env.local` and fill it in, then `npm run dev` → http://localhost:3000
