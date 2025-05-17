import { useState, useEffect, useRef } from 'react'

interface ReactionClickGameProps {
  counter?: number
  onFinishGame?: (score: number) => void
}

export function ReactionClickGame({
  counter = 30,
  onFinishGame = (score) => console.log('Game finished with score:', score),
}: ReactionClickGameProps) {
  const config = {
    instruction: 'Haz clic en el botón real antes de que desaparezca. ¡Cuidado con las señales falsas!',
    totalRounds: 30,
    activeDuration: {
      easy: [1000, 2000],
      medium: [600, 1500],
      hard: [400, 1000],
    },
    includeFakeSignals: true,
    scorePerHit: 1,
    scorePerMiss: -1,
    difficulty: ['easy', 'medium', 'hard'],
  }

  const [score, setScore] = useState(0)
  const [round, setRound] = useState(1)
  const [buttonPosition, setButtonPosition] = useState({ x: 0, y: 0 })
  const [showButton, setShowButton] = useState(false)
  const [isFakeButton, setIsFakeButton] = useState(false)
  const [gameArea, setGameArea] = useState({ width: 0, height: 0 })
  const [feedback, setFeedback] = useState({ show: false, success: false })
  const [remainingTime, setRemainingTime] = useState(counter)
  const [gameOver, setGameOver] = useState(false)
  const [currentDifficulty, setCurrentDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy')

  const gameAreaRef = useRef<HTMLDivElement>(null)
  const gameTimerRef = useRef<NodeJS.Timeout | null>(null)
  const buttonTimerRef = useRef<NodeJS.Timeout | null>(null)
  const roundTimerRef = useRef<NodeJS.Timeout | null>(null)

  const clearAllTimers = () => {
    if (gameTimerRef.current) clearTimeout(gameTimerRef.current)
    if (buttonTimerRef.current) clearTimeout(buttonTimerRef.current)
    if (roundTimerRef.current) clearTimeout(roundTimerRef.current)
  }

  useEffect(() => {
    if (round <= 10) setCurrentDifficulty('easy')
    else if (round <= 20) setCurrentDifficulty('medium')
    else setCurrentDifficulty('hard')
  }, [round])

  useEffect(() => {
    if (gameAreaRef.current) {
      const updateSize = () => {
        setGameArea({
          width: gameAreaRef.current!.offsetWidth,
          height: gameAreaRef.current!.offsetHeight,
        })
      }
      updateSize()
      window.addEventListener('resize', updateSize)
      return () => window.removeEventListener('resize', updateSize)
    }
  }, [])

  useEffect(() => {
    if (remainingTime > 0 && !gameOver) {
      gameTimerRef.current = setTimeout(() => setRemainingTime((prev) => prev - 1), 1000)
    } else if (remainingTime === 0 && !gameOver) {
      endGame()
    }
    return () => {
      if (gameTimerRef.current) clearTimeout(gameTimerRef.current)
    }
  }, [remainingTime, gameOver])

  const endGame = () => {
    clearAllTimers()
    setGameOver(true)
    onFinishGame(score)
  }

  const showFeedback = (success: boolean) => {
    setFeedback({ show: true, success })
    setTimeout(() => setFeedback({ show: false, success: false }), 300)
  }

  const startNextRound = () => {
    if (gameOver || gameArea.width === 0 || gameArea.height === 0) return
    if (round > config.totalRounds) {
      endGame()
      return
    }

    const buttonSize = currentDifficulty === 'hard' ? 30 : 50
    const maxX = gameArea.width - buttonSize
    const maxY = gameArea.height - buttonSize

    const newPosition = {
      x: Math.floor(Math.random() * maxX),
      y: Math.floor(Math.random() * maxY),
    }
    setButtonPosition(newPosition)

    let isThisFakeButton = false
    if (config.includeFakeSignals && (currentDifficulty === 'medium' || currentDifficulty === 'hard')) {
      const fakeProb = currentDifficulty === 'hard' ? 0.3 : 0.2
      isThisFakeButton = Math.random() < fakeProb
    }
    setIsFakeButton(isThisFakeButton)
    setShowButton(true)

    const durRange = config.activeDuration[currentDifficulty]
    const duration = Math.floor(Math.random() * (durRange[1] - durRange[0])) + durRange[0]

    if (buttonTimerRef.current) clearTimeout(buttonTimerRef.current)
    buttonTimerRef.current = setTimeout(() => {
      setShowButton(false)
      setFeedback({ show: false, success: false })
      roundTimerRef.current = setTimeout(() => setRound((prev) => prev + 1), 800)
    }, duration)
  }

  const handleButtonClick = () => {
    if (buttonTimerRef.current) clearTimeout(buttonTimerRef.current)
    setShowButton(false)

    if (!isFakeButton) {
      setScore((prev) => prev + config.scorePerHit)
      showFeedback(true)
    } else {
      setScore((prev) => prev + config.scorePerMiss)
      showFeedback(false)
    }

    roundTimerRef.current = setTimeout(() => setRound((prev) => prev + 1), 800)
  }

  const handleGameAreaClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (showButton) {
      const isButtonClick = (e.target as HTMLElement).classList.contains('game-button')
      if (!isButtonClick) {
        if (isFakeButton) {
          setScore((prev) => prev + config.scorePerHit)
          showFeedback(true)
        } else {
          setScore((prev) => prev + config.scorePerMiss)
          showFeedback(false)
        }
        setShowButton(false)
        if (buttonTimerRef.current) clearTimeout(buttonTimerRef.current)
        roundTimerRef.current = setTimeout(() => setRound((prev) => prev + 1), 800)
      }
    }
  }

  useEffect(() => {
    if (!gameOver) startNextRound()
    return () => clearAllTimers()
  }, [round, gameArea.width, gameArea.height])

  const buttonSize = currentDifficulty === 'hard' ? 30 : 50

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col items-center rounded-lg bg-black p-4 font-mono text-green-400">
      <div className="mb-4 w-full rounded-lg border border-green-500 bg-gray-900 p-3">
        <p className="text-center">{config.instruction}</p>
      </div>

      <div className="mb-4 flex w-full items-center justify-between text-sm">
        <div className="rounded-lg border border-green-500 bg-gray-900 p-2">
          <p>
            Ronda: {round}/{config.totalRounds}
          </p>
        </div>
        <div className="rounded-lg border border-green-500 bg-gray-900 p-2">
          <p>Puntos: {score}</p>
        </div>
        <div className="rounded-lg border border-green-500 bg-gray-900 p-2">
          <p>Tiempo: {remainingTime}s</p>
        </div>
      </div>

      <div className="mb-4 rounded-lg border border-green-500 bg-gray-900 p-2">
        <p>
          Dificultad:{' '}
          <span
            className={
              currentDifficulty === 'easy' ? 'text-green-400' : currentDifficulty === 'medium' ? 'text-yellow-400' : 'text-red-400'
            }
          >
            {currentDifficulty === 'easy' ? 'Fácil' : currentDifficulty === 'medium' ? 'Media' : 'Difícil'}
          </span>
        </p>
      </div>

      <div
        ref={gameAreaRef}
        onClick={handleGameAreaClick}
        className={`relative h-64 w-full overflow-hidden rounded-lg border border-green-500
           bg-gray-950 transition-colors duration-300 sm:h-96 ${feedback.show ? (feedback.success ? 'bg-green-900' : 'bg-red-900') : ''}`}
      >
        {gameOver ? (
          <div className="bg-opacity-80 absolute inset-0 flex flex-col items-center justify-center bg-black">
            <h2 className="mb-4 text-2xl font-bold">¡Juego terminado!</h2>
            <p className="text-xl">Puntuación final: {score}</p>
          </div>
        ) : null}

        {!gameOver && showButton && (
          <button
            className="game-button absolute flex items-center justify-center rounded-full border border-white
            bg-blue-500 font-bold transition-colors hover:bg-blue-600"
            style={{
              left: `${Math.min(buttonPosition.x, gameArea.width - buttonSize)}px`,
              top: `${Math.min(buttonPosition.y, gameArea.height - buttonSize)}px`,
              width: `${buttonSize}px`,
              height: `${buttonSize}px`,
              color: isFakeButton ? 'red' : 'white',
            }}
            onClick={handleButtonClick}
          >
            !
          </button>
        )}
      </div>

      <div className="mt-4 w-full rounded-lg border border-green-500 bg-gray-900 p-2 text-center">
        Pulsa el botón con texto blanco y evita el de texto rojo
      </div>
    </div>
  )
}
