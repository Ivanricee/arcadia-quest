import { supabaseClient } from '@/lib/supabase'
import { RealtimeChannel } from '@supabase/supabase-js'

import { useEffect } from 'react'
import useRoom from './useRoom'
import { useGameContext } from '@/context/firewallBreach/fireWallBreachContext'

interface useChannelProps {
  userId: string
  userName: string | null
}
type returnType = {
  inviteError: string | null
  token: string | null
}

export default function useChannelSubscription({ userId, userName }: useChannelProps): returnType {
  const { roomData, token, newPlayer } = useRoom(userId, userName)
  const { sessionState, inviteError, setChannel, channel } = useGameContext()

  useEffect(() => {
    if (channel) return
    let cchannel: RealtimeChannel | null = null
    if (inviteError === null && roomData?.room && sessionState.startsWith('RESOLVED')) {
      cchannel = supabaseClient.channel(roomData.room, { config: { broadcast: { ack: true } } })
      cchannel.subscribe(async (status) => {
        if (status !== 'SUBSCRIBED') return

        await cchannel?.track(newPlayer)
      })

      setChannel(cchannel)
    }

    return () => {
      //if (cchannel) cchannel.unsubscribe()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, roomData?.room, sessionState])

  return { inviteError, token }
}
