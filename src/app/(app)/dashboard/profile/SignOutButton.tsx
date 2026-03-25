'use client'

import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Button from '@/components/ui/Button'
import { LogOut } from 'lucide-react'

export default function SignOutButton() {
  const router = useRouter()
  const supabase = createClient()

  async function handleSignOut() {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <Button
      variant="ghost"
      fullWidth
      onClick={handleSignOut}
      className="text-red-500 border-red-100 hover:bg-red-50"
    >
      <LogOut size={16} className="text-red-500" />
      Sign Out
    </Button>
  )
}
