import { type FC, useState } from 'react'
import type { GameResult } from '@/types'
import { TOPICS } from '@/data/topics'

interface ResultCardProps {
  result: GameResult
  streak: number
  onRestart: () => void
  onNext: () => void
  isDaily: boolean
}

const modeLabel: Record<string, string> = {
  classic: 'Classic',
  blitz: 'Blitz 60s',
  daily: 'Daily',
}

const ResultCard: FC<ResultCardProps> = ({ result, streak, onRestart, onNext, isDaily }) => {
  const [copied, setCopied] = useState(false)

  const titles =
    result.accuracy === 100 ? 'Perfect match!' :
    result.accuracy >= 80   ? 'So close!' :
    result.accuracy >= 60   ? 'Nice work!' : 'Keep going!'

  const dots = Array.from({ length: 5 }, (_, i) => {
    const attempt = result.matchOrder.find(m => m.pairIdx === i)
    return attempt?.correct ? '🟩' : '🟥'
  })

  const shareText =
    `Match Up [${modeLabel[result.mode]}] — ${result.topicName}\n` +
    dots.join('') + '\n' +
    `Time: ${result.timeSeconds}s | Accuracy: ${result.accuracy}% | Score: ${result.score}\n` +
    `Play at matchup.game`

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(shareText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {}
  }

  const nextTopic = TOPICS[(TOPICS.findIndex(t => t.name === result.topicName) + 1) % TOPICS.length]

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="text-4xl mb-2">{result.accuracy === 100 ? '🎉' : result.accuracy >= 80 ? '⭐' : '💪'}</div>
        <h2 className="font-display text-2xl font-bold text-gray-900">{titles}</h2>
        <p className="text-sm text-gray-500 mt-1">
          {result.topicName} · {modeLabel[result.mode]}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Score',    value: result.score },
          { label: 'Time',     value: `${result.timeSeconds}s` },
          { label: 'Accuracy', value: `${result.accuracy}%` },
          { label: 'Streak',   value: `${streak}d` },
        ].map(s => (
          <div key={s.label} className="bg-gray-50 rounded-xl p-3 text-center">
            <div className="text-[11px] text-gray-400 uppercase tracking-wide mb-1">{s.label}</div>
            <div className="font-display text-xl font-bold text-gray-900">{s.value}</div>
          </div>
        ))}
      </div>

      {/* Share card */}
      <div className="border border-gray-200 rounded-2xl p-5 mb-4 text-center bg-white">
        <div className="font-display font-bold text-gray-900 mb-1">Match Up</div>
        <div className="text-xs text-gray-400 mb-4">{result.topicName}</div>
        <div className="flex justify-center gap-2 mb-4">
          {dots.map((d, i) => (
            <div
              key={i}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-lg"
              style={{ background: d === '🟩' ? '#dcfce7' : '#fee2e2' }}
            >
              {d === '🟩' ? '✓' : '✗'}
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-5 text-xs text-gray-500">
          <span>Time: <b className="text-gray-800">{result.timeSeconds}s</b></span>
          <span>Accuracy: <b className="text-gray-800">{result.accuracy}%</b></span>
          <span>Score: <b className="text-gray-800">{result.score}</b></span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 mb-4">
        <button
          onClick={copy}
          className={`flex-1 py-3 rounded-xl font-display font-semibold text-sm transition-all duration-200
            ${copied
              ? 'bg-emerald-500 text-white'
              : 'bg-gray-900 text-white hover:bg-gray-700 active:scale-95'
            }`}
        >
          {copied ? 'Copied!' : 'Copy result card'}
        </button>
        {!isDaily && (
          <button
            onClick={onNext}
            className="flex-1 py-3 rounded-xl font-display font-semibold text-sm border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 active:scale-95 transition-all"
          >
            Next topic
          </button>
        )}
      </div>

      <button
        onClick={onRestart}
        className="w-full py-2.5 rounded-xl text-sm text-gray-400 hover:text-gray-600 transition-colors"
      >
        Play again
      </button>

      {isDaily && (
        <p className="text-center text-xs text-gray-400 mt-4">
          Come back tomorrow for <span className="font-medium text-gray-600">{nextTopic.name}</span>
        </p>
      )}
    </div>
  )
}

export default ResultCard
