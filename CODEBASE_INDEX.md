# 📚 BookingZone Codebase Index

> **Last Updated:** December 11, 2025  
> **Total Projects:** 15+ interconnected applications  
> **Primary Focus:** Entertainment Venue Management & Power BI Automation

---

## 🏗️ Architecture Overview

```
bookingzone/
├── 🖥️  APPLICATIONS (Frontend/Backend)
│   ├── desktop-automation-agent/     # AI Desktop Control Agent
│   ├── hospitality_suite/            # Full ERP System (Frappe-based)
│   ├── new admin panel design webapp/ # Modern Admin Panel (React/Vite)
│   ├── bookingzone-app/              # Main Booking Application
│   └── bz-crm-api/                   # CRM Integration (Serverless)
│
├── 📊  POWER BI PROJECTS
│   ├── AI_Executive_Dashboard.*      # Executive Dashboard (PBIP)
│   ├── Entertainment_Venue_Dashboard.*  # Venue Analytics
│   ├── Report_Demo_01.*              # Demo Reports
│   └── templates/                    # TMDL Templates
│
├── 🤖  AI & AUTOMATION
│   ├── mcp-servers/                  # MCP Server Integrations
│   ├── chrome-extension/             # Browser Automation Extension
│   ├── electron-powerbi-builder/     # Desktop Power BI Builder
│   └── scripts/                      # Automation Scripts
│
├── 🎮  GAMECARD SYSTEM
│   └── gamecard/                     # Frappe GameCard Module
│
└── 📹  VIDEO GENERATION
    ├── generated_videos/             # AI-Generated Videos
    ├── video_assets/                 # Video Assets (189 PNGs)
    └── video_scripts/                # Video Scripts
```

---

## 🖥️ Applications

### 1. Desktop Automation Agent
**Location:** `desktop-automation-agent/`  
**Tech Stack:** Next.js 16, Express, Socket.io, Playwright  
**Port:** 3005  
**Purpose:** AI-powered desktop control with voice commands

```
Features:
- Voice recognition (Web Speech API)
- Screenshot capture
- App launching via PowerShell
- Browser automation (Playwright)
- Outlook email automation
```

**Key Files:**
- `server/server.js` - Express + Socket.io server
- `app/page.tsx` - React UI with chat interface
- `scripts/*.ps1` - PowerShell automation scripts

---

### 2. Hospitality Suite (ERP)
**Location:** `hospitality_suite/`  
**Tech Stack:** Next.js, Frappe Framework, MariaDB  
**Purpose:** Complete ERP for entertainment venues

```
Modules:
├── erp-frontend/          # Next.js Admin UI (57K+ files)
├── backend/               # Node.js API Server
├── database/              # SQL Schemas
├── frappe-apps/           # Frappe Doctypes
└── demo/                  # HTML Demo Pages
```

**Key Features:**
- Front Desk Management
- POS System
- Bowling/Axe Throwing Lane Management
- Movie Theater Seat Maps
- GameCard Integration
- CRM Integration

---

### 3. New Admin Panel
**Location:** `new admin panel design webapp/`  
**Tech Stack:** React, Vite, Tailwind CSS, Supabase  
**Purpose:** Modern admin interface for venue management

```
Components:
├── POS/                   # Point of Sale System
├── Calendar/              # Booking Calendar
├── GameCard/              # Card Management
├── SeatMap/               # Venue Seat Maps
├── VenueMap/              # Building Overview
└── CRM/                   # Customer Management
```

**Key Features:**
- RFID Card Integration (`rfid-bridge-server/`)
- Multi-venue Support (Bowling, Movies, Axe Throwing)
- Real-time Booking Updates
- Supabase Backend

---

### 4. BZ CRM API
**Location:** `bz-crm-api/`  
**Tech Stack:** Serverless Framework, AWS Lambda, DynamoDB  
**Purpose:** CRM synchronization with GoHighLevel

```
Functions:
- setupCrmAccounts.js     # Account sync
- Booking webhooks        # Real-time updates
- Custom field mapping    # GHL integration
```

---

## 📊 Power BI Projects

### Semantic Models (TMDL)
| Project | Location | Description |
|---------|----------|-------------|
| AI Executive Dashboard | `AI_Executive_Dashboard.SemanticModel/` | KPI Dashboard |
| Entertainment Venue | `Entertainment_Venue_Dashboard.SemanticModel/` | Venue Analytics |
| Report Demo 01 | `Report_Demo_01.SemanticModel/` | Demo Template |

### Reports (PBIR)
| Project | Location | Pages |
|---------|----------|-------|
| AI Executive Dashboard | `AI_Executive_Dashboard.Report/` | Multi-page |
| Entertainment Venue | `Entertainment_Venue_Dashboard.Report/` | 5 pages |

---

## 🤖 AI & Automation Tools

