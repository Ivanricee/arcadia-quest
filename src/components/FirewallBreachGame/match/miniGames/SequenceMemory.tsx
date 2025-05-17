import { useState, useEffect } from 'react'

type Round = {
  round: number
  displayItems: string[]
  displayTime: number
  question: string
  options: string[]
  correctAnswer: string
  difficulty: 'easy' | 'medium' | 'hard'
}

type GameConfig = {
  name: string
  instruction: string
  basePoints: number
  totalRounds: number
  onFinish: string
  timerBehavior: string
  category: string
  points: {
    correct: number
    incorrect: number
  }
  action: {
    button: string
    effect: string
  }
}

type GameData = {
  gameConfig: GameConfig
  rounds: Round[]
}

const gameData: GameData = {
  gameConfig: {
    name: 'sequence_memory',
    instruction:
      "Memoriza las tecnologías de desarrollo web en pantalla y responde correctamente. Presiona 'Siguiente' para ver la pregunta.",
    basePoints: 20,
    totalRounds: 4,
    onFinish: 'onFinishGame(score)',
    timerBehavior: 'game_over_when_zero',
    category: 'webdev',
    points: { correct: 10, incorrect: -5 },
    action: { button: 'Siguiente', effect: 'hide_items_show_question' },
  },
  rounds: [
    {
      round: 1,
      displayItems: ['React', 'Node.js', '8080', 'API-REST', 'CSS3'],
      displayTime: 5000,
      question: '¿Qué tecnología frontend estaba en la lista?',
      options: ['React', 'Vue', 'Angular', 'Flask'],
      correctAnswer: 'React',
      difficulty: 'easy',
    },
    {
      round: 2,
      displayItems: ['GraphQL', 'MongoDB', '443', 'Express', 'HTML5', '3000'],
      displayTime: 4000,
      question: '¿Qué puerto NO estaba en la lista?',
      options: ['8080', '443', '3000', '80'],
      correctAnswer: '8080',
      difficulty: 'medium',
    },
    {
      round: 3,
      displayItems: ['Next.js', 'Docker', '80', 'JSON', 'TypeScript'],
      displayTime: 3000,
      question: '¿Qué tecnología backend estaba presente?',
      options: ['Docker', 'Express', 'Svelte', 'Webpack'],
      correctAnswer: 'Docker',
      difficulty: 'medium',
    },
    {
      round: 4,
      displayItems: ['Webpack', 'Git', 'API-Gateway', '3306', 'SASS', 'Jest'],
      displayTime: 2500,
      question: '¿Qué herramienta de testing estaba en la lista?',
      options: ['Jest', 'Mocha', 'Cypress', 'Vite'],
      correctAnswer: 'Jest',
      difficulty: 'hard',
    },
  ],
}

type Props = {
  timer?: number
  onFinishGame?: (score: number) => void
}

