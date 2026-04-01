import { type FC } from 'react'
import { BLITZ_SECONDS } from '@/data/topics'

interface BlitzBarProps {
  secondsLeft: number
}

const BlitzBar: FC<BlitzBarProps> = ({ secondsLeft }) => {
  const pct = (secondsLeft / BLITZ_SECONDS) * 100
  const color =
    secondsLeft > 30 ? '#22c55e' :
    secondsLeft > 15 ? '#f59e0b' :
    '#ef4444'

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs font-mono font-medium text-gray-500 uppercase tracking-widest">Blitz</span>
        <span
          className="text-xl font-display font-bold tabular-nums transition-colors duration-300"
          style={{ color }}
        >
          {secondsLeft}s
        </span>
      </div>
      <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-linear"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
    </div>
  )
}

export default BlitzBar
