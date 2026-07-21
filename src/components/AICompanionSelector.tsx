import { useState } from 'react'
import { motion } from 'framer-motion'
import { companions, Companion } from '@/data/companions'
import { AIAvatar } from './AIAvatar'
import './AICompanionSelector.css'

interface AICompanionSelectorProps {
  onSelect: (companion: Companion) => void
}

export const AICompanionSelector = ({ onSelect }: AICompanionSelectorProps) => {
  const [selectedIndex, setSelectedIndex] = useState(0)

  const handleSelect = () => {
    onSelect(companions[selectedIndex])
  }

  return (
    <div className="companion-selector">
      <header className="companion-selector__header">
        <motion.h1
          className="companion-selector__title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Welcome to MetaTutor
        </motion.h1>
        <motion.p
          className="companion-selector__subtitle"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          You are not a learner. You are the teacher.
        </motion.p>
      </header>

      <div className="companion-selector__carousel">
        <div
          className="companion-selector__track"
          style={{ transform: `translateX(calc(-${selectedIndex * 100}% - ${selectedIndex * 16}px))` }}
        >
          {companions.map((companion, index) => (
            <motion.div
              key={companion.id}
              className={`companion-card ${selectedIndex === index ? 'companion-card--active' : ''}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <AIAvatar companion={companion} emotion="happy" size="large" />
              <h2 className="companion-card__name">{companion.name}</h2>
              <p className="companion-card__role">{companion.description}</p>
              <p className="companion-card__personality">{companion.personality}</p>
              <p className="companion-card__errors">
                <span className="companion-card__errors-label">Common errors:</span>
                {companion.commonErrors.join(', ')}
              </p>
              <p className="companion-card__greeting">"{companion.greeting}"</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="companion-selector__dots">
        {companions.map((_, index) => (
          <button
            key={index}
            className={`companion-selector__dot ${selectedIndex === index ? 'companion-selector__dot--active' : ''}`}
            onClick={() => setSelectedIndex(index)}
          />
        ))}
      </div>

      <motion.button
        className="companion-selector__confirm"
        onClick={handleSelect}
        whileTap={{ scale: 0.95 }}
      >
        Choose {companions[selectedIndex].name} as Your Student
      </motion.button>
    </div>
  )
}
