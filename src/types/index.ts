export type GameMode = 'classic' | 'blitz' | 'daily'

export interface Pair {
  a: string
  b: string
}

export interface Topic {
  name: string
  tab: string
  emoji: string
  pairs: Pair[]
}

export interface MatchAttempt {
  pairIdx: number
  correct: boolean
}

export interface GameResult {
  topicName: string
  mode: GameMode
  matched: number
  attempts: number
  accuracy: number
  timeSeconds: number
  score: number
  matchOrder: MatchAttempt[]
  date: string
}

export interface LeaderboardEntry {
  id?: string
  player_name: string
  topic: string
  mode: GameMode
  score: number
  accuracy: number
  time_seconds: number
  created_at?: string
}
