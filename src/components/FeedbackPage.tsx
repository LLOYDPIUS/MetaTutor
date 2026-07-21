import { motion } from 'framer-motion'
import { Companion, Emotion } from '@/data/companions'
import { ErrorSentence } from '@/data/sentences'
import { aiResponses } from '@/data/feedback'
import { AIAvatar } from './AIAvatar'
import { KnowledgeMap } from './KnowledgeMap'
import './FeedbackPage.css'

interface FeedbackPageProps {
  companion: Companion
  emotion: Emotion
  sentences: ErrorSentence[]
  correctCount: number
  totalCount: number
  elapsedTime: number
  xpEarned: number
  onPlayAgain: () => void
  onGoHome: () => void
}

export const FeedbackPage = ({
  companion,
  emotion,
  sentences,
  correctCount,
  totalCount,
  elapsedTime,
  xpEarned,
  onPlayAgain,
  onGoHome,
}: FeedbackPageProps) => {
  const accuracy = Math.round((correctCount / totalCount) * 100)
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getGrade = () => {
    if (accuracy >= 90) return { emoji: '🏆', text: 'Perfect!' }
    if (accuracy >= 70) return { emoji: '🌟', text: 'Great Job!' }
    if (accuracy >= 50) return { emoji: '💪', text: 'Good Effort!' }
    return { emoji: '📚', text: 'Keep Learning!' }
  }

  const grade = getGrade()

  return (
    <div className="feedback-page">
      <motion.div
        className="feedback-page__header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span className="feedback-page__grade-emoji">{grade.emoji}</span>
        <h1 className="feedback-page__grade-text">{grade.text}</h1>
      </motion.div>

      <motion.div
        className="feedback-page__summary"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <div className="feedback-page__avatar-section">
          <AIAvatar companion={companion} emotion={emotion} size="large" />
          <p className="feedback-page__ai-response">
            {aiResponses.sessionComplete[Math.floor(Math.random() * aiResponses.sessionComplete.length)]}
          </p>
        </div>

        <div className="feedback-page__stats">
          <div className="feedback-page__stat">
            <span className="feedback-page__stat-value">{accuracy}%</span>
            <span className="feedback-page__stat-label">Accuracy</span>
          </div>
          <div className="feedback-page__stat">
            <span className="feedback-page__stat-value">{correctCount}/{totalCount}</span>
            <span className="feedback-page__stat-label">Correct</span>
          </div>
          <div className="feedback-page__stat">
            <span className="feedback-page__stat-value">{formatTime(elapsedTime)}</span>
            <span className="feedback-page__stat-label">Time</span>
          </div>
          <div className="feedback-page__stat feedback-page__stat--xp">
            <span className="feedback-page__stat-value">+{xpEarned}</span>
            <span className="feedback-page__stat-label">XP Earned</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <KnowledgeMap sentences={sentences} />
      </motion.div>

      <motion.div
        className="feedback-page__actions"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <button className="feedback-page__btn feedback-page__btn--primary" onClick={onPlayAgain}>
          Play Again 🔄
        </button>
        <button className="feedback-page__btn feedback-page__btn--secondary" onClick={onGoHome}>
          Back to Home 🏠
        </button>
      </motion.div>

      <motion.div
        className="feedback-page__share"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <p>Share your progress!</p>
        <button className="feedback-page__share-btn">
          📤 Share to Class
        </button>
      </motion.div>
    </div>
  )
}
