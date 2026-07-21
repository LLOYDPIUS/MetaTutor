export interface Feedback {
  correct: string[]
  incorrect: string[]
  encouragement: string[]
  hint: string[]
}

export const feedback: Feedback = {
  correct: [
    'Excellent! You found it! 🎉',
    'Perfect! That\'s exactly right! ✨',
    'You\'re a great teacher! 🌟',
    'Exactly! The AI learned something new today! 📚',
    'Fantastic! Keep it up! 🚀',
    'Brilliant! You\'ve taught well! 💫',
    'Correct! Your student is improving! ⭐',
    'Well done! The error is fixed! 🎯',
  ],
  incorrect: [
    'Are you sure? Think again... 🤔',
    'Hmm, that doesn\'t seem right. Try again! 💭',
    'Not quite! Look at the sentence structure... 📝',
    'Close, but not exactly! Consider the grammar rule... 🔍',
    'Think carefully about this error type... 🧐',
    'The AI is still confused... Can you find the real error? 🎓',
  ],
  encouragement: [
    'Don\'t give up! Every teacher faces challenges! 💪',
    'Teaching is hard! Keep trying! 🌈',
    'The best teachers learn from mistakes too! 📖',
    'This error is tricky - take your time! ⏰',
    'You\'re doing great! Even experienced teachers encounter tough cases! 🎯',
  ],
  hint: [
    'Look for verb form errors - they\'re common! 👀',
    'Check if the subject and verb agree... 📌',
    'Time markers like "yesterday" often signal past tense... ⏪',
    'Some words need -s or -es in certain contexts... 📝',
    'Articles can be tricky in English! Look for "a", "an", or "the"... 🔤',
  ],
}

export const getRandomCorrect = (): string => {
  return feedback.correct[Math.floor(Math.random() * feedback.correct.length)]
}

export const getRandomIncorrect = (): string => {
  return feedback.incorrect[Math.floor(Math.random() * feedback.incorrect.length)]
}

export const getRandomEncouragement = (): string => {
  return feedback.encouragement[Math.floor(Math.random() * feedback.encouragement.length)]
}

export const getRandomHint = (): string => {
  return feedback.hint[Math.floor(Math.random() * feedback.hint.length)]
}

// AI emotional responses after correction
export const aiResponses = {
  correct: [
    'Oh! I see now! Thank you, teacher! 🙏',
    'I understand now! Present Perfect uses "have + past participle"... 🤓',
    'You\'re right! I\'ll remember this! 📝',
    'Thanks! My English is getting better! 🌟',
    'I won\'t make this mistake again! 💪',
    'Wow, I learned something new today! 🎓',
  ],
  incorrect: [
    'Hmm, are you sure about that? 🤔',
    'I don\'t think that\'s right... Let\'s think again 🧐',
    'I\'m still confused... Can you explain more? 📚',
    'That doesn\'t seem correct to me... Try again! 💭',
    'Maybe look at the sentence more carefully? 👀',
  ],
  sessionComplete: [
    'Thank you for teaching me today! I learned so much! 🎉',
    'You\'re the best teacher! I finally understand! 🌟',
    'I can\'t believe I made those mistakes... Thanks for fixing me! 🙏',
    'My English is improving thanks to you! See you next time! 👋',
  ],
}
