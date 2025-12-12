# 🔗 Connect Your Grok API to Frappe Backend

**Your .env.local location:** `C:\Users\ryanw\Downloads\bookingzone\hospitality_suite\erp-frontend\.env.local`

**Status:** ✅ Grok API key already configured in frontend  
**Goal:** Make it work with Frappe backend

---

## 🎯 TWO OPTIONS TO CONNECT

### Option 1: Copy API Key to Frappe (Recommended)

**Step 1: Get your Grok API key from .env.local**

```powershell
# Windows PowerShell
cd C:\Users\ryanw\Downloads\bookingzone\hospitality_suite\erp-frontend
type .env.local | findstr "GROK\|XAI"
```

You should see something like:
```
XAI_API_KEY=xai-xxxxxxxxxxxxxxxxx
# or
GROK_API_KEY=xai-xxxxxxxxxxxxxxxxx
```

**Step 2: Copy that key to Frappe**

```bash
# Navigate to Frappe bench
cd ~/frappe-bench

# Set the config
bench --site site1.local set-config grok_api_key "xai-YOUR-KEY-HERE"

# Verify it's set
bench --site site1.local console
>>> import frappe
>>> print(frappe.conf.get("grok_api_key"))
```

**Done!** The AI booking API will now use your key.

---

### Option 2: Environment Variable (Alternative)

The `ai_booking.py` code I provided **automatically checks** both:
1. Frappe config: `frappe.conf.get("grok_api_key")`
2. Environment variable: `os.getenv("XAI_API_KEY")` or `os.getenv("GROK_API_KEY")`

If your Frappe backend can access the same environment variables as your frontend, it will work automatically.

**To verify:**

```bash
# In Frappe bench
cd ~/frappe-bench

bench --site site1.local console

>>> import os
>>> print(os.getenv("XAI_API_KEY"))
>>> print(os.getenv("GROK_API_KEY"))
```

If either prints your key, you're good to go!

---

## 🧪 TEST THE CONNECTION

### Quick Test Script

```bash
# In Frappe console
bench --site site1.local console
```

```python
# Test 1: Check if key is accessible
import frappe
import os

grok_key = frappe.conf.get("grok_api_key") or os.getenv("XAI_API_KEY") or os.getenv("GROK_API_KEY")
print(f"Grok API Key Found: {'Yes ✅' if grok_key else 'No ❌'}")
if grok_key:
    print(f"Key starts with: {grok_key[:10]}...")

# Test 2: Test actual API call
from hospitality_suite.api.ai_booking import parse_booking_intent

result = parse_booking_intent("Book me 3 bowling lanes Friday night")

if result.get("success"):
    print("✅ AI Booking is WORKING!")
    print(f"Parsed activity: {result['parsed']['activity_type']}")
    print(f"Parsed date: {result['parsed']['date']}")
    print(f"Confidence: {result['parsed']['confidence']}")
else:
    print("❌ Error:", result.get("error"))
```

---

## 📋 FULL INTEGRATION CHECKLIST

### Frontend (.env.local) ✅ Already Done
```bash
# Your current setup
XAI_API_KEY=xai-xxxxxxxxxxxxx
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Backend (Frappe config) ⏳ To Do

**Method A: Set in site_config.json**
```bash
cd ~/frappe-bench/sites/site1.local

# Edit config
nano site_config.json
```

Add:
```json
{
  "db_name": "your_db",
  "db_password": "...",
  "grok_api_key": "xai-YOUR-KEY-HERE"
}
```

**Method B: Use bench command**
```bash
bench --site site1.local set-config grok_api_key "xai-YOUR-KEY-HERE"
```

**Method C: Environment variable (WSL/Linux)**
```bash
# Add to ~/.bashrc or ~/.profile
export XAI_API_KEY="xai-YOUR-KEY-HERE"

# Reload
source ~/.bashrc

# Restart Frappe
bench restart
```

---

## 🔐 WHAT YOUR .env.local PROBABLY LOOKS LIKE

Based on your Next.js frontend, it likely contains:

```env
# Grok AI
XAI_API_KEY=xai-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
# or
GROK_API_KEY=xai-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Frappe Backend
NEXT_PUBLIC_FRAPPE_URL=http://localhost:8000
FRAPPE_API_KEY=your_frappe_api_key
FRAPPE_API_SECRET=your_frappe_api_secret

# Other services
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
SENDGRID_API_KEY=SG.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Database (for frontend direct access)
DATABASE_URL=postgresql://...
# or
SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 🚀 ONCE CONNECTED, YOU CAN:

### 1. Call AI Booking from Frontend

```typescript
// File: src/hooks/useAIBooking.ts

export function useAIBooking() {
  const parseBooking = async (userInput: string) => {
    const response = await fetch('/api/method/hospitality_suite.api.ai_booking.parse_booking_intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_input: userInput })
    });
    
    return await response.json();
  };
  
  return { parseBooking };
}
```

### 2. Add AI Booking Widget to Experience Builder

