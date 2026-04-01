import { TOPICS, BLITZ_SECONDS, getDailyTopicIdx } from '@/data/topics'
import { useGame } from '@/hooks/useGame'
import Tile from '@/components/Tile'
import BlitzBar from '@/components/BlitzBar'
import TopicTabs from '@/components/TopicTabs'
import ResultCard from '@/components/ResultCard'
import type { GameMode } from '@/types'

const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']

const modeConfig: Record<GameMode, { label: string; active: string }> = {
  classic: { label: 'Classic',      active: 'bg-emerald-600 text-white border-emerald-600' },
  blitz:   { label: '⚡ Blitz 60s', active: 'bg-amber-500 text-white border-amber-500' },
  daily:   { label: '📅 Daily',     active: 'bg-blue-600 text-white border-blue-600' },
}

export default function App() {
  const g = useGame()
  const today = DAYS[new Date().getDay()]

  const getTileStateA = (i: number) => {
    if (g.matched.has(i)) return 'correct'
    if (g.selectedA === i) return 'selected'
    return 'default'
  }

  const getTileStateB = (si: number) => {
    if (g.matched.has(g.shuffledB[si]?.correctIdx)) return 'correct'
    if (g.wrongIdx === si) return 'wrong'
    return 'default'
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center py-8 px-4">
      <div className="w-full max-w-lg">

        {/* Header */}
        <div className="flex items-center justify-between mb-1">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-gray-900">
            Match Up
          </h1>
          <span className="text-xs font-mono uppercase tracking-widest text-gray-400 bg-white border border-gray-200 px-3 py-1 rounded-full">
            {today}
          </span>
        </div>

        {/* Streak + score */}
        <div className="flex items-center gap-4 mb-5 text-sm text-gray-500">
          <span>🔥 Streak: <b className="text-gray-800">{g.streak}</b></span>
          <span>Score: <b className="text-gray-800">{g.score}</b></span>
          {g.mode === 'classic' && g.phase === 'playing' && (
            <span className="ml-auto font-mono text-gray-400">{g.elapsed}s</span>
          )}
        </div>

        {/* Mode selector */}
        <div className="flex gap-2 mb-5">
          {(Object.keys(modeConfig) as GameMode[]).map(m => (
            <button
              key={m}
              onClick={() => g.setMode(m)}
              className={`flex-1 py-2 rounded-xl border text-sm font-display font-semibold transition-all duration-150
                ${g.mode === m ? modeConfig[m].active : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'}`}
            >
              {modeConfig[m].label}
            </button>
          ))}
        </div>

        {/* Topic tabs (hidden in daily mode) */}
        {g.mode !== 'daily' && (
          <TopicTabs activeIdx={g.topicIdx} onSelect={g.loadTopic} />
        )}

        {/* Topic label */}
        <div className="mb-4 flex items-center gap-2">
          <span className="text-xl">{g.topic.emoji}</span>
          <span className="font-display font-semibold text-gray-800">{g.topic.name}</span>
          {g.mode === 'daily' && (
            <span className="ml-1 text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">Today</span>
          )}
        </div>

        {/* Game area */}
        {g.phase === 'playing' && (
          <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
            {/* Blitz bar */}
            {g.mode === 'blitz' && <BlitzBar secondsLeft={g.blitzLeft} />}

            {/* Columns */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-widest text-gray-400 mb-2">Column A</div>
                <div className="flex flex-col gap-2">
                  {g.topic.pairs.map((p, i) => (
                    <Tile
                      key={p.a}
                      label={p.a}
                      state={getTileStateA(i)}
                      onClick={() => g.selectA(i)}
                      animateIn
                      delay={i * 60}
                    />
                  ))}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-widest text-gray-400 mb-2">Column B</div>
                <div className="flex flex-col gap-2">
                  {g.shuffledB.map((item, si) => (
                    <Tile
                      key={item.label}
                      label={item.label}
                      state={getTileStateB(si)}
                      onClick={() => g.selectB(si)}
                      animateIn
                      delay={si * 60 + 30}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Message */}
            <div className={`text-sm font-medium min-h-[20px] ${
              g.message.kind === 'good' ? 'text-emerald-600' :
              g.message.kind === 'bad'  ? 'text-red-500' :
              g.message.kind === 'warn' ? 'text-amber-600' :
              'text-gray-400'
            }`}>
              {g.message.text}
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-gray-100">
              {[
                { label: 'Matched',   value: `${g.matched.size}/5` },
                { label: 'Attempts',  value: g.attempts },
                { label: 'Accuracy',  value: g.attempts > 0 ? `${Math.round(g.correctCount / g.attempts * 100)}%` : '—' },
              ].map(s => (
                <div key={s.label} className="text-center">
                  <div className="text-[10px] text-gray-400 uppercase tracking-wide">{s.label}</div>
                  <div className="font-display text-lg font-bold text-gray-800">{s.value}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Daily done */}
        {g.phase === 'daily-done' && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center animate-fade-in">
            <div className="text-3xl mb-3">✅</div>
            <h3 className="font-display font-bold text-emerald-800 mb-1">Today's challenge complete!</h3>
            <p className="text-sm text-emerald-700">Come back tomorrow for a new topic.</p>
            <p className="text-xs text-emerald-500 mt-1">
              Tomorrow: {TOPICS[(getDailyTopicIdx() + 1) % TOPICS.length].name}
            </p>
          </div>
        )}

        {/* Result */}
        {g.phase === 'done' && g.result && (
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <ResultCard
              result={g.result}
              streak={g.streak}
              onRestart={g.restart}
              onNext={g.nextTopic}
              isDaily={g.mode === 'daily'}
            />
          </div>
        )}

        {/* Bottom buttons */}
        {g.phase === 'playing' && (
          <div className="flex gap-3 mt-4">
            <button
              onClick={g.restart}
              className="flex-1 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-500 font-display font-medium hover:bg-gray-50 transition-all"
            >
              Restart
            </button>
            {g.mode !== 'daily' && (
              <button
                onClick={g.nextTopic}
                className="flex-1 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-500 font-display font-medium hover:bg-gray-50 transition-all"
              >
                Next topic
              </button>
            )}
          </div>
        )}

        {/* Footer */}
        <p className="text-center text-[11px] text-gray-300 mt-8 font-mono">
          matchup.game · {TOPICS.length} topic packs
        </p>
      </div>
    </div>
  )
}
