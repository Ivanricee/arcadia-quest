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
  const { lobby, newGame, startGame, sessionState, setSessionState, clearStoreSession, setChannel, channel } = useGameContext()
  const { inviteError } = useChannelSubscription({ userId, userName })
  usePresence(userId)
  const { gameState } = usePlayerStatusCheck()
  const { lobbyId, totalRounds } = GAMECONFIG
  //reingreso a la partida

  useEffect(() => {
    if (!lobby && gameState.hostPlayer) {
      console.log('vvvvvvvvvvvvvvvvvvvvvvvvvvvv')

      const newLobby = {
        lobbyId,
        hostId: gameState.hostPlayer?.id,
        spectators: [],
        totalRounds,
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
    channel?.unsubscribe()
    setChannel(null)
    setSessionState('IDLE')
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
        <Button onClick={() => setSessionState('RESOLVED')}>Entrar a la partida</Button>
        <Button onClick={createNewGame}>{'Abanndonar partida'}</Button>
      </section>
    )
  }

  if (sessionState.startsWith('RESOLVED')) {
    return (
      <section>
        {showScore ? (
          <div>
            redirigir quiza o iniciar de nuevo?
            <Button onClick={createNewGame}>Crear nueva partida</Button>
          </div>
        ) : (
          <Round onFinishGame={onFinishGame} gameState={gameState} />
        )}
      </section>
    )
  }
}
