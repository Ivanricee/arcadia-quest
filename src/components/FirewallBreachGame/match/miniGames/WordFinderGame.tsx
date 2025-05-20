/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect, useCallback } from 'react'

type Trap = {
  option: string
  type: 'lockout' | 'penalty'
  duration?: number
  points?: number
}

type FeedbackType = 'correct' | 'lockout' | 'penalty' | 'incorrect' | 'default' | 'normal'

const gameConfig = {
  type: 'word_finder',
  theme: 'social_engineering_web',
  instruction: 'Descifra el concepto clave explotando datos técnicos y personales del desarrollador.',
  options: ['GraphQLQu3ry!', 'WebS0cketStream', 'Asynchr0n0usJS!', 'C0reWebVital25', 'R3sponsiveD3design', 'S3rverlessFunc'],
  correctAnswer: 'GraphQLQu3ry!',
  attemptsAllowed: 4,
  shuffleOnRetry: true,
  showFeedback: true,
  feedbackMessages: {
    correct: '¡Concepto clave comprometido!',
    incorrect: 'Dato irrelevante.',
    lockout: 'El contacto te bloqueó, espera.',
    penalty: 'Pista engañosa, perdiste confianza.',
  },
  hints: [
    'Un colega reveló que optimiza consultas a APIs con un solo endpoint.',
    'Un commit filtrado muestra su uso de números y caracteres especiales en nombres.',
    'Un chat hackeado menciona su pasión por APIs de datos estructurados.',
    'Su blog robado menciona un enfoque para datos en tiempo real sin REST.',
    "Un correo interceptado usa '!' para enfatizar su pasión por esquemas tipados.",
  ],
  maxHints: 5,
  hintPenalty: 2,
  fakeLockoutOptions: [
    { option: 'WebS0cketStream', type: 'lockout', duration: 3 },
    { option: 'C0reWebVital25', type: 'penalty', points: 2 },
    { option: 'R3sponsiveD3design', type: 'penalty', points: 1 },
    { option: 'S3rverlessFunc', type: 'lockout', duration: 2 },
  ],
  fakeLockoutChance: 0.5,
  scoring: {
    baseScore: 20,
    firstAttemptBonus: 20,
    incorrectPenalty: 1,
    multiplayerBonus: 10,
  },
  difficulty: 'medium',
  category: 'web_development',
  buttonStyle: 'hacker',
  background: 'cyber_web',
  animations: true,
}
const WordFinderGame = ({
  counter = 30,
  onFinish = () => {},
  winner = [],
}: {
  counter?: number
  onFinish?: (score: number) => void
  winner?: unknown[]
}) => {
  const [baseScore, setBaseScore] = useState(gameConfig.scoring.baseScore)
  const [attemptsLeft, setAttemptsLeft] = useState(gameConfig.attemptsAllowed)
  const [hintsUsed, setHintsUsed] = useState(0)
  const [trapsType2, setTrapsType2] = useState(0)
  const [isLocked, setIsLocked] = useState(false)
  const [currentHintIndex, setCurrentHintIndex] = useState(-1)
  const [showHint, setShowHint] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [feedbackType, setFeedbackType] = useState('')
  const [gameOver, setGameOver] = useState(false)
  const [options, setOptions] = useState([...gameConfig.options])
  const [attempts, setAttempts] = useState(0)
  const [finalScore, setFinalScore] = useState<number | null>(null)

  const shuffleOptions = useCallback(() => {
    if (gameConfig.shuffleOnRetry) {
      setOptions((prevOptions) => [...prevOptions].sort(() => Math.random() - 0.5))
    }
  }, [])

  useEffect(() => {
    shuffleOptions()
  }, [shuffleOptions])

  useEffect(() => {
    if (counter <= 0 && !gameOver) endGame(0)
  }, [counter, gameOver])

  const endGame = useCallback(
    (score: number) => {
      setGameOver(true)
      setFinalScore(score)
      onFinish(score)
    },
    [onFinish]
  )

  const handleOptionClick = useCallback(
    (option: string) => {
      if (isLocked || gameOver) return
      setAttempts((prev) => prev + 1)

      if (option === gameConfig.correctAnswer) {
        let score = baseScore
        if (attempts === 0) score += gameConfig.scoring.firstAttemptBonus
        score -= gameConfig.hintPenalty * (hintsUsed + trapsType2)
        if (winner.length === 0) score += gameConfig.scoring.multiplayerBonus
        score = Math.max(0, score)

        setFeedback(gameConfig.feedbackMessages.correct)
        setFeedbackType('correct')
        endGame(score)
        return
      }
      const trap = gameConfig.fakeLockoutOptions.find((t) => t.option === option) as Trap | undefined

      if (trap?.type === 'lockout') {
        setIsLocked(true)
        setFeedback(gameConfig.feedbackMessages.lockout)
        setFeedbackType('lockout')
        setBaseScore((s) => s - gameConfig.scoring.incorrectPenalty)

        if (typeof trap.duration === 'number') {
          setTimeout(() => {
            setIsLocked(false)
            if (feedbackType === 'lockout') setFeedbackType('normal')
          }, trap.duration * 1000)

          setTimeout(() => setFeedback(''), (trap.duration + 2) * 1000)
        }
      } else if (trap?.type === 'penalty') {
        setFeedback(gameConfig.feedbackMessages.penalty)
        setFeedbackType('penalty')
        setBaseScore((s) => s - gameConfig.scoring.incorrectPenalty)
        setTrapsType2((t) => t + 1)
        setTimeout(() => setFeedback(''), 3000)
      } else {
        setFeedback(gameConfig.feedbackMessages.incorrect)
        setFeedbackType('incorrect')
        setBaseScore((s) => s - gameConfig.scoring.incorrectPenalty)
        setTimeout(() => setFeedback(''), 3000)
      }

      setAttemptsLeft((left) => {
        const newLeft = left - 1
        if (newLeft <= 0 || baseScore <= gameConfig.scoring.incorrectPenalty) endGame(0)
        return newLeft
      })

      shuffleOptions()
    },
    [isLocked, gameOver, baseScore, attempts, hintsUsed, trapsType2, feedbackType, winner.length, endGame, shuffleOptions]
  )

  const handleHintClick = useCallback(() => {
    if (currentHintIndex < gameConfig.maxHints - 1) {
      setCurrentHintIndex((i) => i + 1)
      setHintsUsed((h) => h + 1)
      setShowHint(true)
      //setTimeout(() => setShowHint(false), 2000)
    }
  }, [currentHintIndex])

  const getButtonStyle = (clue = false) =>
    gameConfig.buttonStyle === 'hacker'
      ? `${clue ? 'w-full' : ''} bg-black border-2 border-green-400 text-green-400 hover:bg-green-900`
      : `${clue ? 'w-full' : ''} bg-blue-600 text-white hover:bg-blue-700`

  const feedbackStyles: Record<FeedbackType, string> = {
    correct: 'text-green-400 font-bold',
    lockout: 'text-red-500 font-bold',
    penalty: 'text-yellow-500 font-bold',
    incorrect: 'text-white',
    default: 'text-white',
    normal: 'text-white',
  }

  const getFeedbackStyle = () => feedbackStyles[feedbackType as FeedbackType] || feedbackStyles.default

  const getCurrentHint = () => gameConfig.hints[currentHintIndex] || ''

  return (
    <div
      className={`min-h-screen p-4 ${gameConfig.background === 'cyber_web' ? 'bg-black' : 'bg-gray-900'}
        flex flex-col font-mono text-green-400`}
    >
      <div className="mb-6 text-center">
        <h1 className="mb-2 text-3xl font-bold">Word Finder</h1>
        <p className="mb-4">{gameConfig.instruction}</p>
      </div>

      <div className="mb-4 flex justify-between text-xl">
        <div>
          Tiempo: <span className={counter < 10 ? 'text-red-500' : 'text-green-400'}>{counter}</span>
        </div>
        <div>
          Intentos:{' '}
          <span className={attemptsLeft < 2 ? 'text-red-500' : 'text-green-400'}>
            {attemptsLeft}/{gameConfig.attemptsAllowed}
          </span>
        </div>
        <div>
          Puntos: <span className={baseScore < 10 ? 'text-red-500' : 'text-green-400'}>{baseScore}</span>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-3">
        {options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleOptionClick(opt)}
            disabled={isLocked || gameOver}
            className={`${getButtonStyle()} rounded p-4 text-lg font-bold transition-all duration-300
              ${isLocked ? 'cursor-not-allowed opacity-50' : ''}`}
          >
            {opt}
          </button>
        ))}
      </div>

      <div className="mb-6">
        <button
          onClick={handleHintClick}
          disabled={currentHintIndex >= gameConfig.maxHints - 1 || gameOver}
          className={`${getButtonStyle(true)} rounded p-2 transition-colors
            ${currentHintIndex >= gameConfig.maxHints - 1 ? 'cursor-not-allowed opacity-50' : ''}`}
        >
          Ver pista ({Math.min(currentHintIndex + 1, gameConfig.maxHints)}/{gameConfig.maxHints})
        </button>

        {showHint && (
          <div className="mt-2 rounded border border-green-400 bg-black p-4">
            <div className="flex items-start">
              <span className="mr-2">{'>'}</span>
              <p>{getCurrentHint()}</p>
            </div>
          </div>
        )}
      </div>

      {feedback && (
        <div
          className={`rounded border border-green-400 bg-black p-4
            ${feedbackType === 'lockout' ? 'animate-pulse' : ''} transition-opacity duration-300`}
        >
          <div className="flex items-start">
            <span className="mr-2">{'>'}</span>
            <p className={getFeedbackStyle()}>{feedback}</p>
          </div>
        </div>
      )}

      {gameOver && finalScore !== null && (
        <div className="bg-opacity-75 fixed inset-0 z-10 flex items-center justify-center bg-black">
          <div className="w-full max-w-md rounded border-2 border-green-400 bg-black p-6">
            <h2 className="mb-4 text-center text-2xl font-bold">{finalScore > 0 ? '¡Hackeo exitoso!' : 'Hackeo fallido'}</h2>
            <p className="mb-4 text-center text-xl">
              Puntuación final: <span className={finalScore > 0 ? 'text-green-400' : 'text-red-500'}>{finalScore}</span>
            </p>
            {finalScore > 0 && winner.length === 0 && (
              <p className="mb-4 text-center text-green-400">¡Bonus por ser el primero: +10 puntos!</p>
            )}
            <div className="text-center">
              <button onClick={() => window.location.reload()} className={`${getButtonStyle()} mx-auto rounded p-2 transition-colors`}>
                Jugar de nuevo
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mt-auto border-t border-green-400 pt-2 text-xs opacity-50">
        <div>[root@hacktool]# _</div>
      </div>
    </div>
  )
}

export default WordFinderGame
