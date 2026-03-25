import SignupForm from './SignupForm'
import Link from 'next/link'

export default function SignupPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Top saffron banner */}
      <div className="bg-saffron-500 px-6 pt-14 pb-10 text-center">
        <div className="text-5xl mb-3">🇮🇳</div>
        <h1 className="text-3xl font-800 text-white font-baloo">Join Jugaad</h1>
        <p className="text-white/80 text-sm font-noto mt-1">
          Free access to 847 government schemes
        </p>
      </div>

      {/* Form card */}
      <div className="flex-1 bg-white rounded-t-3xl -mt-4 px-6 pt-8 pb-10 shadow-sm">
        <h2 className="text-2xl font-700 text-stone-900 font-baloo mb-1">
          Create account
        </h2>
        <p className="text-stone-500 text-sm font-noto mb-8">
          Takes less than 2 minutes — completely free
        </p>

        <SignupForm />

        <div className="mt-6 text-center">
          <p className="text-sm text-stone-500 font-noto">
            Already have an account?{' '}
            <Link
              href="/login"
              className="text-saffron-500 font-semibold hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>

        <p className="mt-6 text-xs text-stone-400 font-noto text-center leading-relaxed">
          By creating an account you agree to our{' '}
          <a href="#" className="underline">Terms of Service</a>
          {' '}and{' '}
          <a href="#" className="underline">Privacy Policy</a>
        </p>
      </div>
    </div>
  )
}
