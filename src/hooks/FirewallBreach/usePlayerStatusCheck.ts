import { GAMECONFIG } from '@/app/games/firewall-breach/_config'
import { useGameContext } from '@/context/firewallBreach/fireWallBreachContext'
import { PlayersType } from '@/types/game'
import { useEffect, useState } from 'react'
export type GameStateType = {
  hasMaxPlayers: boolean
  hasMinPlayers: boolean
  hostPlayer: PlayersType | null
  currentPlayer: PlayersType | null
}
export default function usePlayerStatusCheck() {
  const [gameState, setGameState] = useState<GameStateType>({
    hasMaxPlayers: false,
    hasMinPlayers: false,
    hostPlayer: null,
    currentPlayer: null,
  })
  const { players, channel } = useGameContext()

  useEffect(() => {
    if (players && channel) {
      const { maxPlayers, minPlayers } = GAMECONFIG
      let hostPlayer: PlayersType | null = null
      let currentPlayer: PlayersType | null = null

      players.forEach((player) => {
        if (player.isCurrentPlayer) currentPlayer = player
        if (player.isHost) hostPlayer = player
      })

      const countPlayers = players.length
      const hasMinPlayers = countPlayers >= minPlayers
      const hasMaxPlayers = countPlayers === maxPlayers

      setGameState({
        hasMaxPlayers,
        hasMinPlayers,
        hostPlayer,
        currentPlayer,
      })
    }
  }, [players, channel])

  return { gameState }
}
