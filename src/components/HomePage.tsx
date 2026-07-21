import { useState } from 'react'
import { motion } from 'framer-motion'
import { Companion } from '@/data/companions'
import { Difficulty } from '@/data/sentences'
import { ChallengeMode } from '@/hooks/useGameStore'
import { AIAvatar } from './AIAvatar'
import './HomePage.css'

interface HomePageProps {
  companion: Companion
  emotion: 'nervous' | 'thinking' | 'neutral' | 'happy' | 'excited' | 'mischievous' | 'sad'
  totalXP: number
  onStartChallenge: (mode: ChallengeMode, difficulty: Difficulty) => void
  onDemoMode: () => void
  onChangeCompanion: () => void
}

const challenges = [
  {
    mode: 'daily' as ChallengeMode,
    icon: '🚑',
    title: '每日急诊',
    subtitle: 'Daily ER',
    duration: '2 分钟',
    count: '3 题',
    description: '课间/通勤快速热身',
    color: '#10B981',
  },
  {
    mode: 'deep' as ChallengeMode,
    icon: '🩺',
    title: '深度问诊',
    subtitle: 'Deep Clinic',
    duration: '8 分钟',
    count: '8-10 题',
    description: '自习室深度练习',
    color: '#3B82F6',
  },
  {
    mode: 'battle' as ChallengeMode,
    icon: '⚔️',
    title: '巅峰对决',
    subtitle: 'Battle Royale',
    duration: '不限时',
    count: '无限连击',
    description: '挑战自我/朋友PK',
    color: '#EF4444',
  },
]

const difficulties: { level: Difficulty; label: string; color: string }[] = [
  { level: 'easy', label: '🔴 基础关', color: '#EF4444' },
  { level: 'medium', label: '🟡 进阶关', color: '#F59E0B' },
  { level: 'hard', label: '🔵 挑战关', color: '#3B82F6' },
]

export const HomePage = ({ companion, emotion, totalXP, onStartChallenge, onDemoMode, onChangeCompanion }: HomePageProps) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('easy')

  const handleStartChallenge = (mode: ChallengeMode) => {
    onStartChallenge(mode, selectedDifficulty)
  }

  return (
    <div className="home-page">
      <header className="home-page__header">
        <button className="home-page__change-companion" onClick={onChangeCompanion}>
          ← Change Student
        </button>
        <button className="home-page__demo-btn" onClick={onDemoMode}>
          🎬 Demo
        </button>
      </header>

      <div className="home-page__welcome">
        <AIAvatar companion={companion} emotion={emotion} size="medium" isSpeaking />
        <div className="home-page__welcome-text">
          <h1>Hi, Teacher!</h1>
          <p>{companion.name} is waiting for you</p>
        </div>
        <div className="home-page__xp">
          <span className="home-page__xp-value">{totalXP}</span>
          <span className="home-page__xp-label">XP</span>
        </div>
      </div>

      <div className="home-page__difficulty">
        <h2 className="home-page__section-title">选择难度等级</h2>
        <div className="difficulty-selector">
          {difficulties.map((d) => (
            <button
              key={d.level}
              className={`difficulty-btn ${selectedDifficulty === d.level ? 'difficulty-btn--active' : ''}`}
              style={{ '--difficulty-color': d.color } as React.CSSProperties}
              onClick={() => setSelectedDifficulty(d.level)}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      <div className="home-page__challenges">
        <h2 className="home-page__section-title">Choose Your Challenge</h2>
        {challenges.map((challenge, index) => (
          <motion.button
            key={challenge.mode}
            className="challenge-card"
            onClick={() => handleStartChallenge(challenge.mode)}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="challenge-card__icon" style={{ backgroundColor: challenge.color }}>
              {challenge.icon}
            </div>
            <div className="challenge-card__content">
              <h3 className="challenge-card__title">
                {challenge.title}
                <span className="challenge-card__subtitle">{challenge.subtitle}</span>
              </h3>
              <p className="challenge-card__description">{challenge.description}</p>
              <div className="challenge-card__meta">
                <span>⏱️ {challenge.duration}</span>
                <span>📝 {challenge.count}</span>
              </div>
            </div>
            <div className="challenge-card__arrow">→</div>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
