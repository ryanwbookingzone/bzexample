# BMAD PRD: Hospitality Suite
## Business Model and Architecture Design - Product Requirements Document

### Executive Summary
Hospitality Suite is a comprehensive, voice-first hospitality and entertainment management platform built on Frappe Framework, integrating 50+ open-source products into a unified business ecosystem.

---

## 1. Business Model

### 1.1 Value Proposition
**For Consumers:**
- Voice-first booking experience ("Book bowling for tomorrow at 7pm")
- One-stop marketplace for hotels, restaurants, entertainment, activities
- AI-powered vacation planning (multi-service booking)
- Seamless cross-service experiences

**For Operators:**
- Voice-first management ("Check in customer John Smith")
- Unified dashboard across all business operations
- Real-time analytics and insights
- Multi-outlet management

**For Platform:**
- Self-hosted, no vendor lock-in
- One-time payment, lifetime license
- Full source code access
- Unlimited customization

### 1.2 Revenue Model
- **One-Time License**: $5,000 - $10,000 (Professional/Enterprise)
- **Open Source Community**: Free (limited features)
- **Custom Development**: Hourly/Project-based
- **Hosting Services**: Optional managed hosting

### 1.3 Target Market
- **Primary**: Hospitality businesses (hotels, restaurants, entertainment venues)
- **Secondary**: Multi-outlet chains, franchises
- **Tertiary**: Event management companies, tour operators

---

## 2. Architecture Design

### 2.1 System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Client Layer                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │   Consumer   │  │   Operator   │  │  Marketplace │ │
│  │     UI       │  │     Panel    │  │      UI       │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│                  Voice Interface Layer                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │  11 Labs TTS │  │ Voice Parser │  │ AI Assistant │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│                    API Gateway                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │   REST API   │  │   GraphQL    │  │  WebSocket   │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│              Frappe Framework Backend                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │  DocTypes    │  │   Workflows  │  │   Reports    │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │  Permissions │  │  Print Forms │  │  Email Queue │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│                    Data Layer                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │   MariaDB    │  │    Redis     │  │   File Store │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### 2.2 Module Architecture

```
hospitality_suite/
├── Core Modules (Phase 1)
│   ├── Consumer Portal
│   ├── Operator Dashboard
│   ├── Marketplace
│   └── Voice Services
│
├── Business Modules (Phase 2)
│   ├── Enhanced CRM (Twenty + Monica + NocoBase)
│   ├── Calendar & Scheduling (Cal.com + Easy!Appointments)
│   ├── Project Management (Plane + Taiga + Focalboard)
│   ├── E-commerce (Medusa + Saleor + Bagisto)
│   └── Communication (Rocket.Chat + Mattermost + Zulip)
│
├── Advanced Modules (Phase 3)
│   ├── Analytics & BI (Metabase + PostHog)
│   ├── Automation (n8n + Windmill)
│   ├── Documentation (Outline + BookStack)
│   └── CMS (Strapi + Ghost)
│
└── Specialized Modules (Phase 4)
    ├── Email Marketing (Listmonk + Mautic)
    ├── Forms (Formbricks + LimeSurvey)
    ├── Design Tools (Penpot)
    └── Database Tools (NocoDB + Baserow)
```

---

## 3. Product Requirements

### 3.1 Consumer Portal (Phase 1)

#### 3.1.1 Voice-First Booking
**Requirements:**
- Natural language voice commands
- Visual confirmation during voice interactions
- Multi-step booking flow with voice guidance
- Error handling and clarification prompts

**User Stories:**
- As a consumer, I want to say "Book bowling for tomorrow at 7pm" and have the system understand and confirm
- As a consumer, I want to see available time slots visually while discussing options via voice
- As a consumer, I want to modify or cancel bookings using voice commands

**Acceptance Criteria:**
- Voice recognition accuracy >90%
- Response time <2 seconds
- Visual components appear within 500ms of voice command
- Support for 10+ service types

#### 3.1.2 Marketplace Browsing
**Requirements:**
- Category-based browsing
- Advanced filtering (price, rating, location)
- Vendor detail pages
- Shopping cart functionality

**User Stories:**
- As a consumer, I want to browse hotels, restaurants, and activities in one place
- As a consumer, I want to filter by price range and rating
- As a consumer, I want to add multiple services to a cart and book together

#### 3.1.3 AI Vacation Planner
**Requirements:**
- Natural language vacation planning
- Multi-service combination generation
- Top 3 recommendations with scoring
- One-click booking of entire vacation plan

**User Stories:**
- As a consumer, I want to say "I want to visit Miami next weekend" and get complete vacation plans
- As a consumer, I want to see hotel + restaurant + activity combinations
- As a consumer, I want to book an entire vacation plan with one click

### 3.2 Operator Dashboard (Phase 1)

#### 3.2.1 Voice-First Management
**Requirements:**
- Voice commands for common operations
- Visual dashboards during voice interactions
- Quick check-in workflow
- Real-time data updates

**User Stories:**
- As an operator, I want to say "Check in customer John Smith" and have it happen instantly
- As an operator, I want to say "Show today's revenue" and see it displayed
- As an operator, I want to manage bookings using voice commands

