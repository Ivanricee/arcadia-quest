'use client'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function RegistrationPage() {
  return (
    <div className="h-dvh w-full bg-slate-900 text-lime-200">
      <Button asChild>
        <Link href="/games/firewall-breach">Firewall Breach</Link>
      </Button>
    </div>
  )
}
