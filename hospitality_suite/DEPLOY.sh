#!/bin/bash

# 🚀 COMPLETE DEPLOYMENT SCRIPT FOR HOSPITALITY PLATFORM
# Run this script to deploy everything to production

set -e  # Exit on error

echo "========================================="
echo "🚀 HOSPITALITY PLATFORM DEPLOYMENT"
echo "========================================="
echo ""

# Check environment
echo "📋 Step 1: Checking environment..."
if [ ! -f ".env.local" ]; then
    echo "❌ Error: .env.local not found!"
    echo "Please copy .env.example to .env.local and configure your API keys"
    exit 1
fi

# Check if Frappe is installed
if ! command -v bench &> /dev/null; then
    echo "❌ Error: Frappe bench not found!"
    echo "Please install Frappe first: https://frappeframework.com/docs/user/en/installation"
    exit 1
fi

echo "✅ Environment check passed"
echo ""

# Deploy Frappe Backend
echo "📦 Step 2: Deploying Frappe Backend..."
cd hospitality_suite

echo "   - Running database migrations..."
bench migrate

echo "   - Installing dependencies..."
bench setup requirements

echo "   - Building assets..."
bench build

echo "   - Restarting Frappe..."
bench restart

echo "✅ Frappe backend deployed"
echo ""

# Deploy Next.js Frontend
echo "🎨 Step 3: Deploying Next.js Frontend..."
cd ../erp-frontend

echo "   - Installing npm packages..."
npm install

echo "   - Running linter..."
npm run lint --fix || echo "⚠️  Linter warnings (non-critical)"

echo "   - Building production bundle..."
npm run build

echo "   - Testing build..."
if [ -d ".next" ]; then
    echo "✅ Next.js build successful"
else
    echo "❌ Next.js build failed!"
    exit 1
fi

echo ""

# Database Seeding (Optional)
read -p "📊 Step 4: Seed database with sample data? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "   - Seeding database..."
    cd ../hospitality_suite
    bench execute hospitality_suite.setup.seed_data.seed_all
    echo "✅ Database seeded"
else
    echo "⏭️  Skipping database seeding"
fi

echo ""

# Health Check
echo "🏥 Step 5: Running health checks..."

# Check Frappe
echo "   - Checking Frappe API..."
FRAPPE_STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:8000/api/method/ping || echo "000")
if [ "$FRAPPE_STATUS" == "200" ]; then
    echo "   ✅ Frappe API is responding"
else
    echo "   ⚠️  Frappe API not responding (status: $FRAPPE_STATUS)"
fi

# Check Next.js (if running)
echo "   - Checking Next.js frontend..."
NEXTJS_STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 || echo "000")
if [ "$NEXTJS_STATUS" == "200" ]; then
    echo "   ✅ Next.js frontend is responding"
else
    echo "   ⚠️  Next.js not running. Start with: npm run dev"
fi

echo ""

# Summary
echo "========================================="
echo "✅ DEPLOYMENT COMPLETE!"
echo "========================================="
echo ""
echo "📝 Next Steps:"
echo ""
echo "1. Start Next.js frontend:"
echo "   cd erp-frontend && npm run dev"
echo ""
echo "2. Access your platform:"
echo "   Frontend: http://localhost:3000"
echo "   Frappe Backend: http://localhost:8000"
echo ""
echo "3. Test key features:"
echo "   - Smart Upsell: http://localhost:3000/bookings/new-multi"
echo "   - Analytics: http://localhost:3000/analytics/dashboard"
echo "   - Universal Wallet: http://localhost:3000/wallet/GC-2025-12345"
echo "   - KDS: http://localhost:3000/kitchen/display"
echo "   - Waitlist: http://localhost:3000/waitlist"
echo "   - Multi-Venue: http://localhost:3000/multi-venue"
echo "   - Mobile Booking: http://localhost:3000/mobile-booking"
echo ""
echo "4. Configure external services (optional):"
echo "   - SendGrid (email): https://sendgrid.com"
echo "   - Twilio (SMS): https://twilio.com"
echo "   - RFID Hardware: Contact Avail (sales@availsys.com)"
echo "   - Bowling API: Contact QubicaAMF (sales@qubicaamf.com)"
echo ""
echo "📚 Documentation:"
echo "   - Complete Platform Summary: COMPLETE_PLATFORM_SUMMARY.md"
echo "   - RFID Guide: RFID_GAME_CARD_COMPLETE_GUIDE.md"
echo "   - Marketing Guide: MARKETING_AUTOMATION_COMPLETE_GUIDE.md"
echo "   - Bowling Guide: BOWLING_SCORING_INTEGRATION_GUIDE.md"
echo ""
echo "🎉 Happy hosting!"
echo ""

