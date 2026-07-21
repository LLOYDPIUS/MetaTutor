import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Companion, Emotion } from '@/data/companions'
import { ErrorSentence } from '@/data/sentences'
import { getRandomCorrect, getRandomIncorrect, getRandomHint, aiResponses } from '@/data/feedback'
import { useTimer } from '@/hooks/useTimer'
import { AIAvatar } from './AIAvatar'
import { WordButton } from './WordButton'
import { CorrectionPanel } from './CorrectionPanel'
import './ChallengeSession.css'

interface ChallengeSessionProps {
  companion: Companion
  emotion: Emotion
  setEmotion: (emotion: Emotion) => void
  currentSentence: ErrorSentence
  currentIndex: number
  totalCount: number
  onCorrect: () => void
  onIncorrect: () => void
  onNext: () => void
  onSkip: () => void
  onGoHome: () => void
}

export const ChallengeSession = ({
  companion,
  emotion,
  setEmotion,
  currentSentence,
  currentIndex,
  totalCount,
  onCorrect,
  onIncorrect,
  onNext,
  onSkip,
  onGoHome,
}: ChallengeSessionProps) => {
  const [selectedWordIndex, setSelectedWordIndex] = useState<number | null>(null)
  const [isPanelOpen, setIsPanelOpen] = useState(false)
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null)
  const [isCorrectAnswer, setIsCorrectAnswer] = useState<boolean | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const { formattedTime } = useTimer()

  const handleWordClick = (index: number) => {
    if (isProcessing) return
    setSelectedWordIndex(index)
    setIsPanelOpen(true)
  }

  const handleDelete = () => {
    setIsPanelOpen(false)
    setIsProcessing(true)

    // 如果正确答案是空字符串，说明应该删除这个词
    if (currentSentence.correctAnswer === '') {
      handleCorrectAnswer()
    } else {
      handleWrongAnswer()
    }
  }

  const handleReplace = (newWord: string) => {
    setIsPanelOpen(false)
    setIsProcessing(true)

    // 如果正确答案是空字符串，说明应该删除这个词
    if (currentSentence.correctAnswer === '') {
      handleWrongAnswer()
      return
    }

    const isCorrect = newWord.toLowerCase() === currentSentence.correctAnswer.toLowerCase()

    if (isCorrect) {
      handleCorrectAnswer()
    } else {
      handleWrongAnswer()
    }
  }

  const handleSwap = () => {
    setIsPanelOpen(false)
    // Swap is rarely correct, treat as wrong
    handleWrongAnswer()
  }

  const handleCorrectAnswer = () => {
    setIsCorrectAnswer(true)
    setEmotion('excited')
    setFeedbackMessage(aiResponses.correct[Math.floor(Math.random() * aiResponses.correct.length)])
    onCorrect()

    setTimeout(() => {
      setFeedbackMessage(getRandomCorrect())
    }, 500)

    setTimeout(() => {
      setIsProcessing(false)
      setIsCorrectAnswer(null)
      setFeedbackMessage(null)
      setSelectedWordIndex(null)
      onNext()
    }, 1500)
  }

  const handleWrongAnswer = () => {
    setIsCorrectAnswer(false)
    setEmotion('thinking')
    setFeedbackMessage(getRandomIncorrect())
    onIncorrect()

    setTimeout(() => {
      setFeedbackMessage(getRandomHint())
    }, 800)

    setTimeout(() => {
      setIsProcessing(false)
      setIsCorrectAnswer(null)
      setFeedbackMessage(null)
      setSelectedWordIndex(null)
    }, 2000)
  }

  const handleHint = () => {
    setFeedbackMessage(getRandomHint())
    setTimeout(() => setFeedbackMessage(null), 3000)
  }

  return (
    <div className="challenge-session">
      <header className="challenge-session__header">
        <button className="challenge-session__back" onClick={onGoHome}>
          ← Home
        </button>
        <div className="challenge-session__progress">
          <span>{currentIndex + 1}</span> / <span>{totalCount}</span>
        </div>
        <div className="challenge-session__timer">{formattedTime}</div>
      </header>

      <div className="challenge-session__ai-section">
        <AIAvatar companion={companion} emotion={emotion} size="medium" isSpeaking />
        <div className="challenge-session__speech">
          <p className="challenge-session__ai-name">AI-{companion.name} says:</p>
          <div className="challenge-session__bubble">
            <p className="challenge-session__sentence">{currentSentence.wrongSentence}</p>
          </div>
        </div>
      </div>

      <div className="challenge-session__instruction">
        <p>Tap the word you think is wrong:</p>
      </div>

      <div className="challenge-session__words">
        <AnimatePresence mode="popLayout">
          {currentSentence.words.map((word, index) => (
            <WordButton
              key={`${currentSentence.id}-${index}`}
              word={word}
              index={index}
              isSelected={selectedWordIndex === index}
              isCorrect={isCorrectAnswer === true && index === currentSentence.errorIndex}
              isWrong={isCorrectAnswer === false && selectedWordIndex === index}
              onClick={() => handleWordClick(index)}
              disabled={isProcessing}
            />
          ))}
        </AnimatePresence>
      </div>

      <div className="challenge-session__actions">
        <button className="challenge-session__hint" onClick={handleHint} disabled={isProcessing}>
          💡 Hint
        </button>
        <button className="challenge-session__skip" onClick={onSkip} disabled={isProcessing}>
          🚨 Skip
        </button>
      </div>

      <AnimatePresence>
        {feedbackMessage && (
          <motion.div
            className={`challenge-session__feedback ${isCorrectAnswer === true ? 'challenge-session__feedback--correct' : ''} ${isCorrectAnswer === false ? 'challenge-session__feedback--wrong' : ''}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {feedbackMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <CorrectionPanel
        isOpen={isPanelOpen}
        selectedWord={selectedWordIndex !== null ? currentSentence.words[selectedWordIndex] : ''}
        onDelete={handleDelete}
        onReplace={handleReplace}
        onSwap={handleSwap}
        onCancel={() => setIsPanelOpen(false)}
      />
    </div>
  )
}
