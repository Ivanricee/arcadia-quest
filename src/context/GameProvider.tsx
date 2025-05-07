// app/providers.jsx
'use client'
import { GameProvider } from './firewallBreach/fireWallBreachContext'

export function Providers({ children }: { children: React.ReactNode }) {
  return <GameProvider>{children}</GameProvider>
}
