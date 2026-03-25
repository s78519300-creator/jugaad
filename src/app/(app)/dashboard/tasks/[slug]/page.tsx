import TopBar from '@/components/layout/TopBar'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { notFound } from 'next/navigation'

// In production this comes from Supabase
const taskData: Record<string, {
  emoji: string
  title: string
  fee: string
  time: string
  mode: string
  docs: string[]
  steps: { title: string; desc: string; url?: string }[]
  tip?: string
}> = {
  'aadhaar-update': {
    emoji: '🪪',
    title: 'Aadhaar Update / Correction',
    fee: 'Free (address update)',
    time: '15 minutes',
    mode: 'Online',
    docs: ['Any government ID proof', 'Address proof', 'Registered mobile number', 'Old Aadhaar card'],
    steps: [
      {
        title: 'myaadhaar.uidai.gov.in kholen',
        desc: 'Login with your Aadhaar number + OTP on registered mobile',
        url: 'https://myaadhaar.uidai.gov.in',
      },
      {
        title: '"Update Aadhaar Online" par click karein',
        desc: 'Select what you want to update: Address / Name / Date of Birth / Mobile',
      },
      {
        title: 'Document upload karein',
        desc: 'Clear photo/scan of address proof — max 2MB, JPG or PDF format only',
      },
      {
        title: 'URN number save karein',
        desc: 'Update Request Number (URN) se track kar sakte ho — 5–7 working days mein update ho jayega',
      },
    ],
    tip: 'Biometric update ke liye Aadhaar Seva Kendra physically jana padega',
  },
  'pan-aadhaar-link': {
    emoji: '💳',
    title: 'PAN – Aadhaar Link',
    fee: '₹1,000 (penalty fee)',
    time: '5 minutes',
    mode: 'Online',
    docs: ['PAN card number', 'Aadhaar number', 'Registered mobile number'],
    steps: [
      {
        title: 'incometax.gov.in par jayein',
        desc: 'Home page pe "Link Aadhaar" option milega without login',
        url: 'https://www.incometax.gov.in',
      },
      {
        title: 'PAN aur Aadhaar number enter karein',
        desc: 'Exactly as printed on your cards — spelling must match',
      },
      {
        title: '₹1,000 penalty pay karein',
        desc: 'NSDL portal pe challan no. 280 se payment karo (net banking / UPI / debit card)',
      },
      {
        title: 'OTP verify karein',
        desc: 'Aadhaar registered mobile pe OTP aayega — enter karke submit karein',
      },
      {
        title: 'Confirmation check karein',
        desc: '"Link Aadhaar Status" se verify karo — usually 5-7 days mein linked ho jaata hai',
      },
    ],
    tip: 'Deadline cross ho gayi hai — link karo warna PAN deactivate ho jayega!',
  },
  'driving-license-renewal': {
    emoji: '🏍️',
    title: 'Driving License Renewal',
    fee: '₹200',
    time: '20 minutes online',
    mode: 'Online',
    docs: ['Existing DL', 'Aadhaar/Passport (address proof)', 'Passport size photo', 'Medical certificate (if 40+ years)'],
    steps: [
      {
        title: 'parivahan.gov.in par jayein',
        desc: 'Services > Driving License Related Services select karein',
        url: 'https://parivahan.gov.in',
      },
      {
        title: 'State select karein',
        desc: 'Apna state choose karein jahan se DL issued tha',
      },
      {
        title: '"Apply for Renewal of DL" select karein',
        desc: 'DL number enter karein aur details verify karein',
      },
      {
        title: 'Documents upload karein',
        desc: 'Address proof + photo — JPG format, max 200KB each',
      },
      {
        title: 'Fee pay karein aur appointment book karein',
        desc: '₹200 pay karo online. Slot booking optional — most RTOs walk-in accept karte hain',
      },
    ],
    tip: 'Grace period 30 days hai expiry ke baad — uske baad double fine lagta hai',
  },
}

export default function TaskDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const task = taskData[params.slug]

  if (!task) {
    notFound()
  }

  return (
    <div>
      <TopBar
        title={task.title}
        subtitle=""
        showBack
        backHref="/dashboard/tasks"
        showNotification={false}
      />

      <div className="px-4 pt-4 pb-6 space-y-5 animate-fade-in-up">

        {/* Info strip */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex gap-3 items-center">
          <span className="text-3xl">{task.emoji}</span>
          <div>
            <p className="text-sm font-700 font-baloo text-blue-900">{task.title}</p>
            <div className="flex gap-3 mt-1">
              <span className="text-xs text-blue-700 font-noto">🕐 {task.time}</span>
              <span className="text-xs text-blue-700 font-noto">💰 {task.fee}</span>
              <span className="text-xs text-blue-700 font-noto">💻 {task.mode}</span>
            </div>
          </div>
        </div>

        {/* Documents needed */}
        <div>
          <h3 className="text-sm font-700 font-baloo text-stone-900 mb-3">
            Kya documents chahiye?
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {task.docs.map((doc) => (
              <div
                key={doc}
                className="bg-stone-50 border border-stone-200 rounded-xl p-3 text-xs font-noto text-stone-700 flex items-start gap-2"
              >
                <span className="text-india-green flex-shrink-0">✅</span>
                {doc}
              </div>
            ))}
          </div>
        </div>

        {/* Steps */}
        <div>
          <h3 className="text-sm font-700 font-baloo text-stone-900 mb-3">
            Step-by-Step Guide
          </h3>
          <div className="space-y-0">
            {task.steps.map((step, i) => (
              <div key={i} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-7 h-7 rounded-full bg-saffron-500 text-white flex items-center justify-center text-xs font-700 font-baloo flex-shrink-0">
                    {i + 1}
                  </div>
                  {i < task.steps.length - 1 && (
                    <div className="w-px flex-1 bg-stone-200 my-1" />
                  )}
                </div>
                <div className="pb-5">
                  <h4 className="text-sm font-700 font-baloo text-stone-900">
                    {step.title}
                  </h4>
                  <p className="text-xs text-stone-500 font-noto mt-1 leading-relaxed">
                    {step.desc}
                  </p>
                  {step.url && (
                    <a
                      href={step.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-saffron-500 font-600 font-baloo mt-1 inline-block"
                    >
                      🔗 Open website →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tip */}
        {task.tip && (
          <Card variant="amber">
            <p className="text-xs font-600 font-baloo text-amber-800">
              ⚠️ Important Tip
            </p>
            <p className="text-xs text-amber-700 font-noto mt-1 leading-relaxed">
              {task.tip}
            </p>
          </Card>
        )}

        {task.steps[0]?.url && (
          <a
            href={task.steps[0].url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button fullWidth size="lg">
              🔗 Official Website par Jayein
            </Button>
          </a>
        )}

      </div>
    </div>
  )
}
