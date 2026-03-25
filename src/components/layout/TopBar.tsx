'use client'

import Link from 'next/link'
import { Bell, ChevronLeft } from 'lucide-react'
import { cn } from '@/lib/utils'

interface TopBarProps {
  title?: string
  subtitle?: string
  showBack?: boolean
  backHref?: string
  showNotification?: boolean
  className?: string
}

export default function TopBar({
  title = '🇮🇳 Jugaad',
  subtitle = 'Aapka sarkari kaam, aasaan',
  showBack = false,
  backHref = '/dashboard',
  showNotification = true,
  className,
}: TopBarProps) {
  return (
    <header
      className={cn(
        'sticky top-0 z-40 bg-saffron-500 px-5 py-4',
        className
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {showBack && (
            <Link href={backHref} className="text-white/90 hover:text-white mr-1">
              <ChevronLeft size={22} />
            </Link>
          )}
          <div>
            <h1
              className={cn(
                'font-baloo font-700 text-white leading-tight',
                showBack ? 'text-lg' : 'text-xl'
              )}
            >
              {title}
            </h1>
            {subtitle && !showBack && (
              <p className="text-white/80 text-xs font-noto mt-0.5">{subtitle}</p>
            )}
          </div>
        </div>

        {showNotification && (
          <Link
            href="/dashboard/alerts"
            className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
          >
            <Bell size={18} className="text-white" />
          </Link>
        )}
      </div>
    </header>
  )
}
