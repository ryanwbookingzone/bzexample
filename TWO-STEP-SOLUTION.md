# 🎯 **TWO-STEP SOLUTION - LOGIN ONCE, AUTOMATE FOREVER!**

---

## **🔥 THE PROBLEM YOU'RE FACING:**

- Power BI keeps redirecting to signup/login
- Cookies aren't persisting between automation runs
- Authentication fails after initial login

---

## **✅ THE SOLUTION:**

### **Two simple steps:**

1. **Run login helper ONCE** - manually log in, cookies saved forever
2. **Run automation script** - uses saved cookies, no more login!

---

## **📋 STEP 1: Manual Login (ONE TIME ONLY)**

Run this command:

```bash
node scripts/powerbi-manual-login-once.js
```

**What happens:**
1. Browser opens to Power BI
2. **YOU manually log in** (email, password, MFA, etc.)
3. Once you see your workspace, **press ENTER in terminal**
4. Cookies are saved to `powerbi-chrome-profile` folder
5. **You never have to log in again!**

---

## **📋 STEP 2: Run Automation (EVERY TIME)**

After Step 1 is done, run:

```bash
node scripts/powerbi-automation-with-saved-cookies.js
```

**What happens:**
1. Browser opens with saved cookies
2. **Automatically logs in** (no manual steps!)
3. Opens your workspace
4. Creates new report
5. **Demonstrates full iframe access**

---

## **🎉 BENEFITS:**

| Feature | Status |
|---------|--------|
| Manual login required | ❌ Only once! |
| Auto-login with cookies | ✅ Every time |
| CORS disabled | ✅ Yes |
| Site isolation disabled | ✅ Yes |
| Iframe access | ✅ Full access |
| Copilot automation | ✅ Possible |
| Data pane automation | ✅ Possible |

---

## **🔧 HOW IT WORKS:**

### **Cookie Persistence:**
- Cookies stored in `powerbi-chrome-profile` folder
- Browser reuses same profile every run
- Login session persists indefinitely

### **Security Bypass:**
- All CORS restrictions disabled
- Site isolation disabled
- Sandbox disabled
- Iframe access fully enabled

---

## **🚀 READY TO START?**

Run Step 1 now:

```bash
node scripts/powerbi-manual-login-once.js
```

Then press ENTER when logged in!

---

## **💡 TROUBLESHOOTING:**

**Q: Browser still asks to log in?**  
A: Delete `powerbi-chrome-profile` folder and re-run Step 1

**Q: Automation still redirects to login?**  
A: Make sure you completed Step 1 and saw "Cookies saved!" message

**Q: Can I run Step 2 multiple times?**  
A: Yes! Cookies persist, no need to re-login

---

**This is the ULTIMATE solution - login once, automate forever!** 🔥

