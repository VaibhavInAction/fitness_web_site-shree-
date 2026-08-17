# How to run the whole website

Everything you need, start to finish. Commands are for Windows PowerShell, run from
the project folder.

---

## 1. One-time setup

You need **Node.js 20 or newer**. Check it:

```powershell
node -v
npm -v
```

Install the packages (only needed once, or after `package.json` changes):

```powershell
npm install
```

---

## 2. Start the site

```powershell
npm run dev
```

You will see:

```
▲ Next.js 16.3.1 (Turbopack)
- Local:         http://localhost:3000
- Network:       http://192.168.31.182:3000
✓ Ready in 1.1s
```

Open **http://localhost:3000** in a browser. That is the whole website.

- **Local** — only this computer.
- **Network** — open it on your phone, as long as the phone is on the same WiFi.
  Useful for checking the mobile layout for real.

Edit any file and save; the browser refreshes on its own. Stop the server with
`Ctrl + C` in the terminal.

> If you see a list of files instead of the website, you opened the **folder**, not
> the server. Do not double-click `index.html` or browse the folder — there is no such
> file. The site only exists while `npm run dev` is running, at `http://localhost:3000`.

---

## 3. Every page on the site

All of these were tested and return 200. Type them after `http://localhost:3000`:

| URL | What it is |
| --- | --- |
| `/` | Home |
| `/services` | All services |
| `/services/personal-training` | One-to-one training |
| `/services/strength-conditioning` | Strength & conditioning |
| `/services/fat-loss` | Fat loss |
| `/services/rehabilitation` | Rehabilitation |
| `/services/mobility` | Mobility |
| `/services/lifestyle-coaching` | Lifestyle coaching |
| `/about` | About Shrivatsa |
| `/results` | Client results |
| `/pricing` | Pricing |
| `/contact` | Contact + lead form |
| `/privacy` | Privacy policy |
| `/terms` | Terms |
| `/sitemap.xml` | Sitemap for Google (generated) |
| `/robots.txt` | Crawler rules (generated) |

There is one API endpoint, not a page: `POST /api/leads` — the contact form posts to it.

---

## 4. Making the lead form actually work

Right now the form **looks** fine but cannot save anything: there is no database
connected, so submitting shows the red "That did not send — call/WhatsApp instead"
message. That is deliberate fallback behaviour, not a bug.

To make it save leads:

**a. Create the database**

1. Make a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor**, paste the contents of `supabase/schema.sql`, run it.
   That creates the `leads` table.
3. Go to **Project Settings → API** and copy the **Project URL** and the
   **`service_role` key** (the secret one, not `anon`).

**b. Put the keys in the project**

```powershell
Copy-Item .env.example .env.local
notepad .env.local
```

Fill in:

```
SUPABASE_URL=https://xxxxxxxx.supabase.co
SUPABASE_SERVICE_KEY=eyJhbGciOi...
```

**c. Restart the server** — `Ctrl + C`, then `npm run dev` again. Environment
variables are only read at startup.

Submit the form at `/contact`. The lead appears in Supabase under
**Table Editor → leads**.

> `.env.local` holds a secret key. It is already in `.gitignore` — never commit it,
> never paste it in chat or screenshots.

---

## 5. WhatsApp alerts (optional)

Without this, leads still save — you just have to check Supabase yourself. With it,
Shrivatsa gets a WhatsApp message the moment a lead comes in.

Add to `.env.local` from your [Twilio](https://twilio.com) console:

```
TWILIO_SID=ACxxxxxxxx
TWILIO_TOKEN=xxxxxxxx
TWILIO_FROM=whatsapp:+14155238886
OWNER_PHONE=whatsapp:+919405661741
```

Restart the server. If the alert fails the lead is still saved — that path is
deliberately best-effort.

---

## 6. Testing the production build

`npm run dev` is the fast development mode. Before deploying, check the real build:

```powershell
npm run build
npm run start
```

Also at http://localhost:3000, but this is the optimised version — this is what
catches errors that dev mode hides. Run `npm run build` before every deploy.

Check code style at any time:

```powershell
npm run lint
```

---

## 7. Putting it on the internet

1. Push the project to GitHub.
2. Go to [vercel.com](https://vercel.com), **Add New → Project**, import the repo.
   Vercel detects Next.js — no settings to change.
3. In **Settings → Environment Variables**, add the same four/six variables from
   `.env.local`. `.env.local` itself is not uploaded, so this step is required or
   the live form will break exactly like it does locally.
4. Deploy. Then in **Settings → Domains**, add `physiquelab.in` and point the
   domain's DNS at Vercel.

Every later push to the main branch redeploys on its own.

---

## 8. Where to change things

| You want to change | Edit |
| --- | --- |
| Any text, price, phone number, service | `lib/content.js` — this is the only content file |
| Page structure | `app/<page>/page.js` |
| Nav, footer, form, WhatsApp button | `components/` |
| Colours, fonts, global styles | `app/globals.css` |
| Photos | `components/photo.js` slots — replace with real `next/image` |

---

## 9. When something goes wrong

**Port 3000 already in use** — an old server is still running. Kill it:

```powershell
Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force
```

Or just run on another port: `npx next dev -p 3001`.

**`'next' is not recognized` / module not found** — packages are missing:

```powershell
npm install
```

**Changed `.env.local` and nothing happened** — restart the server. Env vars load
once at startup.

**Page looks broken after a big edit** — clear the build cache:

```powershell
Remove-Item -Recurse -Force .next
npm run dev
```

**Form says "That did not send"** — expected until section 4 is done. If it is done,
look at the terminal running `npm run dev`; the API logs the real reason there.

---

## Quick reference

```powershell
npm install      # install packages (once)
npm run dev      # start the site at http://localhost:3000
npm run build    # production build — run before deploying
npm run start    # serve the production build
npm run lint     # check code style
```
