# Hospitality Suite Setup Guide

## Quick Start

### Prerequisites
- Python 3.10+
- Node.js 16+
- MariaDB 10.6+
- Redis (for background jobs)

### Step 1: Install Frappe Bench

```bash
# Install bench CLI
pip3 install frappe-bench

# Create bench directory
bench init frappe-bench
cd frappe-bench
```

### Step 2: Create Site

```bash
# Create new site
bench new-site hospitality-one.local

# When prompted:
# - Set admin password (remember this!)
# - Choose MariaDB root password
```

### Step 3: Install ERPNext

```bash
# Get ERPNext app
bench get-app erpnext --branch version-15

# Install ERPNext on your site
bench --site hospitality-one.local install-app erpnext
```

### Step 4: Install Hospitality Suite

```bash
# Copy hospitality_suite to apps directory
cp -r /path/to/hospitality_suite apps/

# Install the app
bench --site hospitality-one.local install-app hospitality_suite
```

### Step 5: Configure Environment Variables

Create `.env` file in `frappe-bench/sites/hospitality-one.local/`:

```env
ELEVENLABS_API_KEY=your_api_key_here
ELEVENLABS_VOICE_ID=21m00Tcm4TlvDq8ikWAM
```

### Step 6: Install Python Dependencies

```bash
cd apps/hospitality_suite
pip install -e .
```

### Step 7: Generate Sample Data

```bash
# Start bench
bench start

# In another terminal, run:
bench --site hospitality-one.local console

# In Python console:
from hospitality_suite.utils.sample_data_generator import generate_all_sample_data
generate_all_sample_data()
```

### Step 8: Access the Application

- **Consumer Portal**: http://localhost:8000/consumer
- **Operator Dashboard**: http://localhost:8000/operator
- **Marketplace**: http://localhost:8000/marketplace
- **Frappe Desk**: http://localhost:8000 (login as Administrator)

## Development Workflow

```bash
# Start development server
bench start

# Watch for changes
bench watch

# Run migrations
bench --site hospitality-one.local migrate

# Clear cache
bench --site hospitality-one.local clear-cache
```

## DocTypes Created

The following DocTypes will be created automatically:

1. **Booking** - Main booking document
2. **Outlet** - Venue/outlet management
3. **Service** - Service items
4. **Booking Guest** - Guest information (child table)
5. **Booking Addon Item** - Addon items (child table)

## API Endpoints

### Voice Services
- `POST /api/method/hospitality_suite.services.voice_service.text_to_speech`
- `GET /api/method/hospitality_suite.services.voice_service.get_voices`

### Voice Commands
- `POST /api/method/hospitality_suite.services.voice_command_handler.parse_voice_command`

### AI Orchestration
- `POST /api/method/hospitality_suite.services.ai_orchestration.plan_vacation`

### Sample Data
- `POST /api/method/hospitality_suite.utils.sample_data_generator.generate_sample_data`

## Troubleshooting

### Port Already in Use
```bash
# Change port in site_config.json
bench --site hospitality-one.local set-config http_port 8001
```

### Database Connection Issues
```bash
# Check MariaDB is running
sudo systemctl status mariadb

# Restart MariaDB
sudo systemctl restart mariadb
```

### Module Not Found Errors
```bash
# Reinstall app
bench --site hospitality-one.local reinstall hospitality_suite
```

## Next Steps

1. Configure 11 Labs API key in site config
2. Customize DocTypes as needed
3. Add custom fields
4. Set up workflows
5. Configure email templates
6. Set up payment gateways

