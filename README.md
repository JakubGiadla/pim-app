# PIM App: Personal Information Management
[![Docker](https://github.com/JakubGiadla/pim-app/actions/workflows/docker.yml/badge.svg?branch=main)](https://github.com/JakubGiadla/pim-app/actions/workflows/docker.yml)

A personal workspace web app inspired by Notion, built as an **engineering thesis project**. You can create **dashboards** with draggable widgets and **databases** with typed columns. Each database can be viewed as a table, a list or a kanban board. The app also connects to **Spotify** so you can play music directly in the browser.

> Built with Next.js 16 (App Router, Server Actions, Cache Components), React 19, TypeScript, Prisma and PostgreSQL.

---

## ✨ Features

### Pages & navigation
- Two page types: **Dashboard** and **Database**
- Sidebar with all pages and a **⋯ menu** on every page: rename in place, move to trash
- **Library**: all pages sorted by last edit
- **Trash**: restore pages, or delete them permanently (with confirmation)

### Databases
- Columns (properties) of 5 types: **Text, Number, Date, Status, Checkbox**
- Inline cell editing, where every column type has its own input (date picker, status select, checkbox toggle)
- **Server-side validation per column type**, so a number column only accepts numbers
- Optimistic UI, so edits appear instantly
- Add, rename and delete columns (the title column cannot be deleted)
- Add and delete rows (deleting asks for confirmation)
- Three views:
  - **Table**: editable grid
  - **List**: compact read-only overview
  - **Board**: kanban by status with **drag & drop** (keyboard accessible)

### Dashboard widgets
- Drag-and-resize grid layout, saved per dashboard
- **Database widget**: a live preview of any of your databases (titles + status)
- **Weather widget**: current weather for any city ([Open-Meteo](https://open-meteo.com/), no API key needed), cached for an hour. Weather data by Open-Meteo, licensed under [CC BY 4.0](https://open-meteo.com/en/licence)
- **Spotify widget**: a full player in the browser (Web Playback SDK) with cover art, play/pause/skip and **"Play here"** to transfer playback from another device

### Accounts
- Email and password registration and login
- Database-backed sessions that can be revoked instantly

---

## 🔒 Security highlights

- **Passwords** hashed with bcrypt (per-user salt, cost 10)
- **Sessions**: random 32-byte token in an `httpOnly`, `sameSite=lax` cookie. Only its **SHA-256 hash** is stored in the database
- **Validation everywhere**: every Server Action validates its input with **Zod** on the server, because client-side checks are only for UX
- **Ownership checks** in the service layer for every read and write (`widget/row/column → page → user`). A missing resource and someone else's resource both return the same "not found"
- **Spotify OAuth 2.0** (Authorization Code Flow) with a one-time `state` cookie against CSRF. The code-for-token exchange happens server to server
- **Spotify tokens encrypted at rest** with **AES-256-GCM** (random IV, authentication tag), and the key is kept outside the database
- **The refresh token and client secret never leave the server.** The browser only receives a short-lived access token, because the Web Playback SDK requires one
- **Supabase hardening** in the initial migration: Row Level Security on all tables, and privileges revoked from `anon` and `authenticated`
- Responses from external APIs (Spotify, Open-Meteo) are validated with Zod too

---

## 🏗️ Architecture

Every feature in `app/features/<feature>/` follows the same layers:

```
schema      →  Zod: what the input must look like
actions     →  Server Actions: the only "doors" from the browser (validate → call service)
service     →  business logic, authentication (requireUser) and ownership checks
repository  →  the only place that talks to the database (Prisma)
```

Other conventions:
- **The server fetches data, the client handles interaction.** Pages are Server Components, and only the interactive parts (cells, cards, widgets) are Client Components.
- **Route Handlers** are used only for calls from outside the app (the Spotify OAuth callback).
- **Two-level route protection:** `proxy.ts` does an optimistic cookie check, and the real check happens next to the data (Data Access Layer).

---

## 🧰 Tech stack

| Area | Technology |
|---|---|
| Framework | **Next.js 16** (App Router, Server Actions, Cache Components, Turbopack) |
| UI | **React 19**, **Tailwind CSS 4**, **shadcn/ui** (Base UI), lucide-react, sonner |
| Language | **TypeScript** |
| Database | **PostgreSQL** (Supabase) + **Prisma 6** |
| Validation | **Zod 4** |
| Dashboard grid | react-grid-layout v2 |
| Drag & drop | dnd-kit (`@dnd-kit/react`) |
| Integrations | Spotify Web API + Web Playback SDK, Open-Meteo |
| Auth | bcryptjs, custom DB sessions |

---

## 🚀 Getting started

### Requirements
- **Node.js** 20+
- **pnpm** (the version is pinned in `package.json` → `packageManager`)
- A **PostgreSQL** database (the project was built on Supabase)
- *(optional, for the Spotify widget)* a **Spotify Premium** account and an app in the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)

### 1. Install

```bash
git clone https://github.com/JakubGiadla/pim-app.git
cd pim-app
pnpm install
```

### 2. Environment variables

Set these as system environment variables, or in a local `.env` file (`.env*` is git-ignored):

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `SPOTIFY_CLIENT_ID` | from the Spotify Developer Dashboard |
| `SPOTIFY_CLIENT_SECRET` | from the Spotify Developer Dashboard (never expose it to the client) |
| `SPOTIFY_REDIRECT_URI` | `http://127.0.0.1:3000/api/spotify/callback` |
| `SPOTIFY_TOKEN_KEY` | 32-byte key (base64) used to encrypt Spotify tokens |

Generate the encryption key with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

### 3. Database

```bash
pnpm prisma migrate deploy   # creates tables, RLS and indexes
pnpm prisma generate         # generates the Prisma client into app/generated/prisma
```

### 4. Run

```bash
pnpm dev
```

Open **http://127.0.0.1:3000**. Spotify does not accept `localhost` as a redirect URI, so the dev server runs on `127.0.0.1`.

### Run with Docker

Every push to `main` builds the image with GitHub Actions and publishes it to GitHub Container Registry. With the environment variables and the database from steps 2–3 ready, run:

```bash
docker compose up -d
```

This pulls the latest image and starts the app at **http://127.0.0.1:3000**. Stop it with `docker compose down`.


### Spotify setup
1. Create an app in the Spotify Developer Dashboard and select **Web API** and **Web Playback SDK**.
2. Add the redirect URI `http://127.0.0.1:3000/api/spotify/callback`.
3. Add a Spotify widget to a dashboard → **Connect Spotify** → **Play here**.

---

## 📁 Project structure

```
app/
├─ (auth)/              login & register pages
├─ (app)/               app shell with sidebar: home, library, trash, pages/[id]
├─ api/spotify/         OAuth login + callback (Route Handlers)
├─ features/
│  ├─ auth/             sessions, login, register
│  ├─ pages/            pages, views, rename, trash
│  ├─ properties/       database columns + table / list / board views
│  ├─ rows/             rows, cell values, per-type validation
│  ├─ widgets/          dashboard widgets (layout, database, weather)
│  ├─ dashboard/        dashboard grid & widget UI
│  ├─ navigation/       sidebar
│  ├─ spotify/          OAuth, token encryption & refresh, player
│  └─ weather/          Open-Meteo client
└─ lib/prisma.ts        Prisma client
prisma/                 schema & migrations
components/ui/          shadcn/ui components
proxy.ts                optimistic route protection
```

---

## Known limitations

- **Spotify** works in Spotify's *Development Mode*. The app owner needs **Spotify Premium**, the number of authorized users is limited, and refresh tokens expire after 6 months (the app then asks you to reconnect).
- A calendar view and reordering columns are out of scope.
- Values of a deleted column stay in the row data. They are simply no longer shown.
- Email addresses are case-sensitive.

---

## 📄 License

[Apache License 2.0](LICENSE)

---

*Engineering thesis project by [JakubGiadla](https://github.com/JakubGiadla).*
