import { AnimatePresence, motion } from 'framer-motion'
import { useGameStore } from '@/hooks/useGameStore'
import { getCompanion } from '@/data/companions'
import { Difficulty } from '@/data/sentences'
import { AICompanionSelector } from '@/components/AICompanionSelector'
import { HomePage } from '@/components/HomePage'
import { ChallengeSession } from '@/components/ChallengeSession'
import { FeedbackPage } from '@/components/FeedbackPage'
import { DemoMode } from '@/components/DemoMode'

function App() {
  const {
    currentPage,
    selectedCompanion,
    companionEmotion,
    currentMode,
    currentSentenceIndex,
    sentences,
    userAnswers,
    elapsedTime,
    sessionXP,
    totalXP,
    selectCompanion,
    setPage,
    startChallenge,
    submitAnswer,
    nextSentence,
    skipSentence,
    resetGame,
    setEmotion,
  } = useGameStore()

  const companion = selectedCompanion ? getCompanion(selectedCompanion) : null
  const emotion = selectedCompanion ? companionEmotion[selectedCompanion] : 'nervous'

  const handleSelectCompanion = (comp: typeof companion) => {
    if (comp) {
      selectCompanion(comp.id)
    }
  }

  const handleStartChallenge = (mode: 'daily' | 'deep' | 'battle', difficulty: Difficulty) => {
    startChallenge(mode, difficulty)
  }

  const handleCorrect = () => {
    submitAnswer(true)
    if (companion) {
      const correctCount = userAnswers.filter((a) => a.correct).length + 1
      if (correctCount >= 5) {
        setEmotion(selectedCompanion!, 'excited')
      } else {
        setEmotion(selectedCompanion!, 'happy')
      }
    }
  }

  const handleIncorrect = () => {
    submitAnswer(false)
    if (companion) {
      setEmotion(selectedCompanion!, 'thinking')
    }
  }

  const handleNext = () => {
    nextSentence()
    if (companion) {
      setEmotion(selectedCompanion!, 'neutral')
    }
  }

  const handleSkip = () => {
    skipSentence()
  }

  const handlePlayAgain = () => {
    if (currentMode) {
      startChallenge(currentMode)
    }
  }

  const handleGoHome = () => {
    setPage('home')
  }

  const handleChangeCompanion = () => {
    resetGame()
  }

  return (
    <div className="app">
      <AnimatePresence mode="wait">
        {currentPage === 'selector' && (
          <motion.div
            key="selector"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <AICompanionSelector onSelect={handleSelectCompanion} />
          </motion.div>
        )}

        {currentPage === 'home' && companion && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <HomePage
              companion={companion}
              emotion={emotion}
              totalXP={totalXP}
              onStartChallenge={handleStartChallenge}
              onDemoMode={() => setPage('demo')}
              onChangeCompanion={handleChangeCompanion}
            />
          </motion.div>
        )}

        {currentPage === 'challenge' && companion && sentences.length > 0 && (
          <motion.div
            key="challenge"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ChallengeSession
              companion={companion}
              emotion={emotion}
              setEmotion={(e) => selectedCompanion && setEmotion(selectedCompanion, e)}
              currentSentence={sentences[currentSentenceIndex]}
              currentIndex={currentSentenceIndex}
              totalCount={sentences.length}
              onCorrect={handleCorrect}
              onIncorrect={handleIncorrect}
              onNext={handleNext}
              onSkip={handleSkip}
              onGoHome={handleGoHome}
            />
          </motion.div>
        )}

        {currentPage === 'feedback' && companion && (
          <motion.div
            key="feedback"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <FeedbackPage
              companion={companion}
              emotion={emotion}
              sentences={sentences}
              correctCount={userAnswers.filter((a) => a.correct).length}
              totalCount={userAnswers.length || sentences.length}
              elapsedTime={elapsedTime}
              xpEarned={sessionXP}
              onPlayAgain={handlePlayAgain}
              onGoHome={handleGoHome}
            />
          </motion.div>
        )}

        {currentPage === 'demo' && (
          <motion.div
            key="demo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <DemoMode onExit={() => setPage('home')} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
