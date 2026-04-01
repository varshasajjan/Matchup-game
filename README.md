# Match Up — Daily Brain Game

A LinkedIn-style daily matching game built with React + TypeScript + Tailwind CSS.

## Tech Stack
- **React 18** + **TypeScript** — UI & game logic
- **Tailwind CSS** — styling
- **Vite** — dev server & build tool
- **Supabase** — leaderboard & streak storage (optional)
- **Vercel** — hosting (recommended)

---

## Project Structure

```
matchup-game/
├── src/
│   ├── components/
│   │   ├── Tile.tsx          # Individual match tile (A or B column)
│   │   ├── BlitzBar.tsx      # 60s countdown progress bar
│   │   ├── TopicTabs.tsx     # Topic selector tabs
│   │   └── ResultCard.tsx    # End screen with shareable card
│   ├── hooks/
│   │   └── useGame.ts        # All game logic (state, timers, scoring)
│   ├── data/
│   │   └── topics.ts         # All 11 topic packs + helper functions
│   ├── lib/
│   │   └── supabase.ts       # Supabase client + leaderboard helpers
│   ├── types/
│   │   └── index.ts          # TypeScript interfaces
│   ├── App.tsx               # Main game UI
│   ├── main.tsx              # React entry point
│   └── index.css             # Tailwind + global styles
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── .env.example
```

---

## Getting Started

### 1. Install dependencies
```bash
cd matchup-game
npm install
```

### 2. Start dev server
```bash
npm run dev
```
Open http://localhost:5173 — the game runs instantly, no backend needed.

### 3. Build for production
```bash
npm run build
```

---

## Setting Up Supabase (for leaderboard)

1. Go to https://supabase.com and create a free account
2. Create a new project
3. Go to **SQL Editor** and run this once:

```sql
create table leaderboard (
  id           uuid primary key default gen_random_uuid(),
  player_name  text not null,
  topic        text not null,
  mode         text not null,
  score        int  not null,
  accuracy     int  not null,
  time_seconds int  not null,
  created_at   timestamptz default now()
);

alter table leaderboard enable row level security;
create policy "public read"   on leaderboard for select using (true);
create policy "public insert" on leaderboard for insert with check (true);
```

4. Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

5. Fill in your Supabase credentials from:
   **Project Settings → API → Project URL & anon key**

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

---

## Deploying to Vercel (free)

1. Push your project to GitHub
2. Go to https://vercel.com → Import your repo
3. Add environment variables (same as `.env.local`) in Vercel's dashboard
4. Click Deploy — done!

Every `git push` auto-deploys.

---

## Adding More Topic Packs

Open `src/data/topics.ts` and add a new entry to the `TOPICS` array:

```ts
{
  name: 'Planets & their moons',
  tab: 'Space',
  emoji: '🪐',
  pairs: [
    { a: 'Earth',   b: 'Moon' },
    { a: 'Mars',    b: 'Phobos' },
    { a: 'Jupiter', b: 'Europa' },
    { a: 'Saturn',  b: 'Titan' },
    { a: 'Neptune', b: 'Triton' },
  ]
}
```

That's it — the topic automatically appears in the tabs and joins the daily rotation.

---

## Game Modes

| Mode    | Description |
|---------|-------------|
| Classic | Relaxed — no timer, just match at your own pace |
| Blitz   | 60 seconds to match as many pairs as possible |
| Daily   | One topic per day, locked and rotates automatically |

---

## Roadmap / What to Add Next
- [ ] Difficulty levels (Easy shows hints, Hard has per-pair time limit)
- [ ] Leaderboard UI component
- [ ] Player name entry before submitting score
- [ ] Particle/confetti animation on perfect match
- [ ] Sound effects (correct, wrong, finish)
- [ ] PWA support (install as app on mobile)
- [ ] Dark mode
