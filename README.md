# 🇮🇳 Jugaad — Aapka Sarkari Kaam, Aasaan

A production-ready mobile-first web app that helps Indian citizens find government schemes, complete sarkari tasks, generate legal documents, and know their rights.

---

## 🚀 Getting Started (Step-by-Step for Beginners)

### Step 1 — Install Node.js

Download and install Node.js 18+ from: https://nodejs.org

Verify installation:
```bash
node --version   # should show v18 or higher
npm --version    # should show 9 or higher
```

---

### Step 2 — Set Up Supabase (Free)

1. Go to https://supabase.com and click **Start for free**
2. Create a new project (remember your database password)
3. Wait ~2 minutes for the project to be ready
4. Go to **SQL Editor** in the left sidebar
5. Copy the entire contents of `supabase-schema.sql` and paste it
6. Click **Run** — this creates all tables, policies, and seed data

Get your API keys:
- Go to **Settings → API**
- Copy **Project URL** → this is your `NEXT_PUBLIC_SUPABASE_URL`
- Copy **anon/public key** → this is your `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

### Step 3 — Configure Environment Variables

Rename `.env.example` to `.env.local` and fill in your keys:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

Optional (for payments):
```bash
RAZORPAY_KEY_ID=rzp_live_xxxxx
RAZORPAY_KEY_SECRET=your-secret
```

Optional (for cron job security):
```bash
CRON_SECRET=any-random-string-you-choose
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

---

### Step 4 — Install Dependencies

```bash
npm install
```

---

### Step 5 — Run the App

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

---

### Step 6 — Deploy to Vercel (Free)

1. Push your code to GitHub
2. Go to https://vercel.com → **New Project**
3. Import your GitHub repository
4. Add your environment variables in the Vercel dashboard
5. Click **Deploy**

Your app will be live at `https://your-app.vercel.app`

---

## 📁 Folder Structure

```
jugaad/
├── src/
│   ├── app/
│   │   ├── (auth)/               # Login + Signup pages
│   │   │   ├── login/
│   │   │   └── signup/
│   │   ├── (app)/                # Protected pages (need login)
│   │   │   └── dashboard/
│   │   │       ├── page.tsx      ← Home screen
│   │   │       ├── schemes/      ← Scheme finder + eligibility
│   │   │       ├── tasks/        ← Sarkari Kaam guides
│   │   │       ├── documents/    ← Document generator
│   │   │       ├── rights/       ← Rights awareness
│   │   │       ├── alerts/       ← Document expiry reminders
│   │   │       └── profile/      ← User profile + sign out
│   │   ├── api/
│   │   │   ├── schemes/find/     ← Eligibility matching API
│   │   │   ├── payments/order/   ← Razorpay order creation
│   │   │   └── alerts/check/     ← Daily cron for notifications
│   │   └── auth/callback/        ← Supabase email confirmation
│   ├── components/
│   │   ├── ui/                   ← Button, Input, Card, Badge
│   │   └── layout/               ← TopBar, BottomNav
│   ├── lib/
│   │   ├── supabase/             ← Client + Server helpers
│   │   └── utils.ts              ← cn(), formatCurrency(), etc.
│   ├── types/
│   │   └── database.ts           ← TypeScript types for Supabase
│   └── middleware.ts             ← Auth route protection
├── supabase-schema.sql           ← Run this in Supabase SQL Editor
├── vercel.json                   ← Cron job config
└── .env.local                    ← Your secret keys (never commit!)
```

---

## 🛠️ Tech Stack

| Tool | Purpose | Cost |
|------|---------|------|
| Next.js 14 | Frontend + API routes | Free |
| Tailwind CSS | Styling | Free |
| Supabase | Database + Auth | Free (500MB) |
| Vercel | Hosting + Cron jobs | Free |
| Razorpay | Payments | 2% per transaction |

---

## 📱 Pages Overview

| Page | Route | Description |
|------|-------|-------------|
| Home | `/dashboard` | Dashboard with scheme CTA, quick actions |
| Schemes | `/dashboard/schemes` | Browse 847+ government schemes |
| Eligibility | `/dashboard/schemes/check` | Fill details → find matching schemes |
| Results | `/dashboard/schemes/results` | Your eligible schemes + apply links |
| Tasks | `/dashboard/tasks` | Step-by-step sarkari task guides |
| Task Detail | `/dashboard/tasks/[slug]` | Detailed guide for each task |
| Documents | `/dashboard/documents` | Generate RTI, legal notice, rent agreement |
| Rights | `/dashboard/rights` | Know your legal rights |
| Alerts | `/dashboard/alerts` | Document expiry reminders |
| Profile | `/dashboard/profile` | User profile and settings |
| Login | `/login` | Sign in page |
| Signup | `/signup` | Create account page |

---

## 🔒 How Auth Works

1. User signs up → Supabase creates account → profile auto-created via DB trigger
2. User logs in → Supabase sets a secure cookie
3. `middleware.ts` checks the cookie on every request
4. Protected routes (`/dashboard/*`) redirect to `/login` if not authenticated
5. Auth pages (`/login`, `/signup`) redirect to `/dashboard` if already logged in

---

## 💰 Revenue Model

| Feature | Implementation | Revenue |
|---------|---------------|---------|
| RTI, Consumer Complaint | Free | User acquisition |
| Legal Notice, Affidavit | ₹29 via Razorpay | Direct revenue |
| Rent Agreement | ₹49 via Razorpay | Direct revenue |
| Google AdSense | Add to `layout.tsx` | Passive income |
| Premium subscription | ₹199/year Supabase check | Recurring revenue |

---

## 🐛 Common Issues

**`Error: supabaseUrl is required`**
→ Make sure `.env.local` has your Supabase URL and key

**`Redirect loop on login`**
→ Check Supabase → Authentication → URL Configuration → add `http://localhost:3000` to allowed URLs

**`Module not found: clsx`**
→ Run `npm install` again

**Styles not working**
→ Make sure `tailwind.config.ts` content array includes `./src/**/*.{ts,tsx}`
