import MatchGame from '@/components/FirewallBreachGame/match/MatchGame'
import { RedirectToSignIn } from '@clerk/nextjs'
import { currentUser } from '@clerk/nextjs/server'

export default async function MatchPage() {
  const user = await currentUser()
  if (!user) return <RedirectToSignIn redirectUrl={'/'} />
  return <MatchGame userId={user.id} userName={user.fullName} />
}
