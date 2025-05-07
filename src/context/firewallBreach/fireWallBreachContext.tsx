import { createGameContext } from '@/game-core/context/createGameContext'

const { GameProvider, useGameContext } = createGameContext<string>({
  actions: (state) => ({
    boostPlayer: (playerId: string) => {
      const { players } = state
      console.log('boosting player', { playerId, players })
    },
  }),
})
export { GameProvider, useGameContext }
