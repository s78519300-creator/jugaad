import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

// This route is called daily by Vercel Cron
// Add to vercel.json: { "crons": [{ "path": "/api/alerts/check", "schedule": "0 8 * * *" }] }

export async function GET(request: Request) {
  // Verify cron secret to prevent unauthorized calls
  const authHeader = request.headers.get('Authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  const today = new Date()

  const addDays = (d: Date, n: number) => {
    const r = new Date(d)
    r.setDate(r.getDate() + n)
    return r.toISOString().split('T')[0]
  }

  // Find all alerts expiring in 30, 7, or 1 day
  const targetDates = [addDays(today, 30), addDays(today, 7), addDays(today, 1)]

  const { data: alerts, error } = await supabase
    .from('user_alerts')
    .select('*')
    .in('expiry_date', targetDates)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  let notified = 0

  for (const alert of alerts || []) {
    const days = Math.ceil(
      (new Date(alert.expiry_date).getTime() - today.getTime()) / 86400000
    )

    // Check if we already sent this notification
    if (days === 1 && alert.notified_1) continue
    if (days === 7 && alert.notified_7) continue
    if (days === 30 && alert.notified_30) continue

    // Mark as notified
    const updateField =
      days === 1 ? 'notified_1' : days === 7 ? 'notified_7' : 'notified_30'

    await supabase
      .from('user_alerts')
      .update({ [updateField]: true })
      .eq('id', alert.id)

    // TODO: Send push notification via Supabase Edge Function or a service like OneSignal
    // await sendPushNotification(alert.user_id, {
    //   title: `⏰ ${alert.doc_label} expire hone wala hai!`,
    //   body: `${days} din mein expire hoga — abhi renew karein`
    // })

    notified++
  }

  return NextResponse.json({
    success: true,
    checked: alerts?.length || 0,
    notified,
    date: today.toISOString(),
  })
}
