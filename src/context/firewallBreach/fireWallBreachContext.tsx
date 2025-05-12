import { createGameContext } from '@/game-core/context/createGameContext'

// Especificamos el tipo para cada acción individualmente
type CustomActions = {
  boostPlayer: (playerId: string) => void
}

const { GameProvider, useGameContext } = createGameContext<CustomActions>({
  actions: (state) => ({
    boostPlayer: (playerId: string) => {
      const { players } = state
      console.log('boosting player', { playerId, players })
    },
  }),
})

export { GameProvider, useGameContext }
