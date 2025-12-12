# ERPNext Docker Compose Setup

## What's Happening

Starting complete ERPNext stack with Docker Compose:

- ✅ MariaDB database
- ✅ Redis (cache, queue, socketio)
- ✅ ERPNext backend
- ✅ Nginx frontend
- ✅ WebSocket server
- ✅ Background workers
- ✅ Scheduler

## Setup Time

**5-10 minutes** for complete setup including:
1. Pull all images (2 mins)
2. Start services (1 min)
3. Configure bench (1 min)
4. Create site "frontend" (2-3 mins)
5. Install ERPNext (2-3 mins)

## Monitor Progress

```powershell
# View all containers
docker-compose ps

# Watch site creation
docker-compose logs -f create-site

# Check all logs
docker-compose logs -f
```

## After Complete

**URL**: http://localhost:8080
**Username**: Administrator
**Password**: admin

## Management

Stop all:
```powershell
docker-compose down
```

Start all:
```powershell
docker-compose up -d
```

Restart:
```powershell
docker-compose restart
```

View logs:
```powershell
docker-compose logs -f
```

## This is the PROPER way to run ERPNext in Docker!

Wait 5-10 minutes and it'll be ready.

