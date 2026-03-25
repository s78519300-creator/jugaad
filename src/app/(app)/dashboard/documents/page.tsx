'use client'

import { useState } from 'react'
import TopBar from '@/components/layout/TopBar'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'

const docTypes = [
  { id: 'rti',       emoji: '📋', name: 'RTI Application',        price: 0,   priceLabel: 'Free' },
  { id: 'legal',     emoji: '⚖️', name: 'Legal Notice',           price: 29,  priceLabel: '₹29' },
  { id: 'rent',      emoji: '🏠', name: 'Rent Agreement',         price: 49,  priceLabel: '₹49' },
  { id: 'affidavit', emoji: '👤', name: 'Affidavit',              price: 29,  priceLabel: '₹29' },
  { id: 'consumer',  emoji: '📦', name: 'Consumer Complaint',     price: 0,   priceLabel: 'Free' },
  { id: 'offer',     emoji: '💼', name: 'Offer Letter',           price: 29,  priceLabel: '₹29' },
]

const fields: Record<string, { label: string; placeholder: string }[]> = {
  rti: [
    { label: 'Applicant Full Name', placeholder: 'Your full legal name' },
    { label: 'Public Authority (Department)', placeholder: 'e.g. Municipal Corporation Delhi' },
    { label: 'Information Sought', placeholder: 'Describe exactly what information you need' },
    { label: 'State', placeholder: 'e.g. Delhi' },
  ],
  legal: [
    { label: 'Your Name', placeholder: 'Sender full name' },
    { label: 'Recipient Name', placeholder: 'Person / Company to send notice to' },
    { label: 'Subject / Grievance', placeholder: 'What is the legal issue?' },
    { label: 'Amount Demanded (if any)', placeholder: 'e.g. ₹50,000' },
  ],
  rent: [
    { label: 'Landlord Name', placeholder: 'Full name of owner' },
    { label: 'Tenant Name', placeholder: 'Full name of tenant' },
    { label: 'Property Address', placeholder: 'Complete address of rented property' },
    { label: 'Monthly Rent (₹)', placeholder: 'e.g. 15000' },
    { label: 'Agreement Start Date', placeholder: 'e.g. 1 April 2025' },
  ],
  affidavit: [
    { label: 'Deponent Name', placeholder: 'Person making the affidavit' },
    { label: 'Subject / Purpose', placeholder: 'What is this affidavit for?' },
    { label: 'Statement', placeholder: 'What are you declaring?' },
  ],
  consumer: [
    { label: 'Complainant Name', placeholder: 'Your full name' },
    { label: 'Company / Service Name', placeholder: 'Who are you complaining against?' },
    { label: 'Issue Description', placeholder: 'Describe the problem in detail' },
    { label: 'Amount Involved (₹)', placeholder: 'e.g. 5000' },
  ],
  offer: [
    { label: 'Company Name', placeholder: 'Your company name' },
    { label: 'Candidate Name', placeholder: 'Employee full name' },
    { label: 'Designation', placeholder: 'Job title / role' },
    { label: 'Monthly CTC (₹)', placeholder: 'e.g. 50000' },
    { label: 'Joining Date', placeholder: 'e.g. 1 June 2025' },
  ],
}

export default function DocumentsPage() {
  const [selected, setSelected] = useState('rti')
  const [formValues, setFormValues] = useState<Record<string, string>>({})

  const selectedDoc = docTypes.find((d) => d.id === selected)!
  const currentFields = fields[selected] || []

  function handleFieldChange(label: string, value: string) {
    setFormValues((prev) => ({ ...prev, [label]: value }))
  }

  return (
    <div>
      <TopBar
        title="Document Generator"
        subtitle=""
        showBack
        backHref="/dashboard"
        showNotification={false}
      />

      <div className="px-4 pt-4 pb-6 space-y-5 animate-fade-in-up">

        <Card variant="saffron">
          <p className="text-sm font-700 font-baloo text-saffron-700">
            ✍️ Seconds mein legal documents tayaar karein — vakeel ki zaroorat nahi
          </p>
          <p className="text-xs text-stone-500 font-noto mt-1">
            ₹29 mein download karein • Legally valid formats
          </p>
        </Card>

        {/* Doc type selector */}
        <div>
          <h3 className="text-sm font-700 font-baloo text-stone-900 mb-3">
            Document Type chunein
          </h3>
          <div className="grid grid-cols-2 gap-2.5">
            {docTypes.map((doc) => (
              <button
                key={doc.id}
                onClick={() => setSelected(doc.id)}
                className={`flex flex-col items-center gap-2 p-4 rounded-2xl border text-center transition-all active:scale-95 ${
                  selected === doc.id
                    ? 'bg-saffron-light border-saffron-500'
                    : 'bg-white border-stone-200 hover:border-stone-300'
                }`}
              >
                <span className="text-2xl">{doc.emoji}</span>
                <span className={`text-xs font-700 font-baloo ${selected === doc.id ? 'text-saffron-700' : 'text-stone-700'}`}>
                  {doc.name}
                </span>
                <span className={`text-xs font-noto ${selected === doc.id ? 'text-saffron-600' : 'text-stone-400'}`}>
                  {doc.priceLabel}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="h-px bg-stone-200" />

        {/* Dynamic form */}
        <div>
          <h3 className="text-sm font-700 font-baloo text-stone-900 mb-4">
            {selectedDoc.name} Details
          </h3>
          <div className="space-y-4">
            {currentFields.map((field) => (
              <Input
                key={field.label}
                label={field.label}
                placeholder={field.placeholder}
                value={formValues[field.label] || ''}
                onChange={(e) => handleFieldChange(field.label, e.target.value)}
              />
            ))}
          </div>
        </div>

        <Button fullWidth size="lg" className={selectedDoc.price === 0 ? 'bg-india-green hover:bg-green-700' : ''}>
          {selectedDoc.price === 0
            ? `📥 Generate ${selectedDoc.name} — Free`
            : `💳 Pay ${selectedDoc.priceLabel} & Generate`}
        </Button>

      </div>
    </div>
  )
}