export default function SequenceMemory({
  timer = 30000,
  onFinishGame = (score) => console.log(`Game finished with score: ${score}`),
}: Props) {
  const [currentRound, setCurrentRound] = useState<number>(0)
  const [gameState, setGameState] = useState<'memory' | 'question' | 'finished'>('memory')
  const [score, setScore] = useState<number>(gameData.gameConfig.basePoints)
  const [timeLeft, setTimeLeft] = useState<number>(timer)
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [answered, setAnswered] = useState<boolean>(false)

  const totalRounds = gameData.gameConfig.totalRounds

  useEffect(() => {
    if (gameState === 'finished') return

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 100) {
          clearInterval(interval)
          setGameState((gs) => {
            if (gs !== 'finished') {
              onFinishGame(score)
              return 'finished'
            }
            return gs
          })
          return 0
        }
        return prev - 100
      })
    }, 100)

    return () => clearInterval(interval)
  }, [gameState, score, onFinishGame])

  const handleOptionSelect = (option: string) => {
    if (answered) return

    const currentRoundData = gameData.rounds[currentRound]
    const isCorrect = option === currentRoundData.correctAnswer

    setSelectedOption(option)
    setAnswered(true)

    setScore((prev) => (isCorrect ? prev + gameData.gameConfig.points.correct : prev + gameData.gameConfig.points.incorrect))

    setTimeout(() => {
      if (currentRound < totalRounds - 1) {
        setCurrentRound((prev) => prev + 1)
        setGameState('memory')
        setSelectedOption(null)
        setAnswered(false)
      } else {
        setGameState('finished')
        onFinishGame(score + (isCorrect ? gameData.gameConfig.points.correct : gameData.gameConfig.points.incorrect))
      }
    }, 1000)
  }

  const handleNext = () => {
    setGameState('question')
  }

  const timerPercentage = (timeLeft / timer) * 100

  if (gameState === 'finished') {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center space-y-6 bg-black p-6 font-mono text-green-400">
        <h1 className="text-3xl font-bold text-green-500">[ JUEGO TERMINADO ]</h1>
        <div className="text-xl">
          Puntuación final: <span className="text-green-300">{score}</span>
        </div>
        <div className="w-full max-w-md rounded-lg border border-green-500 bg-black/80 p-4 text-center backdrop-blur">
          Gracias por jugar
          <br />
          <span className="text-green-400">Sequence Memory - Web Dev Edition</span>
        </div>
      </div>
    )
  }

  const currentRoundData = gameData.rounds[currentRound]

  return (
    <div className="flex h-full w-full flex-col items-center justify-start space-y-4 bg-black p-6 font-mono text-green-400">
      <div className="flex w-full max-w-2xl justify-between text-sm md:text-base">
        <div>
          ⏳ Ronda {currentRound + 1} / {totalRounds}
        </div>
        <div>💾 Score: {score}</div>
      </div>

      <div className="h-2 w-full max-w-2xl overflow-hidden rounded-full border border-green-700 bg-green-900/10">
        <div className="h-full bg-green-500 transition-all duration-100 ease-linear" style={{ width: `${timerPercentage}%` }}></div>
      </div>

      <div className="mb-4 text-center text-sm text-green-300/80 italic md:text-base">{gameData.gameConfig.instruction}</div>

      <div
        className="flex w-full max-w-2xl flex-col items-center space-y-6 rounded-lg border border-green-500
       bg-black/70 p-6 shadow-lg shadow-green-900/40"
      >
        {gameState === 'memory' && (
          <>
            <div className="text-center text-lg font-bold tracking-wider text-green-300 uppercase">Memoriza:</div>
            <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-3">
              {currentRoundData.displayItems.map((item, i) => (
                <div key={i} className="rounded border border-green-600 bg-black p-3 text-center shadow-inner shadow-green-800">
                  {item}
                </div>
              ))}
            </div>
            <button
              onClick={handleNext}
              className="rounded border border-black bg-green-600 px-6 py-2 font-bold tracking-wider
              text-black transition-colors duration-200 hover:bg-green-700"
            >
              {gameData.gameConfig.action.button}
            </button>
          </>
        )}

        {gameState === 'question' && (
          <>
            <div className="mb-4 text-center text-lg font-bold text-green-300">{currentRoundData.question}</div>
            <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
              {currentRoundData.options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleOptionSelect(option)}
                  disabled={answered}
                  className={`rounded border p-3 text-center font-mono tracking-wide transition-colors duration-200 ${
                    answered && option === currentRoundData.correctAnswer
                      ? 'border-green-300 bg-green-700 text-white'
                      : answered && option === selectedOption
                        ? 'border-red-300 bg-red-700 text-white'
                        : 'border-green-500 bg-black hover:bg-green-900'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
            {answered && (
              <div className={`mt-4 text-center ${selectedOption === currentRoundData.correctAnswer ? 'text-green-400' : 'text-red-400'}`}>
                {selectedOption === currentRoundData.correctAnswer
                  ? '✔ Correcto (+10)'
                  : `✖ Incorrecto (-5). Respuesta correcta: ${currentRoundData.correctAnswer}`}
              </div>
            )}
          </>
        )}
      </div>

      <div className="mt-2 text-xs tracking-widest text-green-600 uppercase">⚙ Dificultad: {currentRoundData.difficulty}</div>
    </div>
  )
}
