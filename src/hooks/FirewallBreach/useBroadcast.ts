import { useGameContext } from '@/context/firewallBreach/fireWallBreachContext'
import { useEffect, useRef } from 'react'
export type BroadcastPayload<T = Record<string, unknown>> = {
  event: string
} & T
export type Handler<T = Record<string, unknown>> = (payload: BroadcastPayload<T>) => void

export default function useBroadcast() {
  const { channel } = useGameContext()
  // Mapeo de evento a función handler
  const handlersRef = useRef<Record<string, Handler>>({})
  // Registrar handler para un evento
  const onEvent = (event: string, handler: Handler) => {
    handlersRef.current[event] = handler
  }
  useEffect(() => {
    if (!channel) return
    // Handler general para todos los eventos
    const handler = (payload: BroadcastPayload) => {
      const event = payload?.event
      if (event && handlersRef.current[event]) {
        handlersRef.current[event](payload)
      }
    }
    channel.on('broadcast', { event: '*' }, handler)
  }, [channel])
  const broadcastEvent = async (event: string, payload: Record<string, unknown> = {}) => {
    if (!channel) return
    const broadcastResp = await channel.send({
      type: 'broadcast',
      event,
      ...payload,
    })

    if (broadcastResp === 'ok' && handlersRef.current[event]) {
      handlersRef.current[event]({ event, ...payload })
    }
    return broadcastResp
  }
  return { broadcastEvent, onEvent }
}
