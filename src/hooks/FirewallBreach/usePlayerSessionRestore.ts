/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from 'react'
import { PlayersType } from '@/types/game'
import { getRoomFromToken, verifyToken } from '@/app/actions/invitational-token'
import { useSearchParams } from 'next/navigation'

type saveChannelType = {
  room: string
  token: string | null
  player: PlayersType | null
}
export type roomTokenType = Omit<saveChannelType, 'player'>
export type SessionStateType = 'IDLE' | 'PENDING' | 'RESOLVED_STORE' | 'RESOLVED'
export default function usePlayerSessionRestore(userId: string) {
  const searchParams = useSearchParams()
  const invite = searchParams.get('invite')
  const [storedSession, setStoredSession] = useState<saveChannelType | null>(null)
  const [sessionState, setSessionState] = useState<SessionStateType>('IDLE')
  const [inviteError, setInviteError] = useState<string | null>(null)
  useEffect(() => {
    const getStored = async () => {
      const storedGame = getStoredSession()
      //on invitation  validate if valid and against stored session
      //if not stored session create new game
      if (!storedGame) return setSessionState('RESOLVED_STORE')
      if (invite) return validateSessionInvite()
      //get and validate stored session
      const { roomToken, player } = storedGame

      const validToken = await verifyToken(roomToken.token ?? '')
      if (!validToken) {
        clearStoreSession()
        return setSessionState('RESOLVED_STORE')
      }
      //if storage, save data in storedSession
      setStoredSession({ ...roomToken, player })
      setSessionState('PENDING')
    }
    getStored()
  }, [])
  const getStoredSession = (): { roomToken: roomTokenType; player: PlayersType } | null => {
    const storedSession = localStorage.getItem(`${userId}_session`)
    const storedPlayer = localStorage.getItem(`${userId}_player`)
    if (!storedSession && !storedPlayer) return null
    const roomToken = JSON.parse(storedSession!) as roomTokenType
    const player = JSON.parse(storedPlayer!)
    return { roomToken, player }
  }
  const storeSession = ({ room, token, player }: saveChannelType) => {
    const storedSession = localStorage.getItem(`${userId}_session`)
    const storedPlayer = localStorage.getItem(`${userId}_player`)
    if (!storedSession && !storedPlayer) {
      const stored = {
        room,
        token,
      }
      localStorage.setItem(`${userId}_session`, JSON.stringify(stored))
      localStorage.setItem(`${userId}_player`, JSON.stringify(player))
    }
  }
  const clearStoreSession = () => {
    localStorage.removeItem(`${userId}_session`)
    localStorage.removeItem(`${userId}_player`)
    if (storedSession) setStoredSession(null)
  }
  const validateSessionInvite = async () => {
    /*
    1 si no hay storage crear juego desde invitacion</p> ya automatico
    2 Si es igual en storage entrar sin preguntar nada ni guardar en storage</p> ya automatico
    3 si es diferente en storage preguntar si queire entrar a una nueva invitacion o a la anterior
     */
    if (!invite) return
    const validToken = await verifyToken(invite)
    if (validToken === false) {
      setSessionState('IDLE')
      return setInviteError('La invitación no es válida')
    }

    const room = await getRoomFromToken(invite)
    if (!room) {
      setSessionState('IDLE')
      return setInviteError('La invitación no es válida')
    }

    const isValidToken = room.startsWith('firewallbreach-room-')
    if (!isValidToken) {
      setSessionState('IDLE')
      return setInviteError('La invitación no es válida')
    }

    const storedSession = localStorage.getItem(`${userId}_session`)
    const room_token = JSON.parse(storedSession!) as { room: string; token: string }
    //url token and stored session are the same
    if (room_token.token === invite) return setSessionState('RESOLVED')
    //new invite, solve in ui as pending
    setSessionState('PENDING')
    //entra --> resolved
    //crear nuevo --> resolve store para entrar con el nuevo invite room.
  }
  return {
    storedSession,
    storeSession,
    getStoredSession,
    clearStoreSession,
    sessionState,
    setSessionState,
    inviteError,
    validateSessionInvite,
  }
}
