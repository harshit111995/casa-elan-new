// Site settings. Values come from environment variables (set them in Vercel → Settings → Environment Variables,
// or in a local `.env.local` file). See `.env.example` and DEPLOY.md.

// Calendly booking page, e.g. https://calendly.com/thecasaelan/consultation
export const CALENDLY_URL = process.env.NEXT_PUBLIC_CALENDLY_URL || '';

// Supabase project (Project Settings → API). The anon key is safe in the browser:
// the database only allows *inserting* enquiries, never reading them (see supabase/schema.sql).
export const SUPABASE_URL = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').replace(/\/$/, '');
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
export const ENQUIRIES_READY = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export const CONTACT = {
  email: 'panditdimple21@gmail.com',
  phone: '+91 91685 21942',
  phoneHref: 'tel:+919168521942',
  place: 'Baner, Pune, Maharashtra',
};
