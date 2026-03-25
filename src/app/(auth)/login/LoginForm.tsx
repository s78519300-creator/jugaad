'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'

export default function LoginForm() {
  const router = useRouter()
  const supabase = createClient()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (authError) {
      setError(authError.message)
      setLoading(false)
      return
    }

    router.push('/dashboard')
    router.refresh()
  }

  return (
    <form onSubmit={handleLogin} className="flex flex-col gap-4">
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          <p className="text-red-600 text-sm font-noto">{error}</p>
        </div>
      )}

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
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          leftIcon={<Lock size={16} />}
          required
          autoComplete="current-password"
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

      <Button
        type="submit"
        fullWidth
        loading={loading}
        size="lg"
        className="mt-2"
      >
        Sign In
      </Button>

      <div className="relative flex items-center gap-3 my-1">
        <div className="flex-1 h-px bg-stone-200" />
        <span className="text-xs text-stone-400 font-noto">or</span>
        <div className="flex-1 h-px bg-stone-200" />
      </div>

      <Button
        type="button"
        variant="ghost"
        fullWidth
        onClick={async () => {
          setLoading(true)
          await supabase.auth.signInWithOtp({ email })
          setLoading(false)
        }}
      >
        📧 Send Magic Link
      </Button>
    </form>
  )
}
