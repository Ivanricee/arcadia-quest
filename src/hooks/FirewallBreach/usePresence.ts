/* eslint-disable react-hooks/exhaustive-deps */

import { useGameContext } from '@/context/firewallBreach/fireWallBreachContext'
import { PlayersType } from '@/types/game'
import { useEffect } from 'react'

export const usePresence = (userId: string) => {
  const { addPlayer, removePlayer, channel } = useGameContext()

  useEffect(() => {
    if (!channel) return

    channel
      .on('presence', { event: 'join' }, ({ newPresences }) => {
        const { id, isHost, isPlayer, name, score } = newPresences[0]
        const isCurrentPlayer = id === userId
        const newPlayer: PlayersType = {
          id,
          isHost,
          isCurrentPlayer,
          isPlayer,
          name,
          score,
        }
        addPlayer(newPlayer)
      })
      .on('presence', { event: 'leave' }, ({ leftPresences }) => {
        const { id } = leftPresences[0]
        removePlayer(id)
      })
      .on('presence', { event: 'sync' }, () => {
        //console.log('sync', channel.presenceState())
      })
  }, [channel])
}
