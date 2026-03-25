'use client'

import { useState } from 'react'
import TopBar from '@/components/layout/TopBar'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { useRouter } from 'next/navigation'

const states = [
  'Andhra Pradesh','Assam','Bihar','Delhi','Gujarat','Haryana','Himachal Pradesh',
  'Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur',
  'Meghalaya','Odisha','Punjab','Rajasthan','Tamil Nadu','Telangana',
  'Uttar Pradesh','Uttarakhand','West Bengal',
]

const incomeRanges = [
  'Below ₹1 Lakh', '₹1L – ₹3L', '₹3L – ₹6L', '₹6L – ₹10L', 'Above ₹10L',
]

type Pill = { label: string; value: string }

const categories: Pill[] = [
  { label: 'General', value: 'general' },
  { label: 'SC', value: 'sc' },
  { label: 'ST', value: 'st' },
  { label: 'OBC', value: 'obc' },
  { label: 'Minority', value: 'minority' },
]

const occupations: Pill[] = [
  { label: 'Farmer 👨‍🌾', value: 'farmer' },
  { label: 'Student 🎓', value: 'student' },
  { label: 'Salaried 💼', value: 'salaried' },
  { label: 'Business 🏪', value: 'business' },
  { label: 'Unemployed', value: 'unemployed' },
  { label: 'Self-employed', value: 'self_employed' },
]

const genders: Pill[] = [
  { label: 'Male', value: 'male' },
  { label: 'Female', value: 'female' },
  { label: 'Other', value: 'other' },
]

function PillGroup({
  options,
  selected,
  multi = false,
  onChange,
}: {
  options: Pill[]
  selected: string | string[]
  multi?: boolean
  onChange: (val: string | string[]) => void
}) {
  function toggle(val: string) {
    if (multi) {
      const arr = selected as string[]
      onChange(arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val])
    } else {
      onChange(val)
    }
  }

  function isSelected(val: string) {
    return multi ? (selected as string[]).includes(val) : selected === val
  }

  return (
    <div className="flex flex-wrap gap-2">
      {options.map(({ label, value }) => (
        <button
          key={value}
          type="button"
          onClick={() => toggle(value)}
          className={`px-4 py-2 rounded-full border text-sm font-600 font-baloo transition-all ${
            isSelected(value)
              ? 'bg-saffron-light border-saffron-500 text-saffron-600'
              : 'bg-white border-stone-200 text-stone-600 hover:border-stone-300'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export default function EligibilityCheckPage() {
  const router = useRouter()
  const [state, setState] = useState('')
  const [category, setCategory] = useState('general')
  const [income, setIncome] = useState('')
  const [occupation, setOccupation] = useState('salaried')
  const [gender, setGender] = useState('male')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // In production: POST /api/schemes/find with these values
    // For now route to results page
    router.push('/dashboard/schemes/results')
  }

  return (
    <div>
      <TopBar
        title="Eligibility Check"
        subtitle=""
        showBack
        backHref="/dashboard/schemes"
        showNotification={false}
      />

      <div className="px-4 pt-4 pb-6 animate-fade-in-up">
        <Card variant="saffron" className="mb-5">
          <p className="text-sm font-600 font-baloo text-saffron-700">
            🎯 Apni details bharein — hum batayenge aap kin-kin schemes ke liye eligible hain
          </p>
        </Card>

        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="block text-sm font-600 font-baloo text-stone-800 mb-2">
              State / राज्य
            </label>
            <select
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 font-noto text-sm text-stone-900 outline-none focus:border-saffron-500 focus:ring-2 focus:ring-saffron-500/20"
              required
            >
              <option value="">Select your state</option>
              {states.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-600 font-baloo text-stone-800 mb-2">
              Category / वर्ग
            </label>
            <PillGroup
              options={categories}
              selected={category}
              onChange={(v) => setCategory(v as string)}
            />
          </div>

          <div>
            <label className="block text-sm font-600 font-baloo text-stone-800 mb-2">
              Annual Income / सालाना आय
            </label>
            <select
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 font-noto text-sm text-stone-900 outline-none focus:border-saffron-500 focus:ring-2 focus:ring-saffron-500/20"
              required
            >
              <option value="">Select income range</option>
              {incomeRanges.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-600 font-baloo text-stone-800 mb-2">
              Occupation / पेशा
            </label>
            <PillGroup
              options={occupations}
              selected={occupation}
              onChange={(v) => setOccupation(v as string)}
            />
          </div>

          <div>
            <label className="block text-sm font-600 font-baloo text-stone-800 mb-2">
              Gender / लिंग
            </label>
            <PillGroup
              options={genders}
              selected={gender}
              onChange={(v) => setGender(v as string)}
            />
          </div>

          <Button type="submit" fullWidth size="lg">
            🔍 Find My Schemes
          </Button>
        </form>
      </div>
    </div>
  )
}
