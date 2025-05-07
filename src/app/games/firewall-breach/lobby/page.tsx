import Lobby from '@/components/FirewallBreachGame/Lobby'
import { RedirectToSignIn } from '@clerk/nextjs'
import { currentUser } from '@clerk/nextjs/server'

export default async function LobbyPage() {
  const user = await currentUser()
  if (!user) return <RedirectToSignIn redirectUrl={'/'} />
  return <Lobby userId={user.id} userName={user.fullName ?? ''} />
}
