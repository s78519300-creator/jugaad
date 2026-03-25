import TopBar from '@/components/layout/TopBar'
import Button from '@/components/ui/Button'
import Link from 'next/link'

const eligibleSchemes = [
  {
    emoji: '🌾',
    title: 'PM Kisan Samman Nidhi',
    status: 'Fully eligible',
    amount: '₹6,000/year',
    note: 'Next installment: April 2025 • Aadhaar se linked hona chahiye',
    color: 'green',
    applyUrl: 'https://pmkisan.gov.in',
  },
  {
    emoji: '🏥',
    title: 'Ayushman Bharat PM-JAY',
    status: 'Eligible',
    amount: '₹5,00,000/yr',
    note: 'Family health insurance • Cashless at 1,500+ hospitals',
    color: 'blue',
    applyUrl: 'https://pmjay.gov.in',
  },
  {
    emoji: '🏠',
    title: 'PM Awas Yojana',
    status: 'Likely eligible',
    amount: '₹2,67,000',
    note: 'Income certificate required to confirm eligibility',
    color: 'amber',
    applyUrl: 'https://pmaymis.gov.in',
  },
]

const colorMap = {
  green: {
    bg: 'bg-green-50',
    border: 'border-green-200',
    icon: 'bg-india-green',
    amount: 'text-india-green',
    btn: 'bg-india-green',
    note: 'text-green-700',
  },
  blue: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    icon: 'bg-blue-600',
    amount: 'text-blue-700',
    btn: 'bg-blue-600',
    note: 'text-blue-700',
  },
  amber: {
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    icon: 'bg-amber-500',
    amount: 'text-amber-700',
    btn: 'bg-amber-500',
    note: 'text-amber-700',
  },
}

export default function SchemeResultsPage() {
  return (
    <div>
      <TopBar
        title="Your Schemes"
        subtitle=""
        showBack
        backHref="/dashboard/schemes/check"
        showNotification={false}
      />

      <div className="px-4 pt-4 pb-6 space-y-4 animate-fade-in-up">

        {/* Result summary */}
        <div className="bg-india-green-light border border-green-200 rounded-2xl p-5 text-center">
          <div className="text-3xl font-800 text-india-green font-baloo">
            12 schemes milein!
          </div>
          <div className="text-sm text-green-700 font-noto mt-1">
            Total potential benefit:{' '}
            <span className="font-700">₹4,17,000+</span>
          </div>
        </div>

        {/* Scheme result cards */}
        <div className="space-y-4">
          {eligibleSchemes.map((scheme) => {
            const c = colorMap[scheme.color as keyof typeof colorMap]
            return (
              <div
                key={scheme.title}
                className={`${c.bg} border ${c.border} rounded-2xl p-4`}
              >
                <div className="flex gap-3 items-start mb-3">
                  <div
                    className={`w-11 h-11 ${c.icon} rounded-xl flex items-center justify-center text-xl flex-shrink-0`}
                  >
                    {scheme.emoji}
                  </div>
                  <div>
                    <h4 className="text-sm font-700 font-baloo text-stone-900">
                      {scheme.title}
                    </h4>
                    <p className="text-xs font-noto text-green-600 mt-0.5">
                      ✅ {scheme.status}
                    </p>
                  </div>
                </div>

                <div className={`text-2xl font-800 font-baloo ${c.amount} mb-1`}>
                  {scheme.amount}
                </div>
                <p className={`text-xs font-noto ${c.note} mb-3 leading-relaxed`}>
                  {scheme.note}
                </p>

                <a
                  href={scheme.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${c.btn} text-white text-xs font-700 font-baloo px-4 py-2.5 rounded-xl w-full flex items-center justify-center`}
                >
                  Apply Now →
                </a>
              </div>
            )
          })}
        </div>

        {/* Partial eligibility banner */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
          <p className="text-sm font-700 text-amber-900 font-baloo">
            ⚠️ 3 more schemes need additional docs
          </p>
          <p className="text-xs text-amber-700 font-noto mt-1">
            Income certificate, caste certificate required
          </p>
        </div>

        <Link href="/dashboard/tasks">
          <Button variant="secondary" fullWidth>
            📋 Get Documents Guide
          </Button>
        </Link>

      </div>
    </div>
  )
}
