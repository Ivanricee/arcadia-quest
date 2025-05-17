import { Button } from '../ui/button'
import { useCallback, useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import useBroadcast from '@/hooks/FirewallBreach/useBroadcast'
import { useGameContext } from '@/context/firewallBreach/fireWallBreachContext'
import { GameType } from '@/game-core/context/createGameContext'
import { GAMECONFIG } from '@/app/games/firewall-breach/_config'
import usePlayerStatusCheck from '@/hooks/FirewallBreach/usePlayerStatusCheck'

export default function StartGame() {
  const [countdown, setCountdown] = useState<number | null>(null)
  const { broadcastEvent, onEvent } = useBroadcast()
  const { newGame, startGame } = useGameContext()
  const searchParams = useSearchParams()
  const invite = searchParams.get('invite')
  const router = useRouter() // Inicializar el router
  const { lobbyId, rounds, minPlayers } = GAMECONFIG
  const { gameState } = usePlayerStatusCheck()
  const isHost = gameState.currentPlayer?.isHost ?? false

  const onStartGame = useCallback(() => {
    const matchPath = isHost ? '/games/firewall-breach/match' : `/games/firewall-breach/match?invite=${invite}`
    const newLobby = {
      lobbyId,
      hostId: gameState.hostPlayer?.id,
      spectators: [],
      rounds,
    } as GameType
    newGame({ newLobby, keepPlayers: true }) // Crear una nueva partida
    startGame()
    let timeLeft = 5 // Tiempo inicial del contador
    setCountdown(timeLeft) // Mostrar el contador en la UI
    const interval = setInterval(() => {
      timeLeft -= 1
      setCountdown(timeLeft) // Actualizar el contador en la UI

      if (timeLeft <= 0) {
        clearInterval(interval) // Detener el temporizador
        console.log('entro aqui?')

        router.replace(matchPath)
      }
    }, 1000)
  }, [isHost])
  useEffect(() => {
    onEvent('start-game', onStartGame)
  }, [isHost])

  if (!gameState.hasMinPlayers) {
    return <h2>Se requieren al menos {minPlayers} participantes para activar el protocolo de inicio.</h2>
  }
  console.log('ishost', isHost)

  if (gameState.currentPlayer?.isHost) {
    const shouldDisableButton = gameState.hasMinPlayers && countdown !== null
    return (
      <div>
        {gameState.hasMinPlayers && !gameState.hasMaxPlayers && (
          <h2>Requisitos cumplidos: Protocolo LISTO. Ejecutar secuencia de inicio.</h2>
        )}
        {gameState.hasMaxPlayers && <h2>Requisitos ÓPTIMOS: Protocolo LISTO. Ejecutar secuencia de inicio.</h2>}
        {isHost && !invite && (
          <Button disabled={shouldDisableButton} onClick={async () => await broadcastEvent('start-game')}>
            ACTIVAR PROTOCOLO
          </Button>
        )}
        {countdown !== null && <h3>Iniciando en {countdown}...</h3>}
      </div>
    )
  }

  if (invite) {
    return (
      <div>
        {gameState.hasMinPlayers && !gameState.hasMaxPlayers && <h2>Conexión mínima. Inicio inminente. Atentos al conteo.</h2>}
        {gameState.hasMaxPlayers && <h2>Conexión Completa. Secuencia de inicio activada. Atentos al conteo.</h2>}
        {countdown !== null && <h3>Iniciando en {countdown}...</h3>}
      </div>
    )
  }
}
