I visit Linkedin everyday, not only for building connections and seeking for placement but also for playing those tricky mind games like puzzle, tango, queens, pinpoint and many more. So I thought why don't I try making one, so I came up with this small quirky game to refresh your stressed minds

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
# Game is live at: https://match-up-game.vercel.app/
