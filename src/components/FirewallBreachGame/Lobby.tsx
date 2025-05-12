'use client'

import useChannelSubscription from '@/hooks/FirewallBreach/useChannelSubscription'
import { usePresence } from '@/hooks/FirewallBreach/usePresence'
import { Button } from '../ui/button'
import { copyToClipboard } from '@/lib/utils'
import { useGameContext } from '@/context/firewallBreach/fireWallBreachContext'
import { useSearchParams } from 'next/navigation'
//import { useState } from 'react'

interface LobbyProps {
  userId: string
  userName: string | null
}
const urlBase = 'http://localhost:3000/games/firewall-breach/lobby?invite='
export default function Lobby({ userId, userName }: LobbyProps) {
  const searchParams = useSearchParams()
  const invite = searchParams.get('invite')
  const { players, sessionState, setSessionState, clearStoreSession } = useGameContext()
  const { channel, inviteError, token } = useChannelSubscription({ userId, userName })
  usePresence(channel)
  const createNewGame = () => {
    clearStoreSession()
    console.log('ÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑ')

    setSessionState('RESOLVED_STORE')
  }
  if (inviteError) {
    return <div>{inviteError}</div>
  }
  console.log({ invite })

  if (sessionState === 'PENDING') {
    return (
      <section>
        <h2>
          {invite
            ? 'Estas intentando entrar con una invitacion nueva pero ya existe una sesion guardada.'
            : 'Existe una sesion guardada que quieres hacer:'}
        </h2>
        <Button onClick={() => setSessionState('RESOLVED')}>Regresar</Button>
        <Button onClick={createNewGame}>{invite ? 'Abanndonar y entrar a la nueva partida' : 'Abanndonar y crear nueva partida'}</Button>
      </section>
    )
  }
  /*<h1>
    clearstoreSession no deberia crear una nueva sesion ya que cuando se termina la partida solo debe borrar el localstorage sin crear algo
    que ya no deberia existir
  </h1>*/

  //const url = `${urlBase}${encodeURIComponent(token ?? '').replace(/\./g, '%2E')}`

  if (sessionState.startsWith('RESOLVED')) {
    return (
      <div className="h-dvh w-full">
        {token && (
          <div className=" flex w-full flex-nowrap bg-slate-900 py-24 text-lime-200">
            <div className="w-44 bg-stone-600 text-ellipsis">Token: {`${urlBase}${token}`}</div>
            <Button onClick={() => copyToClipboard(`${urlBase}${token}`)}>Copy invite</Button>
          </div>
        )}
        si no hay invide ssala de espera da clic en readyy cuando este completo el lobby
        <div className=" bg-slate-900 text-lime-200">Lobby {userId}</div>
        {players && (
          <section className="w-full bg-amber-700 text-lime-200">
            <h1 className="text-2xl">Players</h1>
            <ul>
              {players.map((player) => (
                <li key={player.id}>{player.name}</li>
              ))}
            </ul>
          </section>
        )}
      </div>
    )
  }
}
