# Physique Lab

Marketing site for Shrivatsa Ayachit, certified personal trainer.
Phase 1 only: public pages + lead capture. Admin panel and client portal come later.

## Run it

```bash
npm run dev
```

Then open http://localhost:3000. Full step-by-step guide — every page, database setup,
production build, deploy, troubleshooting — in [RUNNING.md](RUNNING.md).

## Before it goes live

1. **Fill in the content.** Every word, price and phone number is in [lib/content.js](lib/content.js).
   Search for `TODO` and `PLACEHOLDER` — nothing marked that way should survive launch.
2. **Set up the database.** Create a Supabase project, run [supabase/schema.sql](supabase/schema.sql)
   in the SQL editor, then copy `.env.example` to `.env.local` and fill in the URL and service key.
   Until this is done the lead form shows the phone/WhatsApp fallback instead of saving.
3. **Add real photos.** Every `<Photo>` component is a labelled empty slot. Replace with
   `next/image` and compress before uploading — the transformation shots will be huge.
4. **Lead alerts (optional).** Add the Twilio variables to get a WhatsApp message when a lead
   comes in. Without them leads still save, you just have to check the database.

## Layout

```
app/
  page.js              home
  services/            list + one indexable page per service
  about, results, pricing, contact, privacy, terms
  api/leads/route.js   validates, saves to Supabase, alerts the owner
components/            nav, footer, lead form, whatsapp button, photo placeholder
lib/content.js         all copy — the only file you edit for content changes
lib/supabase.js        server-side client (service key, never import client-side)
lib/notify.js          Twilio alert, best effort
supabase/schema.sql    leads table
```

## Deploy

Push to GitHub, import in Vercel, add the same environment variables there, point
`physiquelab.in` at it.
