// app/providers.jsx
'use client'
import { GameProvider } from './firewallBreach/fireWallBreachContext'

export function Providers({ children, userId }: { children: React.ReactNode; userId: string }) {
  return <GameProvider userId={userId}>{children}</GameProvider>
}
