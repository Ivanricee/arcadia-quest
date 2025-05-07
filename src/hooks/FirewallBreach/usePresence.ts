import { RealtimeChannel } from '@supabase/supabase-js'
import { MutableRefObject, useEffect } from 'react'

export const usePresence = (channelRef: MutableRefObject<RealtimeChannel | null>) => {
  console.log('cannel en presence es? ', channelRef.current)

  useEffect(() => {
    const channel = channelRef.current
    if (!channel) return
    channel.on('presence', { event: 'join' }, ({ newPresences }) => {
      console.log('newPresences', newPresences)
    })
  }, [channelRef])

  return {}
}
