import { motion } from 'framer-motion'
import './WordButton.css'

interface WordButtonProps {
  word: string
  index: number
  isSelected: boolean
  isCorrect?: boolean
  isWrong?: boolean
  onClick: () => void
  disabled?: boolean
}

export const WordButton = ({ word, index, isSelected, isCorrect, isWrong, onClick, disabled }: WordButtonProps) => {
  const classNames = [
    'word-button',
    isSelected && 'word-button--selected',
    isCorrect && 'word-button--correct',
    isWrong && 'word-button--wrong',
    disabled && 'word-button--disabled',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <motion.button
      className={classNames}
      onClick={onClick}
      disabled={disabled}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileTap={{ scale: 0.95 }}
      whileHover={!disabled ? { scale: 1.05 } : {}}
    >
      {word}
    </motion.button>
  )
}
