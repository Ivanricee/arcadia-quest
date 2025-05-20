import { useState, useEffect, useRef } from 'react'

interface ReactionClickGameProps {
  timer?: number
  onFinishMiniGame?: (score: number) => void
}

export function ReactionClickGame({
  timer = 30,
  onFinishMiniGame = (score) => console.log('Game finished with score:', score),
}: ReactionClickGameProps) {
  const config = {
    instruction: '¡Neutraliza los ciberataques! Clica los códigos maliciosos (blanco) y evita los inofensivos (rojo).',
    theme: 'web-dev',
    totalRounds: 30,
    attackTypes: ['XSS', 'SQL Injection', 'CSRF', 'DDoS'],
    fakeBugs: ['Log de debug', 'Cambio de estilo'],
    fakeProbability: { easy: 0.1, medium: 0.2, hard: 0.4 },
    scorePerHit: 1,
    scorePerMiss: -1,
    criticalHitChance: 0.2,
    emergencyRounds: [10, 20, 30],
    emergencyButtonCount: 3,
    emergencyScoreMultiplier: 2,
    backgroundEffects: ['glitch', 'code-scroll', 'alert-flicker'],
    activeDuration: {
      easy: [2000, 3000],
      medium: [600, 1500],
      hard: [400, 1000],
      emergency: [2000, 3000],
    },
    difficulty: ['easy', 'medium', 'hard'],
  }

  const [score, setScore] = useState(0)
  const [round, setRound] = useState(1)
  type AttackOrFakeType = 'XSS' | 'SQL Injection' | 'CSRF' | 'DDoS' | 'Log de debug' | 'Cambio de estilo'
  const [buttonPositions, setButtonPositions] = useState<{ x: number; y: number; isFake: boolean; type: AttackOrFakeType }[]>([])
  const [showButtons, setShowButtons] = useState(false)
  const [gameArea, setGameArea] = useState({ width: 0, height: 0 })
  const [feedback, setFeedback] = useState({ show: false, success: false, message: '' })
  const [remainingTime, setRemainingTime] = useState(timer)
  const [gameOver, setGameOver] = useState(false)
  const [currentDifficulty, setCurrentDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy')
  const [isEmergencyAlert, setIsEmergencyAlert] = useState(false)
  const [initialTimer] = useState(timer) // Store initial timer value

  const gameAreaRef = useRef<HTMLDivElement>(null)
  const gameTimerRef = useRef<NodeJS.Timeout | null>(null)
  const buttonTimerRef = useRef<NodeJS.Timeout | null>(null)
  const roundTimerRef = useRef<NodeJS.Timeout | null>(null)
  const alertTimerRef = useRef<NodeJS.Timeout | null>(null)

  const clearAllTimers = () => {
    if (gameTimerRef.current) clearInterval(gameTimerRef.current)
    if (buttonTimerRef.current) clearTimeout(buttonTimerRef.current)
    if (roundTimerRef.current) clearTimeout(roundTimerRef.current)
    if (alertTimerRef.current) clearTimeout(alertTimerRef.current)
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

  // Timer decrement logic
  useEffect(() => {
    if (gameOver) return

    setRemainingTime(timer) // Sync with prop

    gameTimerRef.current = setInterval(() => {
      setRemainingTime((prev) => Math.max(0, prev - 1))
    }, 1000)

    return () => {
      if (gameTimerRef.current) clearInterval(gameTimerRef.current)
    }
  }, [timer, gameOver])

  // Check for game end when timer reaches 0
  useEffect(() => {
    if (remainingTime <= 0 && !gameOver) {
      console.log('LLEGA AQUI EL 0 O NE', { timer })

      clearAllTimers()
      setGameOver(true)
      onFinishMiniGame(score)
    }
  }, [remainingTime, gameOver, score, onFinishMiniGame])

  const showFeedback = (success: boolean, message: string) => {
    setFeedback({ show: true, success, message })
    setTimeout(() => setFeedback({ show: false, success: false, message: '' }), 800)
  }

  const startNextRound = () => {
    if (gameOver || gameArea.width === 0 || gameArea.height === 0) return
    if (round > config.totalRounds) {
      clearAllTimers()
      setGameOver(true)
      onFinishMiniGame(score)
      return
    }

    const isEmergency = config.emergencyRounds.includes(round)
    const buttonSize = currentDifficulty === 'hard' ? 30 : 50
    const maxX = gameArea.width - buttonSize
    const maxY = gameArea.height - buttonSize

    if (isEmergency) {
      setIsEmergencyAlert(true)
      alertTimerRef.current = setTimeout(() => {
        setIsEmergencyAlert(false)
        const buttons = Array.from({ length: config.emergencyButtonCount }, (_, i) => {
          const isFake = i !== 0
          const type: AttackOrFakeType = isFake
            ? (config.fakeBugs[Math.floor(Math.random() * config.fakeBugs.length)] as AttackOrFakeType)
            : (config.attackTypes[Math.floor(Math.random() * config.attackTypes.length)] as AttackOrFakeType)
          return {
            x: Math.floor(Math.random() * maxX),
            y: Math.floor(Math.random() * maxY),
            isFake,
            type: type as AttackOrFakeType,
          }
        })
        setButtonPositions(buttons)
        setShowButtons(true)

        const duration =
          Math.floor(Math.random() * (config.activeDuration.emergency[1] - config.activeDuration.emergency[0])) +
          config.activeDuration.emergency[0]
        buttonTimerRef.current = setTimeout(() => {
          setShowButtons(false)
          setFeedback({ show: false, success: false, message: '' })
          roundTimerRef.current = setTimeout(() => setRound((prev) => prev + 1), 800)
        }, duration)
      }, 2000)
    } else {
      const isFake = Math.random() < config.fakeProbability[currentDifficulty]
      const type = isFake
        ? config.fakeBugs[Math.floor(Math.random() * config.fakeBugs.length)]
        : config.attackTypes[Math.floor(Math.random() * config.attackTypes.length)]
      setButtonPositions([
        {
          x: Math.floor(Math.random() * maxX),
          y: Math.floor(Math.random() * maxY),
          isFake,
          type: type as AttackOrFakeType,
        },
      ])
      setShowButtons(true)

      const durRange = config.activeDuration[currentDifficulty]
      const duration = Math.floor(Math.random() * (durRange[1] - durRange[0])) + durRange[0]
      buttonTimerRef.current = setTimeout(() => {
        setShowButtons(false)
        setFeedback({ show: false, success: false, message: '' })
        roundTimerRef.current = setTimeout(() => setRound((prev) => prev + 1), 800)
      }, duration)
    }
  }

  const handleButtonClick = (isFake: boolean) => {
    if (buttonTimerRef.current) clearTimeout(buttonTimerRef.current)
    setShowButtons(false)

    const isEmergency = config.emergencyRounds.includes(round)
    const scoreChange = isEmergency ? config.scorePerHit * config.emergencyScoreMultiplier : config.scorePerHit
    const criticalHit = !isFake && Math.random() < config.criticalHitChance

    if (!isFake) {
      setScore((prev) => prev + (criticalHit ? scoreChange * 2 : scoreChange))
      showFeedback(true, criticalHit ? '¡Ataque crítico neutralizado!' : '¡Ataque neutralizado!')
    } else {
      setScore((prev) => prev + config.scorePerMiss)
      showFeedback(false, '¡Esto no era un ataque!')
    }

    roundTimerRef.current = setTimeout(() => setRound((prev) => prev + 1), 800)
  }

  const handleGameAreaClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (showButtons) {
      const isButtonClick = (e.target as HTMLElement).closest('.game-button')
      if (!isButtonClick) {
        const isFake = buttonPositions[0]?.isFake
        const isEmergency = config.emergencyRounds.includes(round)
        const scoreChange = isEmergency ? config.scorePerHit * config.emergencyScoreMultiplier : config.scorePerHit

        if (isFake) {
          setScore((prev) => prev + scoreChange)
          showFeedback(true, '¡Falsa alarma evitada!')
        } else {
          setScore((prev) => prev + config.scorePerMiss)
          showFeedback(false, '¡Ataque infiltrado!')
        }
        setShowButtons(false)
        if (buttonTimerRef.current) clearTimeout(buttonTimerRef.current)
        roundTimerRef.current = setTimeout(() => setRound((prev) => prev + 1), 800)
      }
    }
  }

  useEffect(() => {
    if (!gameOver) startNextRound()
    return () => clearAllTimers()
  }, [round, gameArea.width, gameArea.height, gameOver])

  const buttonSize = currentDifficulty === 'hard' ? 30 : 50
  const getSnippet = (type: 'XSS' | 'SQL Injection' | 'CSRF' | 'DDoS' | 'Log de debug' | 'Cambio de estilo', isFake: boolean) => {
    const snippets = {
      XSS: "<script>alert('XSS')</script>",
      'SQL Injection': "SELECT * FROM users WHERE id='1'; --",
      CSRF: '<form action="/malicious">',
      DDoS: "while(true) { fetch('/') }",
      'Log de debug': "console.log('Debug')",
      'Cambio de estilo': 'color: blue;',
    }
    return (
      <>
        <span>{snippets[type]}</span>
        <span className="text-xs">{isFake ? 'Código no malicioso' : 'Neutraliza el ataque'}</span>
      </>
    )
  }

  // Calculate progress bar width
  const progressWidth = initialTimer > 0 ? (remainingTime / initialTimer) * 100 : 0

  return (
    <div id="target" className="mx-auto flex w-full max-w-4xl flex-col items-center rounded-lg bg-black p-4 font-mono text-green-400">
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
          <p>Score: {score}</p>
        </div>
        <div className="rounded-lg border border-green-500 bg-gray-900 p-2">
          <p>Tiempo: {remainingTime}s</p>
        </div>
      </div>

      {/* Progress Bar with Tailwind */}
      <div className="mb-4 w-full">
        <div className="h-2 w-full overflow-hidden rounded-full border border-green-700 bg-green-900/10">
          <div className="h-full bg-green-500 transition-all duration-100 ease-linear" style={{ width: `${progressWidth}%` }} />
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
        ) : isEmergencyAlert ? (
          <div className="bg-opacity-80 absolute inset-0 flex animate-pulse flex-col items-center justify-center bg-red-900">
            <h2 className="text-2xl font-bold">¡Alerta de seguridad!</h2>
            <p className="text-lg">Vale x2</p>
          </div>
        ) : feedback.show ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-xl font-bold">{feedback.message}</p>
          </div>
        ) : null}

        {!gameOver && showButtons && !isEmergencyAlert && (
          <>
            {buttonPositions.map((pos, index) => (
              <button
                key={index}
                className="game-button absolute flex flex-col items-center justify-center rounded-lg border border-white
                bg-blue-500 p-2 text-center text-xs transition-colors hover:bg-blue-600"
                style={{
                  left: `${Math.min(pos.x, gameArea.width - buttonSize)}px`,
                  top: `${Math.min(pos.y, gameArea.height - buttonSize)}px`,
                  width: `${buttonSize}px`,
                  height: `${buttonSize * 1.5}px`,
                  color: pos.isFake ? 'red' : 'white',
                }}
                onClick={() => handleButtonClick(pos.isFake)}
              >
                {getSnippet(pos.type, pos.isFake)}
              </button>
            ))}
          </>
        )}
      </div>
    </div>
  )
}
