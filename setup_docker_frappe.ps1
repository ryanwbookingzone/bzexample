# Complete Docker Frappe Setup Script

Write-Host "🐳 Setting up Frappe in Docker" -ForegroundColor Cyan
Write-Host ""

# Check if container exists
$containerExists = docker ps -a | Select-String "frappe-server"

if ($containerExists) {
    Write-Host "✅ Frappe container exists" -ForegroundColor Green
    
    # Check if running
    $containerRunning = docker ps | Select-String "frappe-server"
    if ($containerRunning) {
        Write-Host "✅ Container is running" -ForegroundColor Green
    } else {
        Write-Host "⚠️  Container exists but not running. Starting..." -ForegroundColor Yellow
        docker start frappe-server
    }
} else {
    Write-Host "❌ Container not found" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "📦 Installing all Frappe apps in Docker..." -ForegroundColor Cyan
Write-Host ""

# Create site and install apps
$setupScript = @'
cd /home/frappe/frappe-bench

# Get all apps
echo "📥 Downloading apps..."
bench get-app erpnext --branch version-15
bench get-app hrms --branch version-15
bench get-app crm --branch version-15
bench get-app wiki --branch version-15
bench get-app lending --branch version-15

# Create site
echo "🌐 Creating site..."
bench new-site hospitality-one.local --admin-password admin --mariadb-root-password mariadb --no-mariadb-socket || echo "Site may already exist"

# Install apps
echo "⚙️  Installing apps on site..."
bench --site hospitality-one.local install-app erpnext
bench --site hospitality-one.local install-app hrms
bench --site hospitality-one.local install-app crm
bench --site hospitality-one.local install-app wiki
bench --site hospitality-one.local install-app lending

echo ""
echo "✅ Setup complete!"
echo "🚀 Starting server..."

bench start
'@

# Execute setup in container
docker exec -it frappe-server bash -c $setupScript

Write-Host ""
Write-Host "✅ Frappe is running!" -ForegroundColor Green
Write-Host "📍 Access at: http://localhost:8000" -ForegroundColor Cyan
Write-Host "   Login: Administrator / admin" -ForegroundColor White

