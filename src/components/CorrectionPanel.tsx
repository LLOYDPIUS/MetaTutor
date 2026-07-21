import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './CorrectionPanel.css'

interface CorrectionPanelProps {
  isOpen: boolean
  selectedWord: string
  onDelete: () => void
  onReplace: (newWord: string) => void
  onSwap: () => void
  onCancel: () => void
}

export const CorrectionPanel = ({ isOpen, selectedWord, onDelete, onReplace, onSwap, onCancel }: CorrectionPanelProps) => {
  const [replaceText, setReplaceText] = useState('')

  const handleSubmit = () => {
    if (replaceText.trim()) {
      onReplace(replaceText.trim())
      setReplaceText('')
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="correction-panel"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        >
          <div className="correction-panel__handle" />
          <div className="correction-panel__content">
            <div className="correction-panel__selected">
              <span className="correction-panel__label">Selected:</span>
              <span className="correction-panel__word">{selectedWord}</span>
            </div>

            <div className="correction-panel__actions">
              <button className="correction-panel__action correction-panel__action--delete" onClick={onDelete}>
                <span className="correction-panel__action-icon">❌</span>
                <span>Delete</span>
              </button>

              <button className="correction-panel__action correction-panel__action--swap" onClick={onSwap}>
                <span className="correction-panel__action-icon">↔️</span>
                <span>Swap</span>
              </button>
            </div>

            <div className="correction-panel__replace">
              <label className="correction-panel__label">Replace with:</label>
              <div className="correction-panel__input-group">
                <input
                  type="text"
                  className="correction-panel__input"
                  value={replaceText}
                  onChange={(e) => setReplaceText(e.target.value)}
                  placeholder="Enter correct word..."
                  autoFocus
                />
                <motion.button
                  className="correction-panel__submit"
                  onClick={handleSubmit}
                  whileTap={{ scale: 0.95 }}
                  disabled={!replaceText.trim()}
                >
                  ✅ Submit
                </motion.button>
              </div>
            </div>

            <button className="correction-panel__cancel" onClick={onCancel}>
              Cancel
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
