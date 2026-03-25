import LoginForm from './LoginForm'
import Link from 'next/link'

export default function LoginPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Top saffron banner */}
      <div className="bg-saffron-500 px-6 pt-16 pb-10 text-center">
        <div className="text-5xl mb-3">🇮🇳</div>
        <h1 className="text-3xl font-800 text-white font-baloo">Jugaad</h1>
        <p className="text-white/80 text-sm font-noto mt-1">
          Aapka sarkari kaam, aasaan
        </p>
      </div>

      {/* Form card */}
      <div className="flex-1 bg-white rounded-t-3xl -mt-4 px-6 pt-8 pb-10 shadow-sm">
        <h2 className="text-2xl font-700 text-stone-900 font-baloo mb-1">
          Welcome back
        </h2>
        <p className="text-stone-500 text-sm font-noto mb-8">
          Sign in to access your government services
        </p>

        <LoginForm />

        <div className="mt-6 text-center">
          <p className="text-sm text-stone-500 font-noto">
            New to Jugaad?{' '}
            <Link
              href="/signup"
              className="text-saffron-500 font-semibold hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>

        {/* Language selector */}
        <div className="mt-8 flex justify-center gap-3 flex-wrap">
          {['हिन्दी', 'English', 'தமிழ்', 'తెలుగు', 'বাংলা'].map((lang) => (
            <button
              key={lang}
              className="text-xs text-stone-400 hover:text-saffron-500 font-noto transition-colors"
            >
              {lang}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