#### 3.2.2 Dashboard & Analytics
**Requirements:**
- Real-time statistics (bookings, revenue, customers)
- Upcoming bookings list
- Recent activity feed
- Quick actions

**User Stories:**
- As an operator, I want to see today's key metrics at a glance
- As an operator, I want to see upcoming bookings that need attention
- As an operator, I want quick access to common actions

#### 3.2.3 Booking Management
**Requirements:**
- View all bookings with filters
- Quick check-in process
- Customer lookup
- Status updates

**User Stories:**
- As an operator, I want to search for bookings by customer name or booking number
- As an operator, I want to check in customers quickly
- As an operator, I want to see booking details and history

---

## 4. Technical Specifications

### 4.1 Technology Stack

**Frontend:**
- Frappe Framework (built-in SPA)
- Vanilla JavaScript + Frappe JS
- HTML5 + CSS3
- Web Speech API (voice recognition)
- 11 Labs API (text-to-speech)

**Backend:**
- Frappe Framework v15
- Python 3.10+
- ERPNext (accounting, inventory, CRM base)
- MariaDB 10.6+
- Redis (background jobs)

**Integrations:**
- 11 Labs (voice)
- OpenAI/Claude (AI orchestration)
- Payment gateways (Stripe, PayPal)
- Email (SMTP/SendGrid)
- SMS (Twilio)

### 4.2 Performance Requirements

- **Page Load**: <2 seconds
- **Voice Response**: <2 seconds
- **API Response**: <500ms (95th percentile)
- **Concurrent Users**: 1,000+ per instance
- **Database Queries**: <100ms average

### 4.3 Security Requirements

- JWT authentication
- Role-based access control (RBAC)
- Data encryption at rest
- HTTPS/TLS for all communications
- Rate limiting on APIs
- SQL injection prevention
- XSS protection

---

## 5. User Experience Design

### 5.1 Voice-First Principles

1. **Voice as Primary Interface**
   - Most common tasks accessible via voice
   - Visual components support voice, not replace it
   - Seamless switching between voice and touch

2. **Visual Context During Voice**
   - Forms appear during voice booking
   - Data visualizations during queries
   - Confirmation screens after voice commands

3. **Natural Conversations**
   - Multi-turn conversations
   - Context awareness
   - Clarification prompts

### 5.2 Visual Design Principles

1. **Modern & Clean**
   - Minimalist design
   - Clear hierarchy
   - Consistent spacing

2. **Responsive**
   - Mobile-first approach
   - Works on all screen sizes
   - Touch-friendly controls

3. **Accessible**
   - WCAG 2.1 AA compliance
   - Keyboard navigation
   - Screen reader support

---

## 6. Phase 1 Deliverables

### 6.1 Consumer Portal
- ✅ Voice-first booking interface
- ✅ Marketplace browsing
- ✅ AI vacation planner
- ✅ Visual components for voice context
- ✅ Sample data integration

### 6.2 Operator Dashboard
- ✅ Voice-first management interface
- ✅ Real-time dashboard
- ✅ Booking management
- ✅ Check-in workflow
- ✅ Customer management

### 6.3 Core Infrastructure
- ✅ Frappe app structure
- ✅ Voice service integration (11 Labs)
- ✅ API endpoints
- ✅ Sample data generators
- ✅ Documentation

---

## 7. Success Metrics

### 7.1 User Engagement
- **Voice Command Usage**: >60% of bookings via voice
- **Time to Book**: <2 minutes average
- **User Satisfaction**: >4.5/5 stars

### 7.2 Business Metrics
- **Booking Conversion**: >30%
- **Operator Efficiency**: 50% faster check-ins
- **Revenue per User**: Track monthly

### 7.3 Technical Metrics
- **Uptime**: >99.9%
- **Error Rate**: <0.1%
- **API Response Time**: <500ms average

---

## 8. Risk Mitigation

### 8.1 Technical Risks
- **Voice Recognition Accuracy**: Fallback to text input
- **API Dependencies**: Caching and retry logic
- **Scalability**: Horizontal scaling ready

### 8.2 Business Risks
- **User Adoption**: Comprehensive onboarding
- **Competition**: Unique voice-first approach
- **Market Changes**: Modular, adaptable architecture

---

## 9. Timeline

### Phase 1: Foundation (Weeks 1-4) ✅ COMPLETE
- Core infrastructure
- Consumer & Operator UIs
- Voice integration
- Sample data

### Phase 2: Enhanced Modules (Weeks 5-12)
- Enhanced CRM
- Calendar & Scheduling
- Project Management
- E-commerce
- Communication

### Phase 3: Advanced Features (Weeks 13-32)
- Analytics & BI
- Automation
- Documentation
- CMS

---

## 10. Next Steps

1. **Immediate**: Launch Phase 1 UIs for user testing
2. **Week 1**: Gather feedback, iterate on UX
3. **Week 2**: Begin Phase 2 module development
4. **Ongoing**: Continuous improvement based on usage data

---

**Document Version**: 1.0
**Last Updated**: 2025-01-15
**Status**: Phase 1 Complete, Ready for User Testing

