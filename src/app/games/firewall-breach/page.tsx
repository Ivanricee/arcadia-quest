'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function FirewallBreachPage() {
  return (
    <section className="h-dvh w-full bg-slate-900 text-lime-200">
      <section>
        <h1>Mostrar descripcion del juego y videos como landing del juego con botn de start game</h1>
        <Button asChild>
          <Link href={'/games/firewall-breach/lobby'} replace>
            Start New Game
          </Link>
        </Button>
      </section>
    </section>
  )
}
