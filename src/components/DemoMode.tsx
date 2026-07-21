import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { companions } from '@/data/companions'
import { sentences } from '@/data/sentences'
import { AIAvatar } from './AIAvatar'
import './DemoMode.css'

interface DemoModeProps {
  onExit: () => void
}

type DemoStep = 'intro' | 'selecting' | 'sentence' | 'clicking' | 'correct' | 'complete'

export const DemoMode = ({ onExit }: DemoModeProps) => {
  const [step, setStep] = useState<DemoStep>('intro')
  const [currentWordIndex, setCurrentWordIndex] = useState<number | null>(null)
  const [showPanel, setShowPanel] = useState(false)

  const companion = companions[0] // Kevin
  const demoSentence = sentences[0] // First easy sentence

  useEffect(() => {
    if (step === 'intro') {
      const timer = setTimeout(() => setStep('selecting'), 1500)
      return () => clearTimeout(timer)
    }
    if (step === 'selecting') {
      const timer = setTimeout(() => setStep('sentence'), 2000)
      return () => clearTimeout(timer)
    }
    if (step === 'sentence') {
      const timer = setTimeout(() => setStep('clicking'), 2000)
      return () => clearTimeout(timer)
    }
    if (step === 'clicking') {
      // Auto-click the wrong word after a delay
      const timer = setTimeout(() => {
        setCurrentWordIndex(demoSentence.errorIndex)
        setShowPanel(true)
      }, 1500)
      return () => clearTimeout(timer)
    }
    if (step === 'correct') {
      const timer = setTimeout(() => setStep('complete'), 2500)
      return () => clearTimeout(timer)
    }
  }, [step])

  const handlePanelSubmit = () => {
    setShowPanel(false)
    setStep('correct')
  }

  return (
    <div className="demo-mode">
      <header className="demo-mode__header">
        <button className="demo-mode__exit" onClick={onExit}>
          ✕ Exit Demo
        </button>
        <span className="demo-mode__label">🎬 Demo Mode</span>
      </header>

      <div className="demo-mode__content">
        <AnimatePresence mode="wait">
          {step === 'intro' && (
            <motion.div
              key="intro"
              className="demo-mode__step"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <h2>Watch MetaTutor in Action!</h2>
              <p>See how you can teach AI to fix English errors</p>
            </motion.div>
          )}

          {step === 'selecting' && (
            <motion.div
              key="selecting"
              className="demo-mode__step"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="demo-mode__companion">
                <AIAvatar companion={companion} emotion="happy" size="large" />
                <p>Choose Kevin as your student</p>
              </div>
            </motion.div>
          )}

          {step === 'sentence' && (
            <motion.div
              key="sentence"
              className="demo-mode__step"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AIAvatar companion={companion} emotion="nervous" size="medium" isSpeaking />
              <div className="demo-mode__bubble">
                <p className="demo-mode__ai-name">AI-Kevin says:</p>
                <p className="demo-mode__sentence">{demoSentence.wrongSentence}</p>
              </div>
            </motion.div>
          )}

          {step === 'clicking' && (
            <motion.div
              key="clicking"
              className="demo-mode__step demo-mode__step--words"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <p className="demo-mode__instruction">Tap the wrong word...</p>
              <div className="demo-mode__words">
                {demoSentence.words.map((word, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: currentWordIndex === index ? 1.1 : 1,
                      borderColor: currentWordIndex === index ? 'var(--color-primary)' : 'var(--color-border)',
                      backgroundColor: currentWordIndex === index ? 'var(--color-primary)' : 'var(--color-surface)',
                      color: currentWordIndex === index ? 'white' : 'var(--color-text)',
                    }}
                    transition={{ delay: index * 0.1 }}
                    className="demo-mode__word"
                  >
                    {word}
                  </motion.div>
                ))}
              </div>
              {showPanel && (
                <motion.div
                  className="demo-mode__panel"
                  initial={{ y: 100 }}
                  animate={{ y: 0 }}
                >
                  <p>Replace with: <strong>{demoSentence.correctAnswer}</strong></p>
                  <motion.button
                    onClick={handlePanelSubmit}
                    whileTap={{ scale: 0.95 }}
                    className="demo-mode__submit"
                  >
                    ✅ Submit
                  </motion.button>
                </motion.div>
              )}
            </motion.div>
          )}

          {step === 'correct' && (
            <motion.div
              key="correct"
              className="demo-mode__step demo-mode__step--correct"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="demo-mode__celebration">
                <span className="demo-mode__confetti">🎉</span>
                <span className="demo-mode__confetti">✨</span>
                <span className="demo-mode__confetti">🌟</span>
              </div>
              <AIAvatar companion={companion} emotion="excited" size="large" />
              <p className="demo-mode__feedback">Excellent! You found it!</p>
              <p className="demo-mode__ai-reply">
                "Oh! I see now! Thank you, teacher!"
              </p>
            </motion.div>
          )}

          {step === 'complete' && (
            <motion.div
              key="complete"
              className="demo-mode__step demo-mode__step--complete"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <h2>That's MetaTutor!</h2>
              <p>You are not a learner. You are the teacher.</p>
              <button className="demo-mode__start-btn" onClick={onExit}>
                Try it now →
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="demo-mode__progress">
        {['intro', 'selecting', 'sentence', 'clicking', 'correct', 'complete'].map((s) => (
          <div
            key={s}
            className={`demo-mode__dot ${step === s ? 'demo-mode__dot--active' : ''}`}
          />
        ))}
      </div>
    </div>
  )
}
