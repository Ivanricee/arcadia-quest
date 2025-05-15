'use client'

import { Button } from '@/components/ui/button'
import { useGameContext } from '@/context/firewallBreach/fireWallBreachContext'
import useChannelSubscription from '@/hooks/FirewallBreach/useChannelSubscription'
import { usePresence } from '@/hooks/FirewallBreach/usePresence'
import { useSearchParams } from 'next/navigation'
import Round from './Round'
import { useEffect, useState } from 'react'
import { GAMECONFIG } from '@/app/games/firewall-breach/_config'
import { GameType } from '@/game-core/context/createGameContext'
import usePlayerStatusCheck from '@/hooks/FirewallBreach/usePlayerStatusCheck'

interface MatchProps {
  userId: string
  userName: string | null
}
export default function MatchGame({ userId, userName }: MatchProps) {
  const searchParams = useSearchParams()
  const invite = searchParams.get('invite')
  const [showScore, setShowScore] = useState(false)
  const { players, lobby, newGame, startGame, sessionState, setSessionState, clearStoreSession, setChannel } = useGameContext()
  const { inviteError } = useChannelSubscription({ userId, userName })
  usePresence(userId)
  const { gameState } = usePlayerStatusCheck()
  const { lobbyId, rounds } = GAMECONFIG
  //reingreso a la partida
  useEffect(() => {
    if (!lobby && gameState.hostPlayer) {
      const newLobby = {
        lobbyId,
        hostId: gameState.hostPlayer?.id,
        spectators: [],
        rounds,
      } as GameType

      newGame({ newLobby, keepPlayers: true })
      startGame()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState])

  const onFinishGame = () => {
    setShowScore(true)
  }
  const createNewGame = () => {
    clearStoreSession()
    setChannel(null)
    setSessionState('IDLE')
    if (invite) return (window.location.href = `/games/firewall-breach/lobby?invite=${invite}`)
    return (window.location.href = '/games/firewall-breach/')
  }

  if (inviteError) {
    return <div>{inviteError}</div>
  }

  if (sessionState === 'PENDING') {
    return (
      <section>
        <h2>
          {invite
            ? 'Estas intentando entrar con una invitacion nueva pero ya existe una sesion guardada.'
            : 'Existe una partida en curso que quieres hacer:'}
        </h2>
        <Button onClick={() => setSessionState('RESOLVED')}>Regresar</Button>
        <Button onClick={createNewGame}>{invite ? 'Regresar al lobby' : 'Abanndonar partida'}</Button>
      </section>
    )
  }

  if (sessionState.startsWith('RESOLVED')) {
    return (
      <section>
        {showScore ? (
          <div>obtener Score de players</div>
        ) : (
          <Round players={players} initialTime={2} onFinishGame={onFinishGame} gameState={gameState} />
        )}
      </section>
    )
  }
}
