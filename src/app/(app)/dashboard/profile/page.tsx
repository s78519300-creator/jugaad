import { createServerClient } from '@/lib/supabase/server'
import TopBar from '@/components/layout/TopBar'
import SignOutButton from './SignOutButton'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

const menuSections = [
  {
    title: 'My Activity',
    items: [
      { emoji: '📋', label: 'Saved Schemes', href: '/dashboard/schemes' },
      { emoji: '📄', label: 'Generated Documents', href: '/dashboard/documents' },
      { emoji: '⏰', label: 'Document Reminders', href: '/dashboard/alerts' },
    ],
  },
  {
    title: 'Settings',
    items: [
      { emoji: '🌐', label: 'Language Settings', href: '#' },
      { emoji: '🔔', label: 'Notifications', href: '#' },
      { emoji: '👤', label: 'Edit Profile', href: '#' },
    ],
  },
  {
    title: 'Support',
    items: [
      { emoji: '⭐', label: 'Rate Jugaad', href: '#' },
      { emoji: '📤', label: 'Share with Friends', href: '#' },
      { emoji: '🆘', label: 'Help & Support', href: '#' },
      { emoji: '📖', label: 'Privacy Policy', href: '#' },
    ],
  },
]

export default async function ProfilePage() {
  const supabase = createServerClient()
  const { data: { user } } = await supabase.auth.getUser()

  const name = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User'
  const initials = name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)
  const email = user?.email || ''

  return (
    <div>
      <TopBar title="Profile" subtitle="" showBack backHref="/dashboard" showNotification={false} />

      <div className="animate-fade-in-up">
        {/* Profile header */}
        <div className="bg-saffron-500 px-5 pt-5 pb-8 text-center">
          <div className="w-16 h-16 rounded-full bg-white/25 flex items-center justify-center text-white text-2xl font-800 font-baloo mx-auto mb-3">
            {initials}
          </div>
          <h2 className="text-lg font-700 font-baloo text-white">{name}</h2>
          <p className="text-white/70 text-xs font-noto mt-1">{email}</p>
        </div>

        {/* Stats strip */}
        <div className="mx-4 -mt-4 grid grid-cols-3 gap-2 mb-2">
          {[
            { num: '0', label: 'Schemes saved' },
            { num: '0', label: 'Docs made' },
            { num: '0', label: 'Reminders' },
          ].map(({ num, label }) => (
            <div
              key={label}
              className="bg-white border border-stone-200 rounded-xl py-3 text-center shadow-sm"
            >
              <div className="text-lg font-800 text-saffron-500 font-baloo">{num}</div>
              <div className="text-[10px] text-stone-400 font-noto mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        {/* Menu sections */}
        <div className="px-4 pt-3 pb-4 space-y-5">
          {menuSections.map((section) => (
            <div key={section.title}>
              <p className="text-xs text-stone-400 font-noto font-500 uppercase tracking-wider mb-2 px-1">
                {section.title}
              </p>
              <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
                {section.items.map((item, i) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`flex items-center gap-3 px-4 py-3.5 hover:bg-stone-50 transition-colors ${
                      i < section.items.length - 1 ? 'border-b border-stone-100' : ''
                    }`}
                  >
                    <div className="w-9 h-9 bg-stone-50 rounded-xl flex items-center justify-center text-lg flex-shrink-0">
                      {item.emoji}
                    </div>
                    <span className="text-sm font-600 font-baloo text-stone-800 flex-1">
                      {item.label}
                    </span>
                    <ChevronRight size={16} className="text-stone-300" />
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <SignOutButton />

          <p className="text-center text-xs text-stone-300 font-noto pt-2">
            Jugaad v1.0.0 • Made with ❤️ for India
          </p>
        </div>
      </div>
    </div>
  )
}
