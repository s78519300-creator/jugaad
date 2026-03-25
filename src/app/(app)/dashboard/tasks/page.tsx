import TopBar from '@/components/layout/TopBar'
import Link from 'next/link'
import { ChevronRight, Search } from 'lucide-react'

const tasks = [
  {
    slug: 'aadhaar-update',
    emoji: '🪪',
    bg: 'bg-blue-50',
    title: 'Aadhaar Update / Correction',
    meta: '4 steps • 15 min • Free',
  },
  {
    slug: 'ration-card',
    emoji: '📗',
    bg: 'bg-purple-50',
    title: 'Ration Card Apply / Update',
    meta: '6 steps • Online + offline • Free',
  },
  {
    slug: 'driving-license-renewal',
    emoji: '🏍️',
    bg: 'bg-green-50',
    title: 'Driving License Renewal',
    meta: '5 steps • Online • ₹200 fee',
  },
  {
    slug: 'pan-aadhaar-link',
    emoji: '💳',
    bg: 'bg-amber-50',
    title: 'PAN – Aadhaar Link',
    meta: '3 steps • Online • ₹1,000 fine if missed',
  },
  {
    slug: 'income-certificate',
    emoji: '🏠',
    bg: 'bg-pink-50',
    title: 'Income Certificate Apply',
    meta: '5 steps • SDM Office • Free',
  },
  {
    slug: 'passport-fresh',
    emoji: '✈️',
    bg: 'bg-indigo-50',
    title: 'Passport Apply (Fresh)',
    meta: '7 steps • Passport Seva Kendra • ₹1,500',
  },
  {
    slug: 'caste-certificate',
    emoji: '🎓',
    bg: 'bg-teal-50',
    title: 'Caste Certificate Apply',
    meta: '4 steps • Tehsil Office • Free',
  },
  {
    slug: 'voter-id',
    emoji: '🗳️',
    bg: 'bg-orange-50',
    title: 'Voter ID Card Apply',
    meta: '3 steps • Online • Free',
  },
  {
    slug: 'birth-certificate',
    emoji: '👶',
    bg: 'bg-yellow-50',
    title: 'Birth Certificate Apply',
    meta: '4 steps • Municipal office • ₹50',
  },
  {
    slug: 'puc-certificate',
    emoji: '🚗',
    bg: 'bg-stone-100',
    title: 'PUC Certificate Renew',
    meta: '2 steps • PUC Center • ₹60',
  },
]

export default function TasksPage() {
  return (
    <div>
      <TopBar
        title="Sarkari Kaam Guide"
        subtitle=""
        showBack
        backHref="/dashboard"
        showNotification={false}
      />

      <div className="px-4 pt-4 pb-6 space-y-4 animate-fade-in-up">

        {/* Search */}
        <div className="flex items-center gap-3 bg-white border border-stone-200 rounded-xl px-4 py-3">
          <Search size={18} className="text-stone-400 flex-shrink-0" />
          <span className="text-stone-400 text-sm font-noto">Search task...</span>
        </div>

        {/* Section heading */}
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-700 font-baloo text-stone-900">
            Most Common Tasks
          </h3>
          <span className="text-xs bg-orange-50 text-orange-500 font-700 font-baloo px-2 py-0.5 rounded-full">
            🔥 Popular
          </span>
        </div>

        {/* Task list */}
        <div className="space-y-2.5">
          {tasks.map((task) => (
            <Link key={task.slug} href={`/dashboard/tasks/${task.slug}`}>
              <div className="bg-white border border-stone-200 rounded-2xl px-4 py-3.5 flex items-center gap-3 hover:border-saffron-300 transition-colors active:scale-[0.99]">
                <div
                  className={`w-11 h-11 ${task.bg} rounded-xl flex items-center justify-center text-xl flex-shrink-0`}
                >
                  {task.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-700 font-baloo text-stone-900">
                    {task.title}
                  </h4>
                  <p className="text-xs text-stone-400 font-noto mt-0.5">{task.meta}</p>
                </div>
                <ChevronRight size={18} className="text-stone-300 flex-shrink-0" />
              </div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  )
}
