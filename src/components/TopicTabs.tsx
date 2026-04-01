import { type FC } from 'react'
import { TOPICS, getDailyTopicIdx } from '@/data/topics'

interface TopicTabsProps {
  activeIdx: number
  onSelect: (idx: number) => void
}

const TopicTabs: FC<TopicTabsProps> = ({ activeIdx, onSelect }) => {
  const dailyIdx = getDailyTopicIdx()

  return (
    <div className="flex gap-2 flex-wrap mb-4">
      {TOPICS.map((t, i) => {
        const isToday = i === dailyIdx
        const isActive = i === activeIdx
        return (
          <button
            key={t.tab}
            onClick={() => onSelect(i)}
            className={`
              text-[11px] px-3 py-1.5 rounded-full border font-body font-medium transition-all duration-150
              ${isActive
                ? 'bg-gray-900 text-white border-gray-900'
                : isToday
                  ? 'bg-amber-50 text-amber-800 border-amber-300'
                  : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400 hover:text-gray-700'
              }
            `}
          >
            {t.emoji} {t.tab}{isToday ? ' ★' : ''}
          </button>
        )
      })}
    </div>
  )
}

export default TopicTabs
