import { supabaseClient } from '@/lib/supabase'
import { type PlayersType } from '@/types/game'
import { RealtimeChannel } from '@supabase/supabase-js'
import { useSearchParams } from 'next/navigation'
import { MutableRefObject, useEffect, useRef } from 'react'

interface useChannelProps {
  userId: string
  // onSubscription: () => PlayersType
}
type returnType = MutableRefObject<RealtimeChannel | null>
const cDate = Date.now().toString()
export default function useChannelSubscription({ userId }: useChannelProps): returnType {
  //const { addPlayer, players } = useGameContext()
  const searchParams = useSearchParams()
  const invite = searchParams.get('invite')
  const room = `firewallbreach-room-${userId}${cDate}`
  const channelRef = useRef<RealtimeChannel | null>(null)

  useEffect(() => {
    const channel = supabaseClient.channel(room, { config: { broadcast: { ack: true } } })

    channel.subscribe(async (status) => {
      if (status !== 'SUBSCRIBED') return
      const newPlayer = {
        id: userId,
        isHost: invite ? false : true,
        isPlayer: true,
        name: userId,
        score: 0,
      } as PlayersType

      await channel.track(newPlayer)
    })
    channelRef.current = channel

    return () => {
      channel.unsubscribe()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId])
  console.log('channel created', channelRef.current)
  return channelRef
}
