'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'

export default function SignupForm() {
  const router = useRouter()
  const supabase = createClient()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (password.length < 8) {
      setError('Password must be at least 8 characters')
      setLoading(false)
      return
    }

    const { data, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
      },
    })

    if (authError) {
      setError(authError.message)
      setLoading(false)
      return
    }

    // If email confirmation required
    if (data.user && !data.session) {
      setSuccess(true)
      setLoading(false)
      return
    }

    // Auto-confirmed — go to dashboard
    router.push('/dashboard')
    router.refresh()
  }

  if (success) {
    return (
      <div className="text-center py-6">
        <div className="text-5xl mb-4">📧</div>
        <h3 className="text-lg font-700 font-baloo text-stone-900 mb-2">
          Check your email!
        </h3>
        <p className="text-sm text-stone-500 font-noto leading-relaxed">
          We sent a confirmation link to{' '}
          <span className="font-medium text-stone-700">{email}</span>.
          Click it to activate your account.
        </p>
        <Button
          variant="secondary"
          className="mt-6"
          onClick={() => router.push('/login')}
        >
          Back to Login
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSignup} className="flex flex-col gap-4">
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          <p className="text-red-600 text-sm font-noto">{error}</p>
        </div>
      )}

      <Input
        label="Full name"
        type="text"
        placeholder="Rajesh Kumar"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        leftIcon={<User size={16} />}
        required
        autoComplete="name"
      />

      <Input
        label="Email address"
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        leftIcon={<Mail size={16} />}
        required
        autoComplete="email"
      />

      <div className="flex flex-col gap-1.5">
        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="Min 8 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          leftIcon={<Lock size={16} />}
          hint="At least 8 characters"
          required
          autoComplete="new-password"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="self-end flex items-center gap-1 text-xs text-stone-400 hover:text-stone-600 font-noto"
        >
          {showPassword ? <EyeOff size={13} /> : <Eye size={13} />}
          {showPassword ? 'Hide' : 'Show'} password
        </button>
      </div>

      {/* Password strength bar */}
      {password.length > 0 && (
        <div className="flex gap-1.5">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-colors ${
                password.length >= (i + 1) * 2
                  ? password.length >= 10
                    ? 'bg-india-green'
                    : password.length >= 8
                    ? 'bg-amber-400'
                    : 'bg-red-400'
                  : 'bg-stone-200'
              }`}
            />
          ))}
        </div>
      )}

      <Button
        type="submit"
        fullWidth
        loading={loading}
        size="lg"
        className="mt-2"
      >
        Create Free Account
      </Button>
    </form>
  )
}
