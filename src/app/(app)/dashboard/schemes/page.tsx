import TopBar from '@/components/layout/TopBar'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Link from 'next/link'
import { Search, ArrowRight } from 'lucide-react'

const filters = ['All', 'Agriculture', 'Women', 'Students', 'Business', 'Health', 'Housing']

const schemes = [
  {
    id: '1',
    badge: 'Farmers',
    badgeVariant: 'amber' as const,
    title: 'PM Kisan Samman Nidhi',
    desc: 'Small & marginal farmers ko ₹6,000/year — 3 installments mein seedha account mein',
    amount: '₹6,000/yr',
    label: 'Annual benefit',
    ministry: 'Agriculture Ministry',
  },
  {
    id: '2',
    badge: 'Housing',
    badgeVariant: 'green' as const,
    title: 'PM Awas Yojana (Urban)',
    desc: 'EWS/LIG families ke liye home loan interest subsidy',
    amount: '₹2,67,000',
    label: 'Interest subsidy',
    ministry: 'Housing Ministry',
  },
  {
    id: '3',
    badge: 'Students',
    badgeVariant: 'blue' as const,
    title: 'National Scholarship Portal',
    desc: '50+ central scholarships — SC/ST/OBC/Minority/Merit students ke liye',
    amount: '₹75,000',
    label: 'Up to per year',
    ministry: 'Education Ministry',
  },
  {
    id: '4',
    badge: 'Health',
    badgeVariant: 'green' as const,
    title: 'Ayushman Bharat PM-JAY',
    desc: '₹5 lakh/family/year health insurance — 1,500+ hospitals mein cashless',
    amount: '₹5,00,000',
    label: 'Health cover',
    ministry: 'Health Ministry',
  },
  {
    id: '5',
    badge: 'Women',
    badgeVariant: 'saffron' as const,
    title: 'PM Ujjwala Yojana',
    desc: 'BPL families ki women ko free LPG connection + subsidy',
    amount: '₹1,600',
    label: 'Free cylinder + connection',
    ministry: 'Petroleum Ministry',
  },
  {
    id: '6',
    badge: 'Business',
    badgeVariant: 'amber' as const,
    title: 'PM Mudra Yojana',
    desc: 'Small businesses ko ₹10L tak collateral-free loan — teen categories',
    amount: '₹10,00,000',
    label: 'Max loan amount',
    ministry: 'Finance Ministry',
  },
]

export default function SchemesPage() {
  return (
    <div>
      <TopBar
        title="Scheme Finder"
        subtitle=""
        showBack
        backHref="/dashboard"
        showNotification={false}
      />

      <div className="px-4 pt-4 pb-6 space-y-4 animate-fade-in-up">

        {/* Search bar */}
        <div className="flex items-center gap-3 bg-white border border-stone-200 rounded-xl px-4 py-3">
          <Search size={18} className="text-stone-400 flex-shrink-0" />
          <span className="text-stone-400 text-sm font-noto">Search scheme by name...</span>
        </div>

        {/* Eligibility CTA */}
        <Link href="/dashboard/schemes/check">
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center gap-3">
            <span className="text-2xl">🎯</span>
            <div className="flex-1">
              <p className="text-sm font-700 text-amber-900 font-baloo">
                Apni details fill karein
              </p>
              <p className="text-xs text-amber-700 font-noto mt-0.5">
                Dekhein kitni schemes ke liye eligible hain →
              </p>
            </div>
            <ArrowRight size={16} className="text-amber-600 flex-shrink-0" />
          </div>
        </Link>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4">
          {filters.map((filter, i) => (
            <button
              key={filter}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-600 font-baloo border transition-all ${
                i === 0
                  ? 'bg-saffron-500 text-white border-saffron-500'
                  : 'bg-white text-stone-600 border-stone-200 hover:border-saffron-300'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Count */}
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-700 font-baloo text-stone-900">
            All Schemes
          </h3>
          <span className="text-xs text-stone-400 font-noto">847 total</span>
        </div>

        {/* Scheme cards */}
        <div className="space-y-3">
          {schemes.map((scheme) => (
            <Card key={scheme.id} className="hover:border-saffron-200 transition-colors cursor-pointer">
              <Badge variant={scheme.badgeVariant} className="mb-2">
                {scheme.badge}
              </Badge>
              <h4 className="text-sm font-700 font-baloo text-stone-900 mb-1">
                {scheme.title}
              </h4>
              <p className="text-xs text-stone-500 font-noto leading-relaxed mb-3">
                {scheme.desc}
              </p>
              <p className="text-[11px] text-stone-400 font-noto mb-3">
                {scheme.ministry}
              </p>
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-xl font-800 text-saffron-500 font-baloo">
                    {scheme.amount}
                  </div>
                  <div className="text-[11px] text-stone-400 font-noto">{scheme.label}</div>
                </div>
                <button className="bg-saffron-500 text-white text-xs font-700 font-baloo px-4 py-2 rounded-full active:scale-95 transition-transform">
                  Apply →
                </button>
              </div>
            </Card>
          ))}
        </div>

      </div>
    </div>
  )
}
