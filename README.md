# Lion Motors — Next.js Rebuild

A from-scratch Next.js 16 (App Router) + TypeScript + Tailwind CSS v4
recreation of the Lion Motors demo site, with the same pages/content
structure rebuilt as real, editable source code.

## Pages

- `/` — home (hero, featured vehicles, service, parts, track record, contact)
- `/vehicles` — full catalog with client-side filters (type, price, transmission, fuel)
- `/vehicles/[slug]` — vehicle detail page (specs, gallery, trims/pricing)
- `/privacy` — privacy policy (multilingual)
- `/admin` — admin panel (password-protected)

## Features

- **Multilingual** — EN / RU / UZ with instant switching (saved in localStorage)
- **Admin panel** — manage vehicles without touching code
- **Image upload** — upload photos from device or paste URL
- **Telegram integration** — contact form sends messages to your Telegram
- **WhatsApp button** — floating button for instant chat
- **SEO** — sitemap.xml, robots.txt, per-page metadata
- **Google Analytics** — plug in your GA4 Measurement ID
- **Docker-ready** — production Dockerfile + docker-compose included

## Stack

- Next.js 16 App Router, TypeScript, Tailwind CSS v4
- Self-hosted fonts via `@fontsource` (Oswald / Inter / JetBrains Mono)
- Vehicle data lives in `data/vehicles.json` (editable via admin panel)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Configuration

### 1. Environment variables

Copy `.env.example` to `.env.local` and fill in:

```env
ADMIN_PASSWORD=your-password
ADMIN_SESSION_SECRET=openssl rand -hex 32
TELEGRAM_BOT_TOKEN=from @BotFather
TELEGRAM_CHAT_ID=from @userinfobot
GA_MEASUREMENT_ID=G-XXXXXXXXXX  # optional
```

### 2. Site contact info

Edit `lib/siteConfig.ts` to update phone, email, address, hours,
WhatsApp number, and social media links. This is the **single file**
that controls all contact info across the site.

## Build

```bash
npm run build
npm run start
```

## Admin panel

There's a password-protected admin panel at `/admin` for managing the
vehicle catalog without touching code.

**What it does:**

- `/admin` — dashboard with quick stats
- `/admin/vehicles` — list, edit, delete vehicles
- `/admin/vehicles/new` — add a new vehicle (all fields: specs, gallery,
  trims, pricing, etc.)

Vehicle data lives in `data/vehicles.json`, which the admin panel reads
and writes directly. `lib/vehicles.ts` is the module every page uses to
read from that JSON file, plus the create/update/delete helpers the
admin API routes call.

## Deployment

### Option A: Docker (recommended for VPS)

```bash
# Create .env file with your settings
cp .env.example .env
# Edit .env with your values

# Build and run
docker-compose up -d

# The site will be available at http://localhost:3000
```

The Docker setup:
- Uses multi-stage build for small image size
- Persists `data/` and `public/uploads/` in Docker volumes
- Auto-restarts on crash
- Includes health check

### Option B: VPS (manual)

```bash
# On your VPS:
git clone <your-repo>
cd lion-motors
npm ci
npm run build

# Use PM2 or systemd to keep it running:
npm install -g pm2
pm2 start npm --name lion-motors -- start
pm2 save
pm2 startup
```

### Option C: Development

```bash
npm install
npm run dev
```

**Important — hosting note:** because the admin panel writes to a JSON
file on disk, it needs a filesystem that persists between requests.
This works on a VPS / Docker container / any Node.js server with
persistent storage. It will **not** persist on serverless platforms
with a read-only filesystem (e.g. Vercel). If you deploy there, swap
`data/vehicles.json` for a real database inside `lib/vehicles.ts`.

## Updating contact info for a new client

1. Edit `lib/siteConfig.ts` — phone, email, address, hours, WhatsApp, socials
2. Edit `.env.local` — admin password, Telegram bot token, GA ID
3. Add real vehicles via `/admin/vehicles/new`
4. Replace hero image at `public/uploads/hero-bg.png`
5. Update domain in `app/robots.ts` and `app/sitemap.ts`
