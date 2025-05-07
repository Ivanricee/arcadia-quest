import { Providers } from '@/context/GameProvider'
import { ReactNode } from 'react'

export default function GameLayout({ children }: { children: ReactNode }) {
  return (
    <Providers>
      <section className="h-dvh w-full bg-slate-900 text-lime-200">{children}</section>
    </Providers>
  )
}
