export const GAMECONFIG = {
  phases: [
    { name: 'intro', duration: 10 },
    { name: 'playing', duration: 30 },
    { name: 'end', duration: 5 },
  ],
  maxPlayers: 3,
  minPlayers: 1,
  totalRounds: 3,
  spectators: 1,
  lobbyId: 'firewall-breach-lobby',
  game: 'FirewallBreachGame',
  rounds: [
    {
      id: 1,
      game: 'TriviaGame',
      time: 10,
      gameType: ['MULTIPLE_CHOICE', 'TRUE_FALSE'],
    },
    {
      id: 2,
      game: 'DragnDropGame',
      time: 10,
      gameType: ['DRAG_AND_DROP'],
    },
    {
      id: 3,
      game: 'WordFinderGame',
      time: 10,
      gameType: ['WORD_FINDER'],
    },
  ],
}
