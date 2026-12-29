# 🎓 Study Room

A virtual group study platform where students study together live, solve doubts with AI, and stay accountable — without time-wasters.

## ✨ Features

- 🎥 **Live Video/Audio Rooms** — Small group study rooms powered by LiveKit Cloud
- 🤖 **AI Doubt Solver** — Coding, Math, and Theory questions with multi-provider fallback (Groq → OpenRouter → Gemini) for high accuracy and uptime.
- 🚪 **Task Gate** — Students must declare their study goal before entering a room, filtering out time-passers.
- 📚 **Subject-Based Rooms** — Create or join rooms for DSA, UPSC, NEET, Maths, English, etc.
- 🧮 **Math Verification** — In-browser symbolic verification using Pyodide + SymPy.
- 🛡️ **Moderation & Accountability** — Focus score, peer rating, inactivity nudge, and automated strike/timeout system.
- 🔐 **Authentication & Database** — Supabase Auth + PostgreSQL with Row Level Security (RLS).

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js (App Router, TypeScript) |
| Styling | Tailwind CSS |
| Database & Auth | Supabase (PostgreSQL + Auth + RLS) |
| Video / Audio | LiveKit Cloud |
| AI Providers | Groq (Primary), OpenRouter (Fallback), Google Gemini (Fallback) |
| Math Verification | Pyodide + SymPy |

## 📁 Project Structure

```text
study-room/
├── .env.example
├── .env.local                  # Ignored (secret keys)
├── src/
│   ├── app/
│   │   ├── page.tsx            # Landing page
│   │   ├── login/page.tsx      # Login / Signup
│   │   ├── dashboard/page.tsx  # Browse & create rooms
│   │   ├── room/[id]/page.tsx  # Live room + Task Gate + AI chat
│   │   └── api/
│   │       ├── ask/route.ts    # AI Q&A endpoint
│   │       ├── test/route.ts   # Health check endpoint
│   │       └── livekit/route.ts# LiveKit token generation
│   └── lib/
│       ├── supabase.ts         # Supabase client
│       ├── ai.ts               # AI providers & system prompt
│       └── pyodide.ts          # Math verification helper
├── public/
├── package.json
└── README.md
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/study-room.git
cd study-room
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in your keys:

| Variable | Where to get it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → API → Publishable/Anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → API → Secret/Service role key |
| `NEXT_PUBLIC_LIVEKIT_URL` | LiveKit Cloud → Project Settings → WebSocket URL |
| `LIVEKIT_API_KEY` | LiveKit Cloud → Settings → API Keys |
| `LIVEKIT_API_SECRET` | LiveKit Cloud → Settings → API Keys |
| `GROQ_API_KEY` | [console.groq.com/keys](https://console.groq.com/keys) |
| `OPENROUTER_API_KEY` | [openrouter.ai/keys](https://openrouter.ai/keys) |
| `GEMINI_API_KEY` | [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey) |

### 4. Supabase Database Setup

Run this in **Supabase → SQL Editor**:

```sql
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text,
  exam text,
  created_at timestamptz default now()
);

create table if not exists rooms (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  subject text not null,
  host_id uuid references auth.users(id) on delete set null,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table if not exists room_members (
  id uuid primary key default gen_random_uuid(),
  room_id uuid references rooms(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  goal text,
  joined_at timestamptz default now()
);

alter table profiles enable row level security;
alter table rooms enable row level security;
alter table room_members enable row level security;

create policy "Anyone can read profiles" on profiles for select using (true);
create policy "Users can insert own profile" on profiles for insert with check (auth.uid() = id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);

create policy "Anyone can read rooms" on rooms for select using (true);
create policy "Auth users can create rooms" on rooms for insert with check (auth.uid() = host_id);
create policy "Host can update room" on rooms for update using (auth.uid() = host_id);

create policy "Anyone can read room_members" on room_members for select using (true);
create policy "Auth users can join room" on room_members for insert with check (auth.uid() = user_id);
```

### 5. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 🔌 API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/api/ask` | POST | Body: `{ "question": "...", "context": "optional" }` — returns AI answer with model used |
| `/api/test` | GET | Health check showing which AI providers and env vars are configured |
| `/api/livekit` | POST | Generates LiveKit join token for a room |

## 🔒 Security Notes

- Never commit `.env.local` — it is gitignored.
- `SUPABASE_SERVICE_ROLE_KEY` and `LIVEKIT_API_SECRET` must only be used server-side.
- Rotate any key immediately if accidentally exposed.

## 🚢 Deployment

1. Push code to GitHub.
2. Import the repo on [Vercel](https://vercel.com).
3. Add all environment variables under **Project Settings → Environment Variables**.
4. Deploy.

## 📄 License

MIT — free to use, modify, and share.