### MCP Servers
**Location:** `mcp-servers/`
```
├── bookingzone-ai-agent/      # Custom AI Agent Server
└── powerbi-modeling-server/   # Power BI MCP Integration
```

### Chrome Extension
**Location:** `chrome-extension/`  
**Purpose:** Power BI browser automation
```
Files:
- manifest.json      # Extension config
- background.js      # Service worker
- content.js         # Page injection
- popup.html/js      # Extension UI
```

### Electron Power BI Builder
**Location:** `electron-powerbi-builder/`  
**Tech Stack:** Electron 28, Playwright  
**Purpose:** Desktop app for Power BI automation without restrictions

### Scripts Directory
**Location:** `scripts/`  
**Count:** 58 files (34 TypeScript, 11 PowerShell, 7 Python)

| Category | Scripts |
|----------|---------|
| Power BI Automation | `powerbi-automation-*.ts/js` |
| Dashboard Building | `*-dashboard-builder.ts` |
| Browser Automation | `browser-automation-*.ts` |
| Video Generation | `*-video-generator.py` |
| Desktop Control | `launch_app.ps1`, `keyboard_type.ps1` |

---

## 🎮 GameCard System

**Location:** `gamecard/`  
**Framework:** Frappe  
**Database:** MariaDB

```
Structure:
├── doctype/
│   ├── card_type/         # Card type definitions
│   └── gamecard/          # Individual cards
├── api/
│   └── card_operations.py # Card API endpoints
└── fixtures/
    └── five_star_parks_data.py  # Sample data
```

---

## 📹 Video Generation

**Location:** Multiple directories  
**Output:** `generated_videos/` (12 MP4s, 13 JSONs)

```
Pipeline:
1. video_scripts/     # Text scripts
2. video_assets/      # 189 PNG frames
3. auto_generate_videos.py
4. generated_videos/  # Final output
```

---

## 🛠️ Tools & Utilities

### HTML Tools
**Location:** `tools/`  
**Count:** 21 HTML files (report generators v27-v44)

Notable versions:
- `report-v43-create-save-reembed.html` - Full workflow
- `report-v43-mcp-server.html` - MCP integration
- `report-v44-clone-template.html` - Template cloning

### Templates
**Location:** `templates/`  
**Contents:** JSON configs, TMDL models, PBIR templates

---

## 📁 Source Code (Main App)

**Location:** `src/`
```
src/
├── app/
│   ├── (dashboard)/
│   │   └── frontdesk/chat-demo/  # AI Chat Demo
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ai-chat/                  # AI Chat Components
│   │   └── embedded/             # Embedded widgets
│   └── ui/                       # Shadcn UI components
└── lib/
    ├── fabric-xmla-client.ts     # Fabric XMLA integration
    └── utils.ts
```

---

## 🔧 Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | Root dependencies (Next.js, Puppeteer, etc.) |
| `.cursorrules` | Power BI MCP Server configuration |
| `cursor_project_settings.json` | Cursor IDE settings |
| `tsconfig.json` | TypeScript configuration |
| `tailwind.config.js` | Tailwind CSS config |

---

## 📈 Key Dependencies

### Frontend
- Next.js 14.2 / 16.0
- React 18.3 / 19.2
- Tailwind CSS 3.4 / 4.1
- Framer Motion 11.15
- Lucide React

### Backend
- Express 5.1
- Socket.io 4.8
- Playwright 1.56
- Puppeteer 24.31

### AI/ML
- @anthropic-ai/sdk 0.71
- Azure MSAL Node 3.8

### Database
- Prisma 6.19
- Supabase (Admin Panel)
- MariaDB (Frappe/GameCard)

---

## 🚀 Quick Start Commands

```bash
# Desktop Automation Agent
cd desktop-automation-agent && npm run dev
# → http://localhost:3005

# Main Booking App
cd . && npm run dev
# → http://localhost:3000/3001

# Admin Panel
cd "new admin panel design webapp" && npm run dev

# Electron Power BI Builder
cd electron-powerbi-builder && npm start
```

---

## 📚 Documentation Files

**Count:** 100+ markdown files  
**Key docs:**
- `🚀_START_HERE.md` - Getting started guide
- `BOOKINGZONE_ULTIMATE_MERGED_PRD.md` - Full PRD
- `API_ENDPOINTS_REFERENCE.md` - API documentation
- `docs/FEC_DASHBOARD_BUILD_GUIDE.md` - Dashboard guide

---

## 🔗 External Integrations

| Service | Purpose | Config Location |
|---------|---------|-----------------|
| Power BI | Dashboards | MCP Server |
| GoHighLevel | CRM | bz-crm-api |
| Supabase | Database | Admin Panel |
| AWS Lambda | Serverless | bz-crm-api |
| Azure AD | Auth | fabric-xmla-client |

---

*This index was auto-generated. Run `index codebase` to refresh.*
