# 🎯 QUICK START - FRAPPE DATABASE

**3-Minute Setup Guide**

---

## ✅ **OPTION 1: TEST WITHOUT FRAPPE (INSTANT)**

**No setup needed! Everything works with mock data.**

```bash
cd hospitality_suite/erp-frontend
npm run dev
```

**Visit:** http://localhost:3000/book

**That's it!** 🎉

---

## 🚀 **OPTION 2: CONNECT TO FRAPPE (3 MINUTES)**

### **Step 1: Install Frappe** (If not already installed)

**Quick Docker Method (Easiest):**
```bash
docker pull frappe/bench:latest
docker run -d -p 8000:8000 frappe/bench:latest
```

**Or follow full guide:** `WINDOWS_FRAPPE_SETUP_GUIDE.md`

---

### **Step 2: Get API Credentials** (1 minute)

1. Open Frappe: http://localhost:8000
2. Login: `Administrator` / `admin`
3. Go to: **User** → Click your user
4. Click **"API Access"** tab
5. Click **"Generate Keys"**
6. Copy the **API Key** and **API Secret**

---

### **Step 3: Add to .env.local** (1 minute)

Create or edit `hospitality_suite/erp-frontend/.env.local`:

```bash
# Frappe Backend Connection
FRAPPE_API_URL=http://localhost:8000
FRAPPE_API_KEY=paste_your_key_here
FRAPPE_API_SECRET=paste_your_secret_here
```

---

### **Step 4: Restart Dev Server** (30 seconds)

```bash
cd hospitality_suite/erp-frontend
npm run dev
```

---

### **Step 5: Verify Connection** (30 seconds)

**Test API:**
```bash
curl http://localhost:3000/api/bookings
```

**Check response:**
```json
{
  "data": [...],
  "meta": {
    "source": "frappe"  // ← You're connected! ✅
  }
}
```

**That's it!** 🎉

---

## 🧪 **TROUBLESHOOTING**

### **Issue: Still seeing "mock" source**

**1. Check Frappe is running:**
```bash
curl http://localhost:8000
```

**2. Check .env.local file exists:**
```bash
ls hospitality_suite/erp-frontend/.env.local
```

**3. Check env vars are correct:**
```bash
cat hospitality_suite/erp-frontend/.env.local
```

**4. Restart dev server:**
```bash
# Ctrl+C to stop
npm run dev
```

---

### **Issue: CORS errors**

**Fix:** Add to Frappe `site_config.json`:
```json
{
  "allow_cors": "*"
}
```

**Restart Frappe:**
```bash
bench restart
```

---

### **Issue: 401 Unauthorized**

**Fix:** Regenerate API credentials in Frappe  
**Make sure:** User has "System Manager" role

---

## 📚 **NEXT STEPS**

### **For Development:**
1. ✅ Test with mock data (no Frappe needed)
2. ✅ Install Frappe when ready
3. ✅ Connect in 3 minutes
4. ✅ Create real bookings
5. ✅ View in Frappe dashboard

### **For Production:**
1. Deploy Frappe to cloud
2. Update `FRAPPE_API_URL` to production
3. Use HTTPS
4. Set up backups
5. Configure permissions

---

## 🎉 **YOU'RE DONE!**

**With Mock Data:**
✅ Test immediately  
✅ No setup required  
✅ Full functionality  
✅ Fast iteration  

**With Frappe:**
✅ Real database  
✅ Data persistence  
✅ Multi-user support  
✅ Production-ready  

**Choose your path and get started!** 🚀

---

**Questions?** Check:
- `📊_FRAPPE_DATABASE_INTEGRATION_COMPLETE.md` (Full guide)
- `🚀_BATCH_6_COMPLETE_FRAPPE_INTEGRATION.md` (Session summary)
- `WINDOWS_FRAPPE_SETUP_GUIDE.md` (Installation guide)

