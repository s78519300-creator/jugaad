import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { state, category, income, occupation, gender } = body

    const cookieStore = cookies()
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) { return cookieStore.get(name)?.value },
          set(name: string, value: string, options: CookieOptions) {
            cookieStore.set({ name, value, ...options })
          },
          remove(name: string, options: CookieOptions) {
            cookieStore.set({ name, value: '', ...options })
          },
        },
      }
    )

    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: schemes, error } = await supabase
      .from('schemes')
      .select('*, scheme_rules(*)')
      .or(`state.is.null,state.eq.${state}`)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    const userProfile: Record<string, string> = { category, income, occupation, gender, state }

    const eligible = (schemes || []).filter((scheme) => {
      if (!scheme.scheme_rules || scheme.scheme_rules.length === 0) return true
      return (scheme.scheme_rules as Array<{ field: string; operator: string; value: string }>).every((rule) => {
        const userVal = userProfile[rule.field]
        if (!userVal) return true
        switch (rule.operator) {
          case 'eq':  return userVal === rule.value
          case 'neq': return userVal !== rule.value
          case 'in':  return rule.value.split(',').map((v) => v.trim()).includes(userVal)
          default:    return true
        }
      })
    })

    return NextResponse.json({ schemes: eligible, count: eligible.length })
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
