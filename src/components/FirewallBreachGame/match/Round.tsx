/* eslint-disable react-hooks/exhaustive-deps */

import { useGameContext } from '@/context/firewallBreach/fireWallBreachContext'
import { GameStateType } from '@/hooks/FirewallBreach/usePlayerStatusCheck'

import { useEffect, useState } from 'react'
import RenderMiniGame from './miniGames/RenderMiniGame'
import { GAMECONFIG } from '@/app/games/firewall-breach/_config'
import { Button } from '@/components/ui/button'

type RoundProps = {
  gameState: GameStateType
  onFinishGame: () => void
}

export default function Round({ gameState, onFinishGame }: RoundProps) {
  const { round, lobby, nextRound, finishGame, players, createTableBoard, newGame, tableBoard, startGame } = useGameContext()
  const { phases, totalRounds } = GAMECONFIG
  const [phaseIdx, setPhaseIdx] = useState<number>(0)
  const [time, setTime] = useState<number>(phases[0].duration) // Tiempo inicial

  const [gameOver, setGameOver] = useState(false)

  // Temporizador y transiciones
  useEffect(() => {
    if (gameOver) return // tablascore

    if (time <= 0) {
      // Obtener duración dinámica para la fase actual

      if (phaseIdx < phases.length - 1) {
        const currentPhase = phases[phaseIdx]
        const gameTimer = GAMECONFIG.rounds.find((roundItm) => roundItm.id === round)
        const duration = currentPhase.name === 'playing' ? (gameTimer?.time ?? 0) : currentPhase.duration
        // Siguientes fases en la misma ronda
        setPhaseIdx((prevPhase) => prevPhase + 1)
        setTime(duration)
      } else if (round < totalRounds) {
        // Siguiente ronda cuando termina fases, volver a intro
        nextRound()
        setPhaseIdx(0)
        //setScore(0)
        setTime(phases[0].duration)
      } else {
        // Fin del juego
        createTableBoard(players)
        finishGame()
        console.log('Fin del juego', players)

        setGameOver(true) // trigger tableboard
      }
      return
    }

    const timer = setInterval(() => setTime(time - 1), 1000)
    return () => clearInterval(timer)
  }, [time, phaseIdx, round, gameOver])
  const onFinishGameRounds = () => {
    onFinishGame()
    newGame({ newLobby: null, keepPlayers: true })
  }
  const restartGame = () => {
    setPhaseIdx(0)
    setTime(phases[0].duration)
    startGame()
    setGameOver(false)
  }
  if (gameOver && tableBoard) {
    return (
      <section>
        <ul>
          {tableBoard.map((player) => (
            <li key={player.playerId}>
              {player.name} - {player.score}
            </li>
          ))}
        </ul>
        <Button onClick={restartGame}>Crear nueva partida</Button>
        <Button onClick={onFinishGameRounds}>Finalizar juego</Button>
      </section>
    )
  }

  return (
    <div>
      <h2>
        Round: {round} de {lobby?.totalRounds}
      </h2>

      {round >= 1 && <RenderMiniGame gameState={gameState} time={time} phaseIdx={phaseIdx} />}
      {phases[phaseIdx].name === 'end' && (
        <div>
          <section>La siguiente partida iniciará en {time}s</section>
        </div>
      )}
    </div>
  )
}
//al clic aumenta el round
// iniciar sigueinte round hasta que termine el round, solo dar clic a completar
// completar mostrara un, esperando a los demas jugadores con el timer con el tiempo restante
// y el timer al terminar siempre hara next round
// si es el ultimo round mostrara mensaje de terminando el juego
