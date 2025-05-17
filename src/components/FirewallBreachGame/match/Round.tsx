import { Button } from '@/components/ui/button'
import { useGameContext } from '@/context/firewallBreach/fireWallBreachContext'
import useBroadcast, { BroadcastPayload, Handler } from '@/hooks/FirewallBreach/useBroadcast'
import { GameStateType } from '@/hooks/FirewallBreach/usePlayerStatusCheck'
import { PlayersType } from '@/types/game'
import { useEffect, useState } from 'react'

type RoundProps = {
  players: PlayersType[] | null
  initialTime: number
  gameState: GameStateType
  onFinishGame: () => void
}

export default function Round({ initialTime, gameState, onFinishGame }: RoundProps) {
  const { broadcastEvent, onEvent } = useBroadcast()
  const [completeRound, setCompleteRound] = useState<boolean>(false)
  const { round, lobby, nextRound, finishGame, addScore, players, createTableBoard, newGame } = useGameContext()
  const [score, setScore] = useState<number>(5)
  // Timer principal
  const [timer, setTimer] = useState<number>(initialTime)
  // Timer de espera entre rondas
  const [waitingTimer, setWaitingTimer] = useState<number | null>(null)
  // Estado para saber si estamos esperando la siguiente ronda
  const [waitingNextRound, setWaitingNextRound] = useState<boolean>(false)

  // Maneja el timer principal
  useEffect(() => {
    if (waitingNextRound) return
    if (timer <= 0) {
      console.log('round terminado', { score, round, players })
      broadcastEvent('score-boost', {
        playerId: gameState.currentPlayer?.id,
        score, //setSCore onEndQuestion en <RoundQuestion /> si no hay mandar 0
        boost: [],
        punishments: [],
      })
      //guardar en storage
      setWaitingNextRound(true)
      setWaitingTimer(2)
      return
    }
    const interval = setInterval(() => {
      setTimer((prev) => prev - 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [timer])

  // Maneja el timer de espera entre rondas
  useEffect(() => {
    if (!waitingNextRound) return
    if (waitingTimer === null) return
    if (waitingTimer <= 0) {
      // ir al siguiente round
      if (round === lobby?.rounds) {
        createTableBoard(players)
        finishGame()
        console.log('Fin del juego', players)
        //terminar lobby con players
        newGame({ newLobby: null, keepPlayers: true })
        onFinishGame()

        //dispara el onFinishGame
      } else {
        nextRound()
        setTimer(initialTime)
        setWaitingNextRound(false)
        setWaitingTimer(null)
        setCompleteRound(false)
        setScore(5) //restablecer a 0 cuando inicie un nuevo round
      }

      return
    }
    const interval = setInterval(() => {
      setWaitingTimer((prev) => (prev !== null ? prev - 1 : null))
    }, 1000)
    return () => clearInterval(interval)
  }, [waitingTimer, waitingNextRound])

  // Eventos de broadcast (puedes expandir según lógica de sincronización)
  const onNextRound = (payload: BroadcastPayload<{ playerId: string; score: number; boost: string[]; punishments: string[] }>) => {
    addScore(payload.playerId, payload.score)
    // trigger boost o punishments o ambos
  }
  useEffect(() => {
    onEvent('score-boost', onNextRound as Handler)
  }, [])
  //console.log('players', players)

  return (
    <div>
      <section>
        {completeRound ? <h3>Esperando a los demas jugadores, el juego termina en</h3> : <h3> Te quedan</h3>}

        <p>{timer}s</p>
      </section>

      <h2>
        Round: {round} de {lobby?.rounds}
      </h2>
      <Button onClick={() => setCompleteRound((state) => !state)} disabled={completeRound || waitingNextRound}>
        Completar round
      </Button>
      {waitingNextRound && (
        <div>
          <section>La siguiente partida iniciará en {waitingTimer}s</section>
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
