'use client'

import { useState } from 'react'
import TopBar from '@/components/layout/TopBar'
import Button from '@/components/ui/Button'
import { getDaysUntil, getAlertColor } from '@/lib/utils'

const existingAlerts = [
  {
    id: '1',
    emoji: '🚗',
    docType: 'Driving License',
    label: 'DL No: MH01-2019-****987',
    expiryDate: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0],
  },
  {
    id: '2',
    emoji: '🏥',
    docType: 'Health Insurance',
    label: 'Star Health Individual',
    expiryDate: new Date(Date.now() + 18 * 86400000).toISOString().split('T')[0],
  },
  {
    id: '3',
    emoji: '🚙',
    docType: 'Vehicle Insurance',
    label: 'Vehicle: MH 12 AB 1234',
    expiryDate: new Date(Date.now() + 24 * 86400000).toISOString().split('T')[0],
  },
  {
    id: '4',
    emoji: '✈️',
    docType: 'Passport',
    label: 'Expires: Nov 2028',
    expiryDate: '2028-11-01',
  },
]

const docOptions = [
  'Driving License', 'Passport', 'Vehicle Insurance',
  'Health Insurance', 'PUC Certificate', 'Business License',
  'Ration Card', 'Pan Card', 'Aadhaar',
]

const colorClasses = {
  red:   { bg: 'bg-red-50',   border: 'border-red-200',   days: 'text-red-600',   dot: 'bg-red-400' },
  amber: { bg: 'bg-amber-50', border: 'border-amber-200', days: 'text-amber-600', dot: 'bg-amber-400' },
  green: { bg: 'bg-green-50', border: 'border-green-200', days: 'text-green-600', dot: 'bg-green-400' },
}

export default function AlertsPage() {
  const [docType, setDocType] = useState('')
  const [expiryDate, setExpiryDate] = useState('')
  const [label, setLabel] = useState('')

  return (
    <div>
      <TopBar
        title="Document Reminders"
        subtitle=""
        showBack
        backHref="/dashboard"
        showNotification={false}
      />

      <div className="px-4 pt-4 pb-6 space-y-5 animate-fade-in-up">

        {/* Alert cards */}
        <div>
          <h3 className="text-sm font-700 font-baloo text-stone-900 mb-3">
            Your Documents
          </h3>
          <div className="space-y-2.5">
            {existingAlerts.map((alert) => {
              const days = getDaysUntil(alert.expiryDate)
              const color = getAlertColor(days)
              const c = colorClasses[color]

              return (
                <div
                  key={alert.id}
                  className={`${c.bg} border ${c.border} rounded-2xl px-4 py-3.5 flex items-center gap-3`}
                >
                  <span className="text-2xl flex-shrink-0">{alert.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-700 font-baloo text-stone-900">
                      {alert.docType}
                    </p>
                    <p className="text-xs text-stone-500 font-noto mt-0.5 truncate">
                      {alert.label}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className={`text-sm font-800 font-baloo ${c.days}`}>
                      {days <= 0
                        ? 'EXPIRED'
                        : days === 1
                        ? '1 day'
                        : days < 365
                        ? `${days} days`
                        : `${Math.floor(days / 365)} yrs`}
                    </div>
                    <div className="flex items-center justify-end gap-1 mt-0.5">
                      <div className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
                      <span className="text-[10px] text-stone-400 font-noto">
                        {color === 'red' ? 'Urgent' : color === 'amber' ? 'Soon' : 'Valid'}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="h-px bg-stone-200" />

        {/* Add new reminder */}
        <div>
          <h3 className="text-sm font-700 font-baloo text-stone-900 mb-4">
            Add New Reminder
          </h3>
          <div className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-600 font-baloo text-stone-700">
                Document Type
              </label>
              <select
                value={docType}
                onChange={(e) => setDocType(e.target.value)}
                className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 font-noto text-sm text-stone-900 outline-none focus:border-saffron-500 focus:ring-2 focus:ring-saffron-500/20"
              >
                <option value="">Select document</option>
                {docOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-600 font-baloo text-stone-700">
                Label (optional)
              </label>
              <input
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="e.g. MH 12 AB 1234"
                className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 font-noto text-sm text-stone-900 outline-none focus:border-saffron-500 focus:ring-2 focus:ring-saffron-500/20 placeholder:text-stone-400"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-600 font-baloo text-stone-700">
                Expiry Date
              </label>
              <input
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 font-noto text-sm text-stone-900 outline-none focus:border-saffron-500 focus:ring-2 focus:ring-saffron-500/20"
              />
            </div>

            <Button
              fullWidth
              size="lg"
              className="bg-india-green hover:bg-green-700"
              onClick={() => {
                // In production: save to Supabase user_alerts table
                alert(`Reminder set for ${docType}!`)
              }}
            >
              ⏰ Set Reminder
            </Button>
          </div>
        </div>

      </div>
    </div>
  )
}
