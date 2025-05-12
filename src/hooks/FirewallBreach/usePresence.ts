import { useGameContext } from '@/context/firewallBreach/fireWallBreachContext'
import { PlayersType } from '@/types/game'
import { RealtimeChannel } from '@supabase/supabase-js'
import { useEffect } from 'react'

export const usePresence = (channel: RealtimeChannel | null) => {
  const { addPlayer, removePlayer } = useGameContext()

  useEffect(() => {
    if (!channel) return
    channel
      .on('presence', { event: 'join' }, ({ newPresences }) => {
        console.log('join', newPresences)

        const { id, isHost, isPlayer, name, score } = newPresences[0]
        const newPlayer: PlayersType = {
          id,
          isHost,
          isPlayer,
          name,
          score,
        }
        addPlayer(newPlayer)
      })
      .on('presence', { event: 'leave' }, ({ leftPresences }) => {
        //console.log('leave presence', leftPresences)

        const { id } = leftPresences[0]
        removePlayer(id)
      })
      .on('presence', { event: 'sync' }, () => {
        //console.log('sync', channel.presenceState())
      })
  }, [channel, addPlayer])

  return {}
}
