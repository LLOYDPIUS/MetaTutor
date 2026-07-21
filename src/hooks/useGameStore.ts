import { create } from 'zustand'
import { CompanionId, Emotion } from '@/data/companions'
import { ErrorSentence, Difficulty, getSentencesByCount } from '@/data/sentences'

export type ChallengeMode = 'daily' | 'deep' | 'battle'

export interface GameState {
  // App state
  currentPage: 'selector' | 'home' | 'challenge' | 'feedback' | 'demo'

  // Companion selection
  selectedCompanion: CompanionId | null
  companionEmotion: Record<CompanionId, Emotion>

  // Challenge state
  currentMode: ChallengeMode | null
  currentSentenceIndex: number
  sentences: ErrorSentence[]
  selectedWordIndex: number | null
  userAnswers: { correct: boolean; sentenceId: string }[]
  startTime: number | null
  elapsedTime: number
  isTimerRunning: boolean

  // Difficulty tracking
  currentDifficulty: Difficulty
  selectedDifficulty: Difficulty
  consecutiveCorrect: number
  consecutiveIncorrect: number

  // XP system
  totalXP: number
  sessionXP: number

  // Actions
  selectCompanion: (id: CompanionId) => void
  setPage: (page: GameState['currentPage']) => void
  startChallenge: (mode: ChallengeMode, difficulty?: Difficulty) => void
  selectWord: (index: number | null) => void
  submitAnswer: (correct: boolean) => void
  nextSentence: () => void
  updateTimer: () => void
  startTimer: () => void
  stopTimer: () => void
  skipSentence: () => void
  requestHint: () => void
  finishSession: () => void
  resetGame: () => void
  setEmotion: (companionId: CompanionId, emotion: Emotion) => void
  incrementXP: (amount: number) => void
}

const getSentenceCount = (mode: ChallengeMode): number => {
  switch (mode) {
    case 'daily':
      return 3
    case 'deep':
      return 8
    case 'battle':
      return 999 // Unlimited, but we track progress
  }
}

const getDifficulty = (mode: ChallengeMode): Difficulty => {
  switch (mode) {
    case 'daily':
      return 'easy'
    case 'deep':
      return 'medium'
    case 'battle':
      return 'easy'
  }
}

const getInitialEmotion = (): Record<CompanionId, Emotion> => ({
  kevin: 'nervous',
  anna: 'nervous',
  mrbot: 'neutral',
})

