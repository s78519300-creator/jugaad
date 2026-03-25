'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, IndianRupee, Landmark, FileText, User } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/dashboard',           label: 'Home',    icon: Home },
  { href: '/dashboard/schemes',   label: 'Schemes', icon: IndianRupee },
  { href: '/dashboard/tasks',     label: 'Tasks',   icon: Landmark },
  { href: '/dashboard/documents', label: 'Docs',    icon: FileText },
  { href: '/dashboard/profile',   label: 'Profile', icon: User },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-50 bg-white border-t border-stone-200">
      <div className="grid grid-cols-5 pb-safe">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + '/')

          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex flex-col items-center justify-center gap-1 py-2 px-1',
                'text-xs font-medium font-baloo transition-colors',
                active
                  ? 'text-saffron-500'
                  : 'text-stone-400 hover:text-stone-600'
              )}
            >
              <Icon
                size={20}
                strokeWidth={active ? 2.5 : 1.8}
                className={cn(active ? 'text-saffron-500' : 'text-stone-400')}
              />
              <span>{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
