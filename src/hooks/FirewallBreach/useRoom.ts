/* eslint-disable react-hooks/exhaustive-deps */
import { createToken, getRoomFromToken } from '@/app/actions/invitational-token'
import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { PlayersType } from '@/types/game'
import { useGameContext } from '@/context/firewallBreach/fireWallBreachContext'

const cDate = Date.now().toString()
type roomDataType = {
  room: string
  player: PlayersType
}
export default function useRoom(userId: string, userName: string | null) {
  const { storedSession, storeSession, sessionState, getStoredSession, channel } = useGameContext()
  const searchParams = useSearchParams()
  const invite = searchParams.get('invite')
  const [roomData, setRoomData] = useState<roomDataType | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const isHost = invite ? false : true

  const newPlayer = {
    id: userId,
    isHost,
    isPlayer: true,
    name: userName ?? userId.substring(0, 10),
    score: 0,
  } as PlayersType
  useEffect(() => {
    const validateInvite = async () => {
      if (channel) return
      if (sessionState === 'IDLE' || sessionState === 'PENDING') return
      if (invite) {
        const room = await getRoomFromToken(invite)
        // store session in localstorage on create new game
        if (sessionState === 'RESOLVED_STORE' && room) {
          setRoomData({ room, player: newPlayer })
          return storeSession({ room, token: invite, player: newPlayer })
        }
        //use stored session game
        const storedGame = getStoredSession()

        if (!storedGame) return
        const { roomToken, player } = storedGame
        return setRoomData({ player: player, room: roomToken.room })
      }
      //not invite, create new game
      if (!storedSession) {
        const newRoom = `firewallbreach-room-${userId}${cDate}`
        const { token } = await createToken({ invite: newRoom })
        setToken(token)
        setRoomData({ room: newRoom, player: newPlayer })
        if (sessionState === 'RESOLVED_STORE') storeSession({ room: newRoom, token, player: newPlayer })
        return
      }
      //keep last session already in storedSession
      setRoomData({ room: storedSession.room, player: storedSession?.player ?? newPlayer })
      setToken(storedSession.token)
    }

    validateInvite()
  }, [sessionState])
  //console.log('useRoom Data', { invite, room, token, isHost })

  return { roomData, token, newPlayer }
}