```typescript
// Add to: erp-frontend/src/app/experience-builder/components/AIBookingInput.tsx

'use client';

import { useState } from 'react';
import { useAIBooking } from '@/hooks/useAIBooking';

export function AIBookingInput() {
  const [input, setInput] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const { parseBooking } = useAIBooking();

  const handleSubmit = async () => {
    const result = await parseBooking(input);
    
    if (result.message.success) {
      setSuggestions(result.message.suggestions);
    }
  };

  return (
    <div className="ai-booking-widget">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Tell me what you want to book... (e.g., 'Book me 3 bowling lanes Friday night')"
        className="w-full p-4 border rounded-lg"
      />
      
      <button onClick={handleSubmit} className="mt-2 px-6 py-2 bg-blue-600 text-white rounded-lg">
        Find Available Times
      </button>
      
      {suggestions.length > 0 && (
        <div className="mt-4 space-y-2">
          <h3 className="font-bold">Available Options:</h3>
          {suggestions.map((suggestion, i) => (
            <div key={i} className="p-4 border rounded-lg">
              <p><strong>{suggestion.activity_type}</strong></p>
              <p>{suggestion.date} at {suggestion.time}</p>
              <p>{suggestion.guests} guests - ${suggestion.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
```

### 3. Test End-to-End

```bash
# Start backend
cd ~/frappe-bench
bench start

# Start frontend (separate terminal)
cd C:\Users\ryanw\Downloads\bookingzone\hospitality_suite\erp-frontend
npm run dev

# Visit: http://localhost:3000/experience-builder
# Use the AI booking widget!
```

---

## 🐛 TROUBLESHOOTING

### Issue: "Grok API key not configured"

**Solution 1: Check if key is accessible**
```python
# Frappe console
import frappe, os
print("Frappe config:", frappe.conf.get("grok_api_key"))
print("Env XAI:", os.getenv("XAI_API_KEY"))
print("Env GROK:", os.getenv("GROK_API_KEY"))
```

**Solution 2: Set explicitly**
```bash
bench --site site1.local set-config grok_api_key "xai-YOUR-KEY"
bench restart
```

---

### Issue: "CORS error when calling from frontend"

**Solution: Add CORS settings to Frappe**

```bash
# Edit site config
nano ~/frappe-bench/sites/site1.local/site_config.json
```

Add:
```json
{
  "allow_cors": "*",
  "cors_allowed_origins": [
    "http://localhost:3000",
    "http://localhost:3001"
  ]
}
```

Restart:
```bash
bench restart
```

---

### Issue: "API returns 401 Unauthorized"

**Solution: Add API token to frontend**

```typescript
// In your fetch call
const response = await fetch('/api/method/...', {
  headers: {
    'Authorization': `token ${FRAPPE_API_KEY}:${FRAPPE_API_SECRET}`,
    'Content-Type': 'application/json'
  }
});
```

Or configure guest access:
```python
# In ai_booking.py, add above the function:
@frappe.whitelist(allow_guest=True)
def parse_booking_intent(user_input, context=None):
    # ... rest of code
```

---

## ✅ VERIFICATION STEPS

### Step 1: Backend Working?
```bash
bench --site site1.local console

from hospitality_suite.api.ai_booking import parse_booking_intent
result = parse_booking_intent("Book me 3 lanes Friday")
print(result)
```

Expected: `{"success": true, "parsed": {...}}`

### Step 2: Frontend Can Reach Backend?
```bash
# From Windows PowerShell
curl http://localhost:8000/api/method/hospitality_suite.api.ai_booking.parse_booking_intent `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"user_input": "Book me 3 lanes Friday"}'
```

Expected: JSON response with suggestions

### Step 3: Full Stack Working?
1. Start backend: `bench start`
2. Start frontend: `npm run dev`
3. Visit: http://localhost:3000/experience-builder
4. Test AI booking widget

---

## 🎯 NEXT STEPS AFTER CONNECTION

Once Grok is connected to Frappe:

1. ✅ Build Phase 1 features (IMMEDIATE_BUILD_GUIDE.md)
2. ✅ Add AI widget to Experience Builder
3. ✅ Test with real bookings
4. ✅ Move to Phase 2 (Conflict Detection)

---

## 📞 QUICK HELP

**Can't find your Grok API key?**
```powershell
cd C:\Users\ryanw\Downloads\bookingzone\hospitality_suite\erp-frontend
type .env.local
```

**Need to generate a new one?**
Visit: https://console.x.ai/ (Grok API Console)

**Frappe not installed yet?**
See: `hospitality_suite/WINDOWS_FRAPPE_SETUP_GUIDE.md`

---

## 🎉 YOU'RE READY!

Once your Grok key is in Frappe config, you can:
- ✅ Build AI booking in 15 minutes
- ✅ Parse natural language bookings
- ✅ Auto-suggest available times
- ✅ Create bookings from suggestions

**Open:** `IMMEDIATE_BUILD_GUIDE.md` and start building! 🚀

