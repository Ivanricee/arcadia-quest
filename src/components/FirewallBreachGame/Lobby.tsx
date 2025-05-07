'use client'

/*import useChannelSubscription from '@/hooks/FirewallBreach/useChannelSubscription'
import { usePresence } from '@/hooks/FirewallBreach/usePresence'*/

interface LobbyProps {
  userId: string
  userName: string
}

export default function Lobby({ userId }: LobbyProps) {
  /*const channel = useChannelSubscription({ userId })
  usePresence(channel)
  console.log('lobby channel', channel)*/

  return (
    <div>
      si no hay invide ssala de espera da clic en readyy cuando este completo el lobby
      <div className="h-dvh w-full bg-slate-900 text-lime-200">Lobby {userId}</div>
    </div>
  )
}
