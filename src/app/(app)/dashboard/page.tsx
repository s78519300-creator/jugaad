import { createServerClient } from '@/lib/supabase/server'
import TopBar from '@/components/layout/TopBar'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Link from 'next/link'
import { ChevronRight, ArrowRight } from 'lucide-react'

const quickActions = [
  { href: '/dashboard/schemes', emoji: '💰', label: 'Scheme\nFinder' },
  { href: '/dashboard/tasks',   emoji: '🏛️', label: 'Sarkari\nKaam' },
  { href: '/dashboard/documents', emoji: '📄', label: 'Documents' },
  { href: '/dashboard/rights',  emoji: '⚖️', label: 'Humare\nHaq' },
  { href: '/dashboard/alerts',  emoji: '⏰', label: 'Reminders' },
  { href: '/dashboard/rti',     emoji: '📋', label: 'RTI\nFile' },
  { href: '/dashboard/police',  emoji: '👮', label: 'Police\nHelp' },
  { href: '/dashboard/health',  emoji: '🏥', label: 'Health\nSchemes' },
]

const featuredSchemes = [
  {
    badge: 'Central Govt',
    badgeVariant: 'green' as const,
    title: 'PM Vishwakarma Yojana',
    desc: 'Traditional artisans ko skill training + ₹3L credit',
    amount: '₹3,00,000',
    href: '/dashboard/schemes',
  },
  {
    badge: 'State Scheme',
    badgeVariant: 'blue' as const,
    title: 'Ladli Behna Yojana',
    desc: 'MP की महिलाओं को ₹1,250/month directly bank account mein',
    amount: '₹15,000/yr',
    href: '/dashboard/schemes',
  },
]

export default async function DashboardPage() {
  const supabase = createServerClient()
  const { data: { user } } = await supabase.auth.getUser()

  const firstName = user?.user_metadata?.full_name?.split(' ')[0] || 'there'

  return (
    <div>
      <TopBar />

      <div className="px-4 pt-4 pb-6 space-y-5 animate-fade-in-up">

        {/* Greeting */}
        <div>
          <p className="text-stone-500 text-sm font-noto">
            Namaste, <span className="text-stone-800 font-medium">{firstName}</span> 👋
          </p>
        </div>

        {/* Hero card */}
        <div className="relative bg-saffron-500 rounded-2xl p-5 overflow-hidden">
          {/* Decorative circle */}
          <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-white/10" />
          <div className="absolute -right-2 bottom-3 w-16 h-16 rounded-full bg-white/5" />

          <div className="relative z-10">
            <p className="text-white/80 text-xs font-noto mb-1">
              Potential schemes waiting for you
            </p>
            <h2 className="text-2xl font-800 text-white font-baloo leading-tight">
              ₹3.2L की schemes<br />
              aapka intezaar kar rahi hain
            </h2>
            <p className="text-white/70 text-xs font-noto mt-2 mb-4">
              2 minute mein apni eligibility check karein — bilkul free
            </p>
            <Link
              href="/dashboard/schemes/check"
              className="inline-flex items-center gap-2 bg-white text-saffron-600 rounded-xl px-4 py-2.5 text-sm font-700 font-baloo hover:bg-stone-50 transition-colors"
            >
              Abhi Check Karein <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { num: '847', label: 'Schemes' },
            { num: '200+', label: 'Tasks guided' },
            { num: '4.8★', label: 'Rating' },
          ].map(({ num, label }) => (
            <div
              key={label}
              className="bg-white border border-stone-200 rounded-xl py-3 text-center"
            >
              <div className="text-lg font-800 text-saffron-500 font-baloo">{num}</div>
              <div className="text-xs text-stone-500 font-noto mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="text-base font-700 font-baloo text-stone-900 mb-3">
            Quick Actions
          </h3>
          <div className="grid grid-cols-4 gap-2.5">
            {quickActions.map(({ href, emoji, label }) => (
              <Link
                key={href}
                href={href}
                className="bg-white border border-stone-200 rounded-2xl py-3 px-2 flex flex-col items-center gap-1.5 hover:border-saffron-300 active:scale-95 transition-all"
              >
                <span className="text-2xl leading-none">{emoji}</span>
                <span className="text-[10px] font-600 text-stone-500 font-baloo text-center leading-tight whitespace-pre-line">
                  {label}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Expiry alert banner */}
        <Link href="/dashboard/alerts">
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-center gap-3">
            <span className="text-2xl">🚗</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-700 text-red-700 font-baloo">
                Driving License expires in 3 days!
              </p>
              <p className="text-xs text-red-500 font-noto mt-0.5">
                Tap to see all document reminders
              </p>
            </div>
            <ChevronRight size={18} className="text-red-400 flex-shrink-0" />
          </div>
        </Link>

        {/* Featured Schemes */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-700 font-baloo text-stone-900">
              Recently Added
            </h3>
            <Link
              href="/dashboard/schemes"
              className="text-xs text-saffron-500 font-600 font-baloo"
            >
              See all
            </Link>
          </div>

          <div className="space-y-3">
            {featuredSchemes.map((scheme) => (
              <Link key={scheme.title} href={scheme.href}>
                <Card className="hover:border-saffron-200 transition-colors">
                  <Badge variant={scheme.badgeVariant} className="mb-2">
                    {scheme.badge}
                  </Badge>
                  <h4 className="text-sm font-700 font-baloo text-stone-900 mb-1">
                    {scheme.title}
                  </h4>
                  <p className="text-xs text-stone-500 font-noto leading-relaxed mb-3">
                    {scheme.desc}
                  </p>
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="text-xl font-800 text-saffron-500 font-baloo">
                        {scheme.amount}
                      </div>
                      <div className="text-xs text-stone-400 font-noto">Max benefit</div>
                    </div>
                    <span className="bg-saffron-500 text-white text-xs font-700 font-baloo px-4 py-1.5 rounded-full">
                      Check →
                    </span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Rights quick access */}
        <Link href="/dashboard/rights">
          <div className="bg-stone-900 rounded-2xl p-5 flex items-center gap-4">
            <span className="text-3xl">⚖️</span>
            <div>
              <h4 className="text-white font-700 font-baloo text-sm">
                Know Your Rights
              </h4>
              <p className="text-stone-400 text-xs font-noto mt-0.5">
                Police stopped you? Landlord threatening? Know the law.
              </p>
            </div>
            <ChevronRight size={18} className="text-stone-500 ml-auto flex-shrink-0" />
          </div>
        </Link>

      </div>
    </div>
  )
}
