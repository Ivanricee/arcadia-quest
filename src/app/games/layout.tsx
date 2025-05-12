import { Providers } from '@/context/GameProvider'
import { RedirectToSignIn } from '@clerk/nextjs'
import { currentUser } from '@clerk/nextjs/server'
import { ReactNode } from 'react'

export default async function GameLayout({ children }: { children: ReactNode }) {
  const user = await currentUser()
  if (!user) return <RedirectToSignIn redirectUrl={'/'} />
  return (
    <Providers userId={user.id}>
      <section className="h-dvh w-full bg-slate-900 text-lime-200">{children}</section>
    </Providers>
  )
}
