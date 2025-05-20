import { JSX, useEffect } from 'react'
import { ReactionClickGame } from './ReactionClickName'
import useBroadcast, { BroadcastPayload, Handler } from '@/hooks/FirewallBreach/useBroadcast'
import { useGameContext } from '@/context/firewallBreach/fireWallBreachContext'
import { GameStateType } from '@/hooks/FirewallBreach/usePlayerStatusCheck'
import { GAMECONFIG } from '@/app/games/firewall-breach/_config'
import SequenceMemory from './SequenceMemory'

interface NewMiniGameProps {
  gameState: GameStateType
  phaseIdx: number
  time: number
}
export default function RenderMiniGame({ gameState, phaseIdx, time }: NewMiniGameProps) {
  const { broadcastEvent, onEvent } = useBroadcast()
  const { round, addScore } = useGameContext()
  const currentPhase = GAMECONFIG.phases[phaseIdx]
  //const [score, setScore] = useState<number>(0)

  const onFinishMiniGame = (score: number) => {
    //setScore(score)
    console.log('score AL terminar ', score)

    broadcastEvent('score-boost', {
      playerId: gameState.currentPlayer?.id,
      score, //setSCore onEndQuestion en <RoundQuestion /> si no hay mandar 0
      boost: [],
      punishments: [],
    })
  }
  const renderGame: { [key: number]: JSX.Element } = {
    1: <SequenceMemory onFinishMiniGame={onFinishMiniGame} timer={time} />,
    2: <ReactionClickGame onFinishMiniGame={onFinishMiniGame} timer={time} />,
    3: <SequenceMemory onFinishMiniGame={onFinishMiniGame} timer={time} />,
  }
  const onNextRound = (payload: BroadcastPayload<{ playerId: string; score: number; boost: string[]; punishments: string[] }>) => {
    addScore(payload.playerId, payload.score)
    // trigger boost o punishments o ambos
  }
  // Eventos de broadcast (puedes expandir según lógica de sincronización)
  useEffect(() => {
    onEvent('score-boost', onNextRound as Handler)
  }, [])
  // Maneja el timer del mini juego

  return (
    <div>
      {currentPhase.name === 'intro' && <h1>instrucciones inicia en {time}</h1>}
      {currentPhase.name === 'playing' && (
        <div>
          <h1>jugando {time}</h1>
          {renderGame[round]}
        </div>
      )}
      {currentPhase.name === 'end' && <h1>fin de ronda score y eso {time}</h1>}
    </div>
  )
}
