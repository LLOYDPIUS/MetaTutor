export type CompanionId = 'kevin' | 'anna' | 'mrbot'

export type Emotion = 'nervous' | 'thinking' | 'neutral' | 'happy' | 'excited' | 'mischievous' | 'sad'

export interface Companion {
  id: CompanionId
  name: string
  avatar: string
  description: string
  personality: string
  commonErrors: string[]
  greeting: string
  emotions: Record<Emotion, string>
}

export const companions: Companion[] = [
  {
    id: 'kevin',
    name: 'Kevin',
    avatar: '🎓',
    description: '美国高中生',
    personality: '性格急躁，容易冲动',
    commonErrors: ['时态错误', '三单遗漏', '拼写错误'],
    greeting: 'Please teach me well!',
    emotions: {
      nervous: '😰',
      thinking: '🤔',
      neutral: '😐',
      happy: '😊',
      excited: '🤩',
      mischievous: '😈',
      sad: '😢',
    },
  },
  {
    id: 'anna',
    name: 'Anna',
    avatar: '💼',
    description: '德国职场新人',
    personality: '细致认真，爱钻牛角尖',
    commonErrors: ['冠词错误', '介词错误', '词序问题'],
    greeting: 'I want to speak perfect English!',
    emotions: {
      nervous: '😰',
      thinking: '🤔',
      neutral: '😐',
      happy: '😊',
      excited: '🤩',
      mischievous: '😈',
      sad: '😢',
    },
  },
  {
    id: 'mrbot',
    name: 'Mr. Bot',
    avatar: '🤖',
    description: '纯机器AI',
    personality: '没有个性，随机犯错',
    commonErrors: ['随机错误'],
    greeting: 'I am ready to learn.',
    emotions: {
      nervous: '🤖',
      thinking: '🤖',
      neutral: '🤖',
      happy: '🤖',
      excited: '🤖',
      mischievous: '🤖',
      sad: '🤖',
    },
  },
]

export const getCompanion = (id: CompanionId): Companion | undefined => {
  return companions.find((c) => c.id === id)
}
