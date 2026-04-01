import { createClient } from '@supabase/supabase-js'
import type { LeaderboardEntry } from '@/types'

// Replace these with your actual Supabase project URL and anon key
// from https://supabase.com/dashboard → Project Settings → API
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL ?? ''
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY ?? ''

export const supabase = SUPABASE_URL
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null

// ─── Leaderboard helpers ──────────────────────────────────────────────────────

export async function submitScore(entry: LeaderboardEntry): Promise<boolean> {
  if (!supabase) return false
  const { error } = await supabase.from('leaderboard').insert(entry)
  return !error
}

export async function getTopScores(
  topic: string,
  limit = 10
): Promise<LeaderboardEntry[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from('leaderboard')
    .select('*')
    .eq('topic', topic)
    .order('score', { ascending: false })
    .limit(limit)
  if (error) return []
  return data as LeaderboardEntry[]
}

// ─── SQL to run once in Supabase SQL editor ───────────────────────────────────
//
// create table leaderboard (
//   id           uuid primary key default gen_random_uuid(),
//   player_name  text not null,
//   topic        text not null,
//   mode         text not null,
//   score        int  not null,
//   accuracy     int  not null,
//   time_seconds int  not null,
//   created_at   timestamptz default now()
// );
//
// -- Allow anyone to read & insert (no auth needed for now)
// alter table leaderboard enable row level security;
// create policy "public read"   on leaderboard for select using (true);
// create policy "public insert" on leaderboard for insert with check (true);
