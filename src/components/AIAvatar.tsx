import { motion } from 'framer-motion'
import { Companion, Emotion } from '@/data/companions'
import './AIAvatar.css'

interface AIAvatarProps {
  companion: Companion
  emotion: Emotion
  size?: 'small' | 'medium' | 'large'
  isSpeaking?: boolean
}

const sizeMap = {
  small: 40,
  medium: 64,
  large: 96,
}

export const AIAvatar = ({ companion, emotion, size = 'medium', isSpeaking = false }: AIAvatarProps) => {
  const emoji = companion.emotions[emotion] || companion.avatar
  const pixelSize = sizeMap[size]

  return (
    <motion.div
      className={`ai-avatar ai-avatar--${size} ${isSpeaking ? 'ai-avatar--speaking' : ''}`}
      animate={isSpeaking ? { scale: [1, 1.05, 1] } : {}}
      transition={isSpeaking ? { repeat: Infinity, duration: 1.5 } : {}}
      style={{ width: pixelSize, height: pixelSize }}
    >
      <motion.div
        className="ai-avatar__emoji"
        animate={isSpeaking ? { rotate: [-5, 5, -5] } : {}}
        transition={isSpeaking ? { repeat: Infinity, duration: 0.5 } : {}}
      >
        {emoji}
      </motion.div>
      {isSpeaking && (
        <motion.div
          className="ai-avatar__pulse"
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        />
      )}
    </motion.div>
  )
}
