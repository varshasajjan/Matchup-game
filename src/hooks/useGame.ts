import { useState, useEffect, useRef, useCallback } from 'react'
import { TOPICS, BLITZ_SECONDS, getDailyTopicIdx, getTodayKey, shuffle } from '@/data/topics'
import type { GameMode, MatchAttempt, GameResult } from '@/types'

interface ShuffledItem {
  label: string
  correctIdx: number
}

export function useGame() {
  const [mode, setModeState] = useState<GameMode>('classic')
  const [topicIdx, setTopicIdx] = useState(getDailyTopicIdx())
  const [shuffledB, setShuffledB] = useState<ShuffledItem[]>([])
  const [selectedA, setSelectedA] = useState<number | null>(null)
  const [matched, setMatched] = useState<Set<number>>(new Set())
  const [matchOrder, setMatchOrder] = useState<MatchAttempt[]>([])
  const [attempts, setAttempts] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  const [blitzLeft, setBlitzLeft] = useState(BLITZ_SECONDS)
  const [score, setScore] = useState(0)
  const [phase, setPhase] = useState<'playing' | 'done' | 'daily-done'>('playing')
  const [message, setMessage] = useState<{ text: string; kind: 'neutral' | 'good' | 'bad' | 'warn' }>({ text: 'Pick an item in Column A, then its match in Column B.', kind: 'neutral' })
  const [streak, setStreak] = useState(() => {
    try { return parseInt(localStorage.getItem('mu_streak') ?? '0') } catch { return 0 }
  })
  const [result, setResult] = useState<GameResult | null>(null)
  const [wrongIdx, setWrongIdx] = useState<number | null>(null)

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const blitzRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const topic = TOPICS[topicIdx]

  const clearTimers = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current)
    if (blitzRef.current) clearInterval(blitzRef.current)
  }, [])

  const initGame = useCallback((idx: number, m: GameMode) => {
    clearTimers()
    const t = TOPICS[idx % TOPICS.length]
    const sb = shuffle(t.pairs.map((p, i) => ({ label: p.b, correctIdx: i })))

    setTopicIdx(idx % TOPICS.length)
    setShuffledB(sb)
    setSelectedA(null)
    setMatched(new Set())
    setMatchOrder([])
    setAttempts(0)
    setCorrectCount(0)
    setElapsed(0)
    setBlitzLeft(BLITZ_SECONDS)
    setScore(0)
    setResult(null)
    setWrongIdx(null)
    setMessage({ text: 'Pick an item in Column A, then its match in Column B.', kind: 'neutral' })

    const todayKey = getTodayKey()
    const dailyDone = localStorage.getItem(`mu_daily_${todayKey}`) === '1'
    if (m === 'daily' && dailyDone) { setPhase('daily-done'); return }

    setPhase('playing')

    if (m === 'blitz') {
      let left = BLITZ_SECONDS
      blitzRef.current = setInterval(() => {
        left--
        setBlitzLeft(left)
        if (left <= 10) setMessage({ text: `Hurry! ${left} seconds left!`, kind: 'warn' })
        if (left <= 0) { clearTimers(); setPhase('done') }
      }, 1000)
    } else {
      let secs = 0
      timerRef.current = setInterval(() => { secs++; setElapsed(secs) }, 1000)
    }
  }, [clearTimers])

  // init on mount
  useEffect(() => { initGame(getDailyTopicIdx(), 'classic') }, [initGame])

  const setMode = useCallback((m: GameMode) => {
    setModeState(m)
    const idx = m === 'daily' ? getDailyTopicIdx() : topicIdx
    initGame(idx, m)
  }, [topicIdx, initGame])

  const loadTopic = useCallback((idx: number) => {
    initGame(idx, mode)
  }, [mode, initGame])

  const selectA = useCallback((idx: number) => {
    setSelectedA(idx)
    setMessage({ text: 'Now pick the matching item in Column B.', kind: 'neutral' })
  }, [])

  const selectB = useCallback((si: number) => {
    if (selectedA === null) {
      setMessage({ text: 'Pick an item from Column A first.', kind: 'neutral' })
      return
    }
    const item = shuffledB[si]
    setAttempts(a => a + 1)

    if (item.correctIdx === selectedA) {
      const newMatched = new Set(matched)
      newMatched.add(selectedA)
      const bonus = mode === 'blitz'
        ? Math.max(5, blitzLeft * 2)
        : Math.max(5, 30 - Math.floor(elapsed / 2))
      const newScore = score + bonus
      const newCorrect = correctCount + 1
      const newOrder = [...matchOrder, { pairIdx: selectedA, correct: true }]

      setMatched(newMatched)
      setMatchOrder(newOrder)
      setCorrectCount(newCorrect)
      setScore(newScore)
      setSelectedA(null)
      setMessage({ text: 'Correct!', kind: 'good' })

      if (newMatched.size === TOPICS[topicIdx].pairs.length) {
        clearTimers()
        const att = attempts + 1
        const acc = Math.round((newCorrect / att) * 100)
        const timeUsed = mode === 'blitz' ? BLITZ_SECONDS - blitzLeft : elapsed
        const r: GameResult = {
          topicName: TOPICS[topicIdx].name,
          mode,
          matched: newMatched.size,
          attempts: att,
          accuracy: acc,
          timeSeconds: timeUsed,
          score: newScore,
          matchOrder: newOrder,
          date: getTodayKey(),
        }
        setResult(r)
        if (mode === 'daily') {
          try { localStorage.setItem(`mu_daily_${getTodayKey()}`, '1') } catch {}
          const newStreak = streak + 1
          setStreak(newStreak)
          try { localStorage.setItem('mu_streak', String(newStreak)) } catch {}
        }
        setPhase('done')
      }
    } else {
      setMatchOrder(o => [...o, { pairIdx: selectedA, correct: false }])
      setMessage({ text: 'Not quite — try again!', kind: 'bad' })
      setWrongIdx(si)
      setTimeout(() => setWrongIdx(null), 500)
    }
  }, [selectedA, shuffledB, matched, mode, blitzLeft, elapsed, score, correctCount, matchOrder, topicIdx, attempts, streak, clearTimers])

  const restart = useCallback(() => initGame(topicIdx, mode), [topicIdx, mode, initGame])
  const nextTopic = useCallback(() => initGame((topicIdx + 1) % TOPICS.length, mode), [topicIdx, mode, initGame])

  return {
    // state
    mode, topic, topicIdx, shuffledB, selectedA,
    matched, matchOrder, attempts, correctCount,
    elapsed, blitzLeft, score, phase, message,
    streak, result, wrongIdx,
    // actions
    setMode, loadTopic, selectA, selectB, restart, nextTopic,
  }
}
