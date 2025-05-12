import { supabaseClient } from '@/lib/supabase'
import { RealtimeChannel } from '@supabase/supabase-js'

import { useEffect, useState } from 'react'
import useRoom from './useRoom'
import { useGameContext } from '@/context/firewallBreach/fireWallBreachContext'

interface useChannelProps {
  userId: string
  userName: string | null
  // onSubscription: () => PlayersType
}
type returnType = {
  channel: RealtimeChannel | null
  inviteError: string | null
  token: string | null
}

export default function useChannelSubscription({ userId, userName }: useChannelProps): returnType {
  const { roomData, token, newPlayer } = useRoom(userId, userName)
  const { sessionState, inviteError } = useGameContext()

  const [channel, setChannel] = useState<RealtimeChannel | null>(null)
  useEffect(() => {
    let channel: RealtimeChannel | null = null
    if (inviteError === null && roomData?.room && sessionState.startsWith('RESOLVED')) {
      channel = supabaseClient.channel(roomData.room, { config: { broadcast: { ack: true } } })
      channel.subscribe(async (status) => {
        if (status !== 'SUBSCRIBED') return

        await channel?.track(newPlayer)
      })

      setChannel(channel)
    }

    return () => {
      if (channel) channel.unsubscribe()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, roomData?.room, sessionState])

  return { channel, inviteError, token }
}
