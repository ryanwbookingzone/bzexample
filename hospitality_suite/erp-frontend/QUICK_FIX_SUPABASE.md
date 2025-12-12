# 🔧 QUICK FIX: Supabase Configuration Error

## Problem
You're seeing this error in the browser console:
```
Initialization error: Error: Supabase configuration missing. 
Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY environment variables.
```

## Root Cause
The **GameCard RFID System** (`/gamecard` page) requires Supabase configuration to work. The `.env.local` file with Supabase credentials doesn't exist yet.

## Solution Options

### Option 1: Quick Setup (Recommended)
Run the setup script to create your `.env.local` file:

```powershell
cd hospitality_suite/erp-frontend
.\setup-env.ps1
```

This will:
1. Ask you for your Supabase URL and API key
2. Create a complete `.env.local` file with all required variables
3. Guide you through the next steps

### Option 2: Manual Setup
1. Copy `ENV_TEMPLATE.txt` to `.env.local`
2. Get your Supabase credentials:
   - Go to [https://supabase.com](https://supabase.com)
   - Create a free project (or use existing)
   - Go to **Project Settings** → **API**
   - Copy your **Project URL** and **Anon/Public Key**
3. Update `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   ```
4. Restart your dev server

### Option 3: Skip GameCard (Temporary)
If you don't need the GameCard RFID feature right now, you can temporarily disable it:

1. Avoid navigating to `/gamecard` page
2. Or add a quick fix to make Supabase optional:

```typescript
// In src/app/gamecard/page.tsx, line 98-100
if (!supabaseUrl || !supabaseKey) {
  console.warn('Supabase not configured - GameCard features limited');
  setLoading(false);
  return; // Don't throw error, just skip initialization
}
```

## What Needs Supabase?
The following features require Supabase:
- ✅ **GameCard RFID System** (card management, top-up, transactions)
- ✅ **Real-time transaction monitoring**
- ✅ **RFID reader integration**

Everything else in the app (Experience Builder, POS, Bookings, etc.) works fine without Supabase!

## After Setup
1. Restart your development server: `npm run dev`
2. The error should disappear
3. Navigate to `/gamecard` to verify it's working

## Need Help?
- **Supabase Docs**: https://supabase.com/docs/guides/getting-started
- **Free Tier**: 500MB database, 1GB file storage, unlimited API requests
- **No credit card required** for free tier