export const useGameStore = create<GameState>((set, get) => ({
  // Initial state
  currentPage: 'selector',
  selectedCompanion: null,
  companionEmotion: getInitialEmotion(),
  currentMode: null,
  currentSentenceIndex: 0,
  sentences: [],
  selectedWordIndex: null,
  userAnswers: [],
  startTime: null,
  elapsedTime: 0,
  isTimerRunning: false,
  currentDifficulty: 'easy',
  selectedDifficulty: 'easy',
  consecutiveCorrect: 0,
  consecutiveIncorrect: 0,
  totalXP: 0,
  sessionXP: 0,

  // Actions
  selectCompanion: (id) => {
    set({ selectedCompanion: id, currentPage: 'home' })
  },

  setPage: (page) => {
    set({ currentPage: page })
  },

  startChallenge: (mode, difficulty) => {
    const count = getSentenceCount(mode)
    const selectedDiff = difficulty || getDifficulty(mode)
    const sentences = getSentencesByCount(mode === 'battle' ? 20 : count, selectedDiff)

    set({
      currentMode: mode,
      currentSentenceIndex: 0,
      sentences,
      selectedWordIndex: null,
      userAnswers: [],
      startTime: Date.now(),
      selectedDifficulty: selectedDiff,
      elapsedTime: 0,
      isTimerRunning: true,
      currentDifficulty: selectedDiff,
      consecutiveCorrect: 0,
      consecutiveIncorrect: 0,
      sessionXP: 0,
      currentPage: 'challenge',
    })
  },

  selectWord: (index) => {
    set({ selectedWordIndex: index })
  },

  submitAnswer: (correct) => {
    const state = get()
    const currentSentence = state.sentences[state.currentSentenceIndex]

    if (correct) {
      const xpGain = state.currentDifficulty === 'hard' ? 30 : state.currentDifficulty === 'medium' ? 20 : 10
      const newConsecutiveCorrect = state.consecutiveCorrect + 1
      const newConsecutiveIncorrect = 0

      // Upgrade difficulty after 5 consecutive correct
      let newDifficulty = state.currentDifficulty
      if (newConsecutiveCorrect >= 5 && state.currentDifficulty === 'easy') {
        newDifficulty = 'medium'
      } else if (newConsecutiveCorrect >= 5 && state.currentDifficulty === 'medium') {
        newDifficulty = 'hard'
      }

      set({
        userAnswers: [...state.userAnswers, { correct: true, sentenceId: currentSentence.id }],
        consecutiveCorrect: newConsecutiveCorrect,
        consecutiveIncorrect: newConsecutiveIncorrect,
        currentDifficulty: newDifficulty,
        sessionXP: state.sessionXP + xpGain,
        totalXP: state.totalXP + xpGain,
      })
    } else {
      // Downgrade difficulty after 3 consecutive incorrect
      let newDifficulty = state.currentDifficulty
      if (state.consecutiveIncorrect >= 2 && state.currentDifficulty === 'hard') {
        newDifficulty = 'medium'
      } else if (state.consecutiveIncorrect >= 2 && state.currentDifficulty === 'medium') {
        newDifficulty = 'easy'
      }

      set({
        userAnswers: [...state.userAnswers, { correct: false, sentenceId: currentSentence.id }],
        consecutiveCorrect: 0,
        consecutiveIncorrect: state.consecutiveIncorrect + 1,
        currentDifficulty: newDifficulty,
      })
    }
  },

  nextSentence: () => {
    const state = get()
    const nextIndex = state.currentSentenceIndex + 1

    if (nextIndex >= state.sentences.length) {
      // Session complete
      get().stopTimer()
      set({ currentPage: 'feedback' })
    } else {
      set({
        currentSentenceIndex: nextIndex,
        selectedWordIndex: null,
      })
    }
  },

  updateTimer: () => {
    const state = get()
    if (state.startTime && state.isTimerRunning) {
      set({ elapsedTime: Math.floor((Date.now() - state.startTime) / 1000) })
    }
  },

  startTimer: () => {
    set({ isTimerRunning: true })
  },

  stopTimer: () => {
    set({ isTimerRunning: false })
  },

  skipSentence: () => {
    const state = get()
    const currentSentence = state.sentences[state.currentSentenceIndex]
    set({
      userAnswers: [...state.userAnswers, { correct: false, sentenceId: currentSentence.id }],
      consecutiveCorrect: 0,
      consecutiveIncorrect: state.consecutiveIncorrect + 1,
    })
    get().nextSentence()
  },

  requestHint: () => {
    // Hint is handled in UI, no state change needed
  },

  finishSession: () => {
    get().stopTimer()
    set({ currentPage: 'feedback' })
  },

  resetGame: () => {
    set({
      currentPage: 'selector',
      selectedCompanion: null,
      currentMode: null,
      currentSentenceIndex: 0,
      sentences: [],
      selectedWordIndex: null,
      userAnswers: [],
      startTime: null,
      elapsedTime: 0,
      isTimerRunning: false,
      currentDifficulty: 'easy',
      consecutiveCorrect: 0,
      consecutiveIncorrect: 0,
      sessionXP: 0,
    })
  },

  setEmotion: (companionId, emotion) => {
    set((state) => ({
      companionEmotion: {
        ...state.companionEmotion,
        [companionId]: emotion,
      },
    }))
  },

  incrementXP: (amount) => {
    set((state) => ({
      sessionXP: state.sessionXP + amount,
      totalXP: state.totalXP + amount,
    }))
  },
}))
