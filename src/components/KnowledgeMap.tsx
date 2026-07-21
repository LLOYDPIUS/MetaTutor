import { motion } from 'framer-motion'
import { ErrorSentence } from '@/data/sentences'
import './KnowledgeMap.css'

interface KnowledgeMapProps {
  sentences: ErrorSentence[]
}

export const KnowledgeMap = ({ sentences }: KnowledgeMapProps) => {
  // Group sentences by error type
  const errorGroups = sentences.reduce((acc, sentence) => {
    const key = sentence.errorTypeZh
    if (!acc[key]) {
      acc[key] = { type: sentence.errorTypeZh, count: 0, sentences: [] }
    }
    acc[key].count++
    acc[key].sentences.push(sentence)
    return acc
  }, {} as Record<string, { type: string; count: number; sentences: ErrorSentence[] }>)

  const groups = Object.values(errorGroups).sort((a, b) => b.count - a.count)

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return '#EF4444' // Red card
      case 'medium':
        return '#F59E0B' // Yellow card
      case 'hard':
        return '#3B82F6' // Blue card
      default:
        return '#6B7280'
    }
  }

  return (
    <div className="knowledge-map">
      <h3 className="knowledge-map__title">📊 Knowledge Map</h3>
      <p className="knowledge-map__subtitle">错误类型分布</p>

      <div className="knowledge-map__categories">
        {groups.map((group, index) => (
          <motion.div
            key={group.type}
            className="knowledge-map__category"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="knowledge-map__category-header">
              <span className="knowledge-map__category-name">{group.type}</span>
              <span className="knowledge-map__category-count">×{group.count}</span>
            </div>
            <div className="knowledge-map__category-sentences">
              {group.sentences.map((sentence) => (
                <div
                  key={sentence.id}
                  className="knowledge-map__sentence"
                  style={{ borderLeftColor: getDifficultyColor(sentence.difficulty) }}
                >
                  <span className="knowledge-map__sentence-text">{sentence.wrongSentence}</span>
                  <span className="knowledge-map__sentence-answer">→ {sentence.correctAnswer}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="knowledge-map__legend">
        <div className="knowledge-map__legend-item">
          <span className="knowledge-map__legend-color" style={{ backgroundColor: '#EF4444' }} />
          <span>基础关</span>
        </div>
        <div className="knowledge-map__legend-item">
          <span className="knowledge-map__legend-color" style={{ backgroundColor: '#F59E0B' }} />
          <span>进阶关</span>
        </div>
        <div className="knowledge-map__legend-item">
          <span className="knowledge-map__legend-color" style={{ backgroundColor: '#3B82F6' }} />
          <span>挑战关</span>
        </div>
      </div>
    </div>
  )
}
