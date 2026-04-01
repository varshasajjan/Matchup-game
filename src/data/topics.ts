import type { Topic } from '@/types'

export const TOPICS: Topic[] = [
  {
    name: 'Stocks & strategies', tab: 'Stocks', emoji: '📈',
    pairs: [
      { a: 'Warren Buffett',   b: 'Value investing' },
      { a: 'George Soros',     b: 'Global macro' },
      { a: 'Peter Lynch',      b: 'Growth at fair price' },
      { a: 'Ray Dalio',        b: 'All weather portfolio' },
      { a: 'Jesse Livermore',  b: 'Trend following' },
    ]
  },
  {
    name: 'Assassinations & years', tab: 'History', emoji: '📜',
    pairs: [
      { a: 'Abraham Lincoln',       b: '1865' },
      { a: 'Mahatma Gandhi',        b: '1948' },
      { a: 'John F. Kennedy',       b: '1963' },
      { a: 'Martin Luther King Jr.', b: '1968' },
      { a: 'Rajiv Gandhi',          b: '1991' },
    ]
  },
  {
    name: 'Animals & breeds', tab: 'Breeds', emoji: '🐾',
    pairs: [
      { a: 'Dog',    b: 'Labrador' },
      { a: 'Cat',    b: 'Siamese' },
      { a: 'Horse',  b: 'Arabian' },
      { a: 'Rabbit', b: 'Angora' },
      { a: 'Pigeon', b: 'Fantail' },
    ]
  },
  {
    name: 'Animals & young names', tab: 'Young', emoji: '🐣',
    pairs: [
      { a: 'Kangaroo', b: 'Joey' },
      { a: 'Swan',     b: 'Cygnet' },
      { a: 'Bear',     b: 'Cub' },
      { a: 'Deer',     b: 'Fawn' },
      { a: 'Eagle',    b: 'Eaglet' },
    ]
  },
  {
    name: 'Movies & lead actors', tab: 'Movies', emoji: '🎬',
    pairs: [
      { a: 'The Dark Knight', b: 'Christian Bale' },
      { a: 'Forrest Gump',    b: 'Tom Hanks' },
      { a: 'The Godfather',   b: 'Marlon Brando' },
      { a: 'Titanic',         b: 'Leonardo DiCaprio' },
      { a: 'Gladiator',       b: 'Russell Crowe' },
    ]
  },
  {
    name: 'Recipes & main ingredient', tab: 'Recipes', emoji: '🍳',
    pairs: [
      { a: 'Guacamole',     b: 'Avocado' },
      { a: 'Hummus',        b: 'Chickpeas' },
      { a: 'Carbonara',     b: 'Egg yolk' },
      { a: 'Biryani',       b: 'Basmati rice' },
      { a: 'Butter chicken',b: 'Tomato puree' },
    ]
  },
  {
    name: 'Companies & their CEOs', tab: 'CEOs', emoji: '💼',
    pairs: [
      { a: 'Apple',     b: 'Tim Cook' },
      { a: 'Tesla',     b: 'Elon Musk' },
      { a: 'Meta',      b: 'Mark Zuckerberg' },
      { a: 'Amazon',    b: 'Andy Jassy' },
      { a: 'Microsoft', b: 'Satya Nadella' },
    ]
  },
  {
    name: "Countries & what they're famous for", tab: 'Countries', emoji: '🌍',
    pairs: [
      { a: 'Hawaii',      b: 'Pineapples & volcanoes' },
      { a: 'Switzerland', b: 'Watches & chocolate' },
      { a: 'Japan',       b: 'Sushi & cherry blossoms' },
      { a: 'Brazil',      b: 'Amazon rainforest' },
      { a: 'India',       b: 'Spices & Taj Mahal' },
    ]
  },
  {
    name: 'AI tools & their best task', tab: 'AI', emoji: '🤖',
    pairs: [
      { a: 'Claude',          b: 'Deep reasoning & writing' },
      { a: 'Midjourney',      b: 'AI image generation' },
      { a: 'GitHub Copilot',  b: 'Code autocomplete' },
      { a: 'Runway',          b: 'AI video generation' },
      { a: 'Perplexity',      b: 'Real-time web research' },
    ]
  },
  {
    name: 'Currencies & their countries', tab: 'Currency', emoji: '💰',
    pairs: [
      { a: 'Yen',    b: 'Japan' },
      { a: 'Krona',  b: 'Sweden' },
      { a: 'Real',   b: 'Brazil' },
      { a: 'Rupee',  b: 'India' },
      { a: 'Franc',  b: 'Switzerland' },
    ]
  },
  {
    name: 'Scientists & their discoveries', tab: 'Science', emoji: '🔬',
    pairs: [
      { a: 'Isaac Newton',    b: 'Laws of gravity' },
      { a: 'Marie Curie',     b: 'Radioactivity' },
      { a: 'Albert Einstein', b: 'Theory of relativity' },
      { a: 'Charles Darwin',  b: 'Theory of evolution' },
      { a: 'Nikola Tesla',    b: 'Alternating current' },
    ]
  },
]

export const BLITZ_SECONDS = 60

export function getDailyTopicIdx(): number {
  const epoch = new Date('2026-01-01').getTime()
  const now = new Date().getTime()
  const days = Math.floor((now - epoch) / (1000 * 60 * 60 * 24))
  return days % TOPICS.length
}

export function getTodayKey(): string {
  const n = new Date()
  return `${n.getFullYear()}-${n.getMonth() + 1}-${n.getDate()}`
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
