// src/games/WebLogoHack/WebLogoHack.jsx
import { config, GameRound, Logo, LogoOption } from '@/components/FirewallBreachGame/match/miniGames/conf'
import React, { useState, useEffect, useCallback } from 'react'
import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import { TimerBar } from './TimerBar'
import { DropTarget } from './DropTarget'
import { DraggableObject } from './DraggableObject'

type DropState = {
  draggedItems: { [key: string]: LogoOption }
  isCorrectMap: { [key: string]: boolean }
}

type DragnDropGameProps = {
  timer?: number
  onFinishGame?: (score: number) => void
}

export function DragnDropGame({ timer = 120, onFinishGame = () => console.log('finished game ') }: DragnDropGameProps) {
  const [currentRound, setCurrentRound] = useState<number>(0)
  const [score, setScore] = useState<number>(0)
  const [mistakes, setMistakes] = useState<number>(0)
  const [attemptsLeft, setAttemptsLeft] = useState<number>(0)
  const [timeLeft, setTimeLeft] = useState<number>(timer)
  const [roundComplete, setRoundComplete] = useState<boolean>(false)
  const [roundFailed, setRoundFailed] = useState<boolean>(false)
  const [matchedLogos, setMatchedLogos] = useState<{ [key: string]: boolean }>({})
  const [gameOver, setGameOver] = useState<boolean>(false)
  const [message, setMessage] = useState<string>('')
  const [dropState, setDropState] = useState<DropState>({ draggedItems: {}, isCorrectMap: {} })
  const [logosPaused, setLogosPaused] = useState<boolean>(false)
  const [incorrectDrops, setIncorrectDrops] = useState<{ [key: string]: boolean }>({})

  const roundData = useCallback((): GameRound | null => {
    if (currentRound >= config.rounds.length) return null
    return config.rounds[currentRound]
  }, [currentRound])

  const getAllLogos = useCallback((): LogoOption[] => {
    const round = roundData()
    if (!round) return []
    const allLogos: LogoOption[] = []
    round.options.forEach((option) => {
      allLogos.push(option.correctLogo)
      allLogos.push(...option.trapLogos)
    })
    return allLogos
  }, [roundData])

  useEffect(() => {
    if (!config) return
    setCurrentRound(0)
    setScore(0)
    setMistakes(0)
    setTimeLeft(config.gameTimeLimit || timer)
    setGameOver(false)
    setMessage('')
    startRound(0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const startRound = (roundIndex: number) => {
    if (roundIndex >= config.rounds.length) {
      finishGame(true)
      return
    }
    const round = config.rounds[roundIndex]
    setAttemptsLeft(round.maxAttempts)
    setRoundComplete(false)
    setRoundFailed(false)
    setMatchedLogos({})
    setDropState({ draggedItems: {}, isCorrectMap: {} })
    setIncorrectDrops({})
    setMessage('')
    setLogosPaused(false)
  }

  useEffect(() => {
    if (gameOver) return
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          finishGame(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(interval)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameOver])

  useEffect(() => {
    const round = roundData()
    if (!round || roundComplete || roundFailed) return
    const allFilled = round.options.every((option) => {
      const hasLogo = !!dropState.draggedItems[option.name]
      const isCorrect = dropState.isCorrectMap[option.name] === true
      return hasLogo && isCorrect
    })
    if (allFilled) {
      setRoundComplete(true)
      setMessage('¡Ronda completada!')
    }
  }, [dropState, roundData, roundComplete, roundFailed])

  const finishGame = (isWin: boolean) => {
    setGameOver(true)
    setMessage(isWin ? config.messages.win : config.messages.lose)
    if (onFinishGame) onFinishGame(score)
  }

  const handleDrop = (targetName: string, item: Logo, correctLogoId: string) => {
    if (dropState.draggedItems[targetName] || dropState.isCorrectMap[targetName] || logosPaused || roundComplete || roundFailed) {
      return
    }

    const isCorrect = item.id === correctLogoId

    if (isCorrect) {
      setScore((prev) => prev + config.scoring.correctPair)
      setMatchedLogos((prev) => ({
        ...prev,
        [item.id]: true,
      }))
      setDropState((prev) => {
        const newItems = { ...prev.draggedItems, [targetName]: item }
        const newMap = { ...prev.isCorrectMap, [targetName]: true }
        return { draggedItems: newItems, isCorrectMap: newMap }
      })
    } else {
      setMessage('¡Logo incorrecto!')
      setDropState((prev) => {
        const newItems = { ...prev.draggedItems, [targetName]: item }
        return { draggedItems: newItems, isCorrectMap: prev.isCorrectMap }
      })
      setIncorrectDrops((prev) => ({
        ...prev,
        [targetName]: true,
      }))
      setMistakes((prev) => {
        const newMistakes = prev + 1
        if (newMistakes >= config.maxMistakes) {
          finishGame(false)
        }
        return newMistakes
      })
      setScore((prev) => Math.max(0, prev + config.scoring.incorrectPenalty))
      setAttemptsLeft((prev) => {
        const newAttempts = prev - 1
        const round = roundData()
        if (round && round.round >= 3) {
          setRoundFailed(true)
        } else if (newAttempts <= 0) {
          setRoundFailed(true)
        }
        return Math.max(0, newAttempts)
      })

      setLogosPaused(true)
      setTimeout(() => {
        setLogosPaused(false)
        setMessage('')
        setDropState((prev) => {
          const newItems = { ...prev.draggedItems }
          delete newItems[targetName]
          return { draggedItems: newItems, isCorrectMap: prev.isCorrectMap }
        })
        setIncorrectDrops((prev) => {
          const newIncorrect = { ...prev }
          delete newIncorrect[targetName]
          return newIncorrect
        })
      }, 1000)
    }
  }

  // Modificación de la función goToNextRound para garantizar un estado limpio
  const goToNextRound = () => {
    // Limpiar todos los estados relevantes primero
    setLogosPaused(false)
    setIncorrectDrops({})
    setMessage('')

    // Usar setTimeout para asegurar que los cambios de estado se apliquen antes de iniciar la nueva ronda
    setTimeout(() => {
      setCurrentRound((prev) => {
        const next = prev + 1
        startRound(next)
        return next
      })
    }, 100) // Un pequeño retraso para permitir que se actualicen los estados
  }

  if (!config || gameOver) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-gray-900 font-mono text-green-400">
        <h1 className="mb-8 text-4xl">{gameOver ? message : 'Cargando...'}</h1>
        {gameOver && (
          <div className="text-2xl">
            <p>Puntuación final: {score}</p>
            <button onClick={() => window.location.reload()} className="mt-4 rounded bg-green-600 px-6 py-2 text-white hover:bg-green-700">
              Jugar de nuevo
            </button>
          </div>
        )}
      </div>
    )
  }

  const round = roundData()
  const allLogos = getAllLogos()

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="min-h-screen bg-gray-900 p-4 font-mono text-green-400">
        <div className="mb-6 flex items-center justify-between">
          <div className="text-2xl">Puntaje: {score}</div>
          <div className="text-xl text-red-400">
            Errores: {mistakes}/{config.maxMistakes}
          </div>
        </div>

        <div className="mb-6">
          <div className="mb-1 text-center">Tiempo: {timeLeft}s</div>
          <TimerBar timeLeft={timeLeft} totalTime={config.gameTimeLimit} />
        </div>

        {message && (
          <div className="my-4 animate-pulse text-center text-3xl" aria-live="polite">
            {message}
          </div>
        )}
        <div className="text-xl text-yellow-400">
          {attemptsLeft > 0 && round?.round && round.round < 3 && <p>Intentos restantes: {attemptsLeft}</p>}
        </div>

        <div className="relative flex flex-col gap-8 md:flex-row">
          {(roundComplete || roundFailed) && (
            <div className="bg-opacity-60 absolute inset-0 z-10 flex items-center justify-center bg-black text-3xl text-white">
              {roundComplete ? '¡Ronda completada!' : 'Ronda terminada por errores'}
            </div>
          )}
          <div className="grid flex-1 grid-cols-2 gap-4">
            {round &&
              round.options.map((option) => (
                <DropTarget
                  key={option.name}
                  name={option.name}
                  correctLogoId={option.correctLogo.id}
                  onDrop={handleDrop}
                  hasLogo={!!dropState.draggedItems[option.name]}
                  matchedLogo={dropState.draggedItems[option.name]}
                  isIncorrect={!!incorrectDrops[option.name]}
                  isCorrect={!!dropState.isCorrectMap[option.name]}
                />
              ))}
          </div>

          <div className="h-96 flex-1 overflow-y-auto rounded-lg bg-gray-800 p-4">
            <h2 className="mb-4 text-center text-xl">Logos disponibles</h2>
            <div className="flex flex-wrap justify-center">
              {allLogos
                .filter((logo) => !matchedLogos[logo.id])
                .map((logo) => (
                  <DraggableObject key={logo.id} logo={logo} isMatched={logosPaused} />
                ))}
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xl">
            Ronda {round?.round} de {config.rounds.length}
          </p>
        </div>

        {(roundFailed || roundComplete) && (
          <div className="mt-8 text-center">
            <p className="mb-4 text-xl text-red-400">{roundFailed ? config.messages.roundLose : '¡Ronda completada!'}</p>
            <button onClick={goToNextRound} className="rounded bg-green-500 px-6 py-3 font-bold text-black hover:bg-green-600">
              Siguiente Ronda
            </button>
          </div>
        )}
      </div>
    </DndProvider>
  )
}
