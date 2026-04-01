import { type FC } from 'react'

interface TileProps {
  label: string
  state: 'default' | 'selected' | 'correct' | 'wrong'
  onClick?: () => void
  animateIn?: boolean
  delay?: number
}

const stateClasses: Record<TileProps['state'], string> = {
  default:  'border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 cursor-pointer',
  selected: 'border-blue-400 bg-blue-50 text-blue-800 cursor-pointer',
  correct:  'border-emerald-400 bg-emerald-50 text-emerald-800 cursor-default animate-pop',
  wrong:    'border-red-400 bg-red-50 text-red-800 animate-shake',
}

const Tile: FC<TileProps> = ({ label, state, onClick, animateIn, delay = 0 }) => (
  <div
    onClick={state === 'correct' ? undefined : onClick}
    className={`
      relative flex items-center min-h-[48px] px-4 py-3 rounded-xl
      border text-sm font-body font-medium transition-all duration-150
      select-none leading-snug
      ${stateClasses[state]}
      ${animateIn ? 'animate-fade-in' : ''}
    `}
    style={animateIn ? { animationDelay: `${delay}ms` } : {}}
  >
    {state === 'correct' && (
      <span className="absolute right-3 text-emerald-500 text-base">✓</span>
    )}
    {label}
  </div>
)

export default Tile
