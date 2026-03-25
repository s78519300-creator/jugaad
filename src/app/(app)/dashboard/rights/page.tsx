import TopBar from '@/components/layout/TopBar'
import { Search } from 'lucide-react'

const rightsData = [
  {
    category: '👮 Police se Rights',
    items: [
      {
        title: 'Arrest ke time aapke rights',
        body: 'Police bina warrant arrest kar sakti hai, lekin reason batana zaroori hai. 24 ghante mein magistrate ke saamne present karna hoga. Aapko lawyer ka right hai.',
      },
      {
        title: 'FIR darj karane ka adhikar',
        body: 'Police FIR lene se mana nahi kar sakti. Refuse karein toh SP ko application dein ya online Zero FIR darj karein — kisi bhi police station mein.',
      },
      {
        title: 'Interrogation ke dauran rights',
        body: 'Aap apne khilaf koi baat kahne ke liye majboor nahi hain. Lawyer ki maang karen — yeh constitutional right hai.',
      },
    ],
  },
  {
    category: '🏠 Tenant Rights',
    items: [
      {
        title: 'Landlord bina notice nahi nikal sakta',
        body: 'Agreement ke bina 15 din ka notice mandatory hai. Without notice eviction illegal hai — Rent Controller ko complaint de sakte hain.',
      },
      {
        title: 'Security deposit wapas milna chahiye',
        body: 'Vacate karne ke 30 days mein deposit wapas dena landlord ki legal duty hai. Na de toh consumer court ya civil court ja sakte hain.',
      },
      {
        title: 'Essential services band nahi kar sakta',
        body: 'Bijli, paani jaisi zaroori services rent dispute pe band karna illegal hai. FIR darj kar sakte hain.',
      },
    ],
  },
  {
    category: '💼 Worker Rights',
    items: [
      {
        title: 'Salary withhold nahi kar sakta employer',
        body: 'Last working day ke 2 din mein salary deni hogi. Na dein toh Labour Commissioner ko complaint karein ya Labour Court ja sakte hain.',
      },
      {
        title: 'PF deduction ka hisaab maangein',
        body: 'EPFO portal par passbook check karein. Employer ka contribution missing hai toh EPFO helpline 1800-118-005 par complaint karein.',
      },
      {
        title: 'Harassment / discrimination pe action',
        body: 'Workplace harassment illegal hai. HR complaint ke baad POSH committee ya Labour Dept ko report karein.',
      },
    ],
  },
  {
    category: '🛒 Consumer Rights',
    items: [
      {
        title: 'Defective product return karne ka right',
        body: 'Consumer Protection Act 2019 ke under defective product replace ya refund lene ka poora right hai. National Consumer Helpline: 1915.',
      },
      {
        title: 'Hidden charges nahi le sakta merchant',
        body: 'MRP se zyada charge illegal hai. Overpricing ki complaint Consumer Forum mein de sakte hain — maximum ₹20L case mein.',
      },
    ],
  },
  {
    category: '🏥 Health Rights',
    items: [
      {
        title: 'Emergency treatment refuse nahi kar sakta hospital',
        body: 'Koi bhi hospital, private ya government, emergency mein treatment se mana nahi kar sakta — payment baad mein. SC ruling 2011.',
      },
    ],
  },
]

export default function RightsPage() {
  return (
    <div>
      <TopBar
        title="Humare Haq"
        subtitle=""
        showBack
        backHref="/dashboard"
        showNotification={false}
      />

      <div className="px-4 pt-4 pb-6 space-y-5 animate-fade-in-up">

        <div className="flex items-center gap-3 bg-white border border-stone-200 rounded-xl px-4 py-3">
          <Search size={18} className="text-stone-400 flex-shrink-0" />
          <span className="text-stone-400 text-sm font-noto">Apna situation search karein...</span>
        </div>

        {rightsData.map((section) => (
          <div key={section.category}>
            <h3 className="text-sm font-700 font-baloo text-stone-900 mb-2.5 pl-3 border-l-[3px] border-saffron-500">
              {section.category}
            </h3>
            <div className="space-y-2">
              {section.items.map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-stone-200 rounded-2xl p-4 hover:border-saffron-200 transition-colors cursor-pointer"
                >
                  <h4 className="text-sm font-700 font-baloo text-stone-900 mb-1.5">
                    {item.title}
                  </h4>
                  <p className="text-xs text-stone-500 font-noto leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Helplines */}
        <div className="bg-stone-900 rounded-2xl p-5">
          <h3 className="text-white font-700 font-baloo text-sm mb-3">
            📞 Important Helplines
          </h3>
          {[
            { label: 'Police Emergency', number: '100' },
            { label: 'Consumer Helpline', number: '1915' },
            { label: 'Labour Helpline', number: '14434' },
            { label: 'Women Helpline', number: '181' },
            { label: 'EPFO Helpline', number: '1800-118-005' },
          ].map(({ label, number }) => (
            <div key={label} className="flex justify-between items-center py-2 border-b border-stone-800 last:border-0">
              <span className="text-stone-400 text-xs font-noto">{label}</span>
              <a
                href={`tel:${number}`}
                className="text-saffron-400 text-sm font-700 font-baloo"
              >
                {number}
              </a>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}
