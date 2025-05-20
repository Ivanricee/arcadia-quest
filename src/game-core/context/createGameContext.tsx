/* eslint-disable @typescript-eslint/no-explicit-any */
import usePlayerSessionRestore, { roomTokenType, SessionStateType } from '@/hooks/FirewallBreach/usePlayerSessionRestore'
import { type PlayersType } from '@/types/game'
import { RealtimeChannel } from '@supabase/supabase-js'
import { createContext, useRef, useState, ReactNode, useContext } from 'react'
type saveChannelType = {
  room: string
  token: string | null
  player: PlayersType | null
}
interface GameContextBase {
  lobby: GameType | null
  channel: RealtimeChannel | null
  setChannel: (channel: RealtimeChannel | null) => void
  players: PlayersType[] | null
  round: number
  gameState: GameStateType
  inviteError: string | null
  storedSession: saveChannelType | null
  sessionState: SessionStateType
  setSessionState: (value: SessionStateType) => void
  storeSession: ({ room, token, player }: saveChannelType) => void
  getStoredSession: () => { roomToken: roomTokenType; player: PlayersType } | null
  clearStoreSession: () => void
  validateSessionInvite: () => Promise<void>
  newGame: (options: NewGameType) => void
  startGame: () => void
  finishGame: () => void
  nextRound: () => void
  addPlayer: (player: PlayersType) => void
  removePlayer: (playerId: string) => void
  addScore: (playerId: string, score: number) => void
  tableBoard: TableBoardType[] | null
  createTableBoard: (players: PlayersType[] | null) => void
}

type GameConfigType<Actions extends Record<string, (...args: any[]) => any>> = {
  actions?: (context: GameContextBase) => Actions
}

type GameContextType<Actions = unknown> = GameContextBase & Actions
export type GameType = {
  lobbyId: string
  hostId: string
  spectators: string[]
  totalRounds: number
}

type GameStateType = 'idle' | 'playing' | 'finished'

type NewGameType = {
  newLobby?: GameType | null
  keepPlayers?: boolean | null
}
type TableBoardType = {
  playerId: string
  name: string
  score: number
}
export function createGameContext<Actions extends Record<string, (...args: any[]) => any>>(gameConfig: GameConfigType<Actions>) {
  const GameContext = createContext<GameContextType<Actions> | null>(null)

  // Componente proveedor
  function GameProvider({ children, userId }: { children: ReactNode; userId: string }) {
    const [lobby, setLobby] = useState<GameType | null>(null)
    const [tableBoard, setTableBoard] = useState<TableBoardType[] | null>(null)
    const [channel, setChannel] = useState<RealtimeChannel | null>(null)
    const {
      storedSession,
      storeSession,
      getStoredSession,
      clearStoreSession,
      updateStoredScore,
      sessionState,
      setSessionState,
      inviteError,
      validateSessionInvite,
    } = usePlayerSessionRestore(userId, channel)

    const [players, setPlayers] = useState<PlayersType[] | null>(null)
    const [round, setRound] = useState<number>(0)
    const gameStateRef = useRef<GameStateType>('idle')

    const newGame = ({ newLobby = null, keepPlayers = true }: NewGameType) => {
      setLobby(newLobby)
      if (keepPlayers === false) setPlayers(null)
      if (round > 0) setRound(0)

      gameStateRef.current = 'idle'
    }

    const startGame = () => {
      setRound(1)
      gameStateRef.current = 'playing'
    }

    const finishGame = () => {
      if (!lobby) return
      const rounds = lobby.totalRounds
      setRound(rounds + 1)
      gameStateRef.current = 'finished'
    }

    const nextRound = () => {
      setRound((prev) => prev + 1)
    }

    const addPlayer = (player: PlayersType) => {
      setPlayers((prevPlayers) => {
        if (!prevPlayers) return [player]
        const isRepeated = prevPlayers.some((p) => p.id === player.id)
        if (isRepeated) return prevPlayers
        return [...prevPlayers, player]
      })
    }

    const removePlayer = (playerId: string) => {
      setPlayers((prevPlayers) => {
        if (!prevPlayers) return null
        const newPlayers = prevPlayers.filter((p) => p.id !== playerId)

        return newPlayers.length > 0 ? newPlayers : null
      })
    }

    const addScore = (playerId: string, score: number) => {
      updateStoredScore(playerId, score)
      setPlayers((prevPlayers) => {
        if (!prevPlayers) return null
        return prevPlayers.map((p) => (p.id === playerId ? { ...p, score: p.score + score } : p))
      })
    }
    const createTableBoard = (players: PlayersType[] | null) => {
      if (!players) return
      const tableBoard = [] as TableBoardType[]
      let currentPlayerId: string | null = null
      const initilizePlayers = players.map((player) => {
        if (player.isCurrentPlayer) currentPlayerId = player.id
        tableBoard.push({
          playerId: player.id,
          name: player.name,
          score: player.score,
        })
        return { ...player, score: 0 }
      })
      //initialize store player with score 0
      if (currentPlayerId) updateStoredScore(currentPlayerId, 0, true)
      //create table board with all players scores
      setTableBoard(tableBoard)
      //set players with score 0
      setPlayers(initilizePlayers)
    }

    const contextState = {
      lobby,
      channel,
      setChannel,
      players,
      round,
      gameState: gameStateRef.current,
      inviteError,
      storedSession,
      sessionState,
      setSessionState,
      storeSession,
      getStoredSession,
      clearStoreSession,
      validateSessionInvite,
      newGame,
      startGame,
      finishGame,
      nextRound,
      addPlayer,
      removePlayer,
      addScore,
      tableBoard,
      createTableBoard,
    }

    const gameSpecificActions = gameConfig?.actions?.({ ...contextState }) || {}

    // Valor del contexto
    const contextValue = {
      ...contextState,
      ...(gameSpecificActions ?? {}),
    } as GameContextType<Actions>

    return <GameContext.Provider value={contextValue}>{children}</GameContext.Provider>
  }
  // hook para el contexto
  function useGameContext() {
    const context = useContext(GameContext)
    if (context === null) {
      throw new Error('useGameContext debe ser usado dentro de un GameProvider')
    }
    return context
  }

  return { useGameContext, GameProvider }
}
