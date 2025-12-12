# Backend API Structure - BookingZone Platform

## Overview
Complete REST API specification for the TikTok-style video-first hospitality platform.

---

## Architecture
- **Runtime**: Node.js 18+ / Next.js 14+ API Routes
- **Database**: Supabase (PostgreSQL + Real-time subscriptions)
- **File Storage**: Cloudflare R2 / AWS S3
- **Video Processing**: Cloudflare Stream / Mux
- **Payment**: Stripe with Apple Pay / Google Pay
- **Authentication**: Supabase Auth (JWT)
- **Real-time**: Supabase Realtime / WebSockets

---

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  name TEXT,
  avatar_url TEXT,
  user_type TEXT CHECK (user_type IN ('consumer', 'operator', 'admin')),
  loyalty_points INTEGER DEFAULT 0,
  streak_days INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Venues Table
```sql
CREATE TABLE venues (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  operator_id UUID REFERENCES users(id),
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT,
  address TEXT,
  lat DECIMAL(10, 8),
  lng DECIMAL(11, 8),
  phone TEXT,
  website TEXT,
  rating DECIMAL(2, 1) DEFAULT 0.0,
  review_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Videos Table
```sql
CREATE TABLE videos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  venue_id UUID REFERENCES venues(id),
  operator_id UUID REFERENCES users(id),
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  video_url TEXT NOT NULL,
  thumbnail_url TEXT,
  duration_seconds INTEGER,
  price DECIMAL(10, 2),
  price_detail TEXT,
  views INTEGER DEFAULT 0,
  likes INTEGER DEFAULT 0,
  shares INTEGER DEFAULT 0,
  booking_count INTEGER DEFAULT 0,
  conversion_rate DECIMAL(5, 2),
  status TEXT CHECK (status IN ('processing', 'active', 'inactive', 'deleted')) DEFAULT 'processing',
  tags TEXT[],
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Bookings Table
```sql
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  venue_id UUID REFERENCES venues(id),
  video_id UUID REFERENCES videos(id),
  booking_date DATE NOT NULL,
  booking_time TIME NOT NULL,
  party_size TEXT,
  phone TEXT NOT NULL,
  status TEXT CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')) DEFAULT 'pending',
  amount DECIMAL(10, 2),
  payment_intent_id TEXT,
  payment_status TEXT CHECK (payment_status IN ('pending', 'paid', 'refunded')) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### User Favorites Table
```sql
CREATE TABLE user_favorites (
  user_id UUID REFERENCES users(id),
  video_id UUID REFERENCES videos(id),
  created_at TIMESTAMP DEFAULT NOW(),
  PRIMARY KEY (user_id, video_id)
);
```

### Video Analytics Table
```sql
CREATE TABLE video_analytics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  video_id UUID REFERENCES videos(id),
  date DATE NOT NULL,
  views INTEGER DEFAULT 0,
  unique_views INTEGER DEFAULT 0,
  avg_watch_time_seconds INTEGER DEFAULT 0,
  completion_rate DECIMAL(5, 2),
  likes INTEGER DEFAULT 0,
  shares INTEGER DEFAULT 0,
  bookings INTEGER DEFAULT 0,
  revenue DECIMAL(10, 2) DEFAULT 0.00,
  UNIQUE(video_id, date)
);
```

### Notifications Table
```sql
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  type TEXT CHECK (type IN ('booking_confirmation', 'reminder', 'deal', 'update')),
  title TEXT NOT NULL,
  message TEXT,
  read BOOLEAN DEFAULT FALSE,
  action_url TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Loyalty Actions Table
```sql
CREATE TABLE loyalty_actions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  action_type TEXT CHECK (action_type IN ('booking', 'review', 'referral', 'check_in', 'share')),
  points INTEGER NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## API Endpoints

### Authentication

#### POST /api/auth/register
Register new user.
```json
// Request
{
  "email": "user@example.com",
  "password": "securepass123",
  "name": "John Doe",
  "phone": "+1234567890",
  "user_type": "consumer"
}

// Response 201
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "user_type": "consumer"
  },
  "token": "jwt_token"
}
```

#### POST /api/auth/login
Login user.
```json
// Request
{
  "email": "user@example.com",
  "password": "securepass123"
}

// Response 200
{
  "user": { /* user object */ },
  "token": "jwt_token"
}
```

---

### Video Feed

#### GET /api/videos/feed
Get personalized video feed.

**Query Parameters:**
- `category`: Filter by category (bowling, dining, etc.)
- `lat`, `lng`: User location for distance sorting
- `sort`: trending, nearby, rating, price-low, price-high, popular
- `price_min`, `price_max`: Price range
- `rating_min`: Minimum rating
- `limit`: Results per page (default 20)
- `offset`: Pagination offset

```json
// Response 200
{
  "videos": [
    {
      "id": "uuid",
      "venue": {
        "id": "uuid",
        "name": "Strike Zone",
        "rating": 4.8,
        "review_count": 342
      },
      "title": "Cosmic Bowling Night - Glow in the Dark Fun!",
      "video_url": "https://cdn.example.com/video.mp4",
      "thumbnail_url": "https://cdn.example.com/thumb.jpg",
      "duration_seconds": 28,
      "price": 35.00,
      "price_detail": "per lane/hour",
      "views": 2847,
      "likes": 489,
      "booking_count": 89,
      "distance_miles": 2.3,
      "badges": ["trending", "hot"],
      "tags": ["family-friendly", "groups", "evening"],
      "is_favorite": false
    }
  ],
  "total": 45,
  "hasMore": true
}
```

#### GET /api/videos/:id
Get single video details.

```json
// Response 200
{
  "video": { /* full video object */ },
  "related_videos": [ /* array of related videos */ ]
}
```

#### POST /api/videos/:id/view
Track video view (analytics).

```json
// Request
{
  "watch_time_seconds": 25,
  "completion_percentage": 89.3
}

// Response 200
{
  "success": true
}
```

#### POST /api/videos/:id/like
Like/unlike video.

```json
// Request
{
  "action": "like" | "unlike"
}

// Response 200
{
  "success": true,
  "likes": 490
}
```

---

### Bookings

#### POST /api/bookings
Create new booking.

```json
// Request
{
  "video_id": "uuid",
  "venue_id": "uuid",
  "booking_date": "2025-01-20",
  "booking_time": "19:00",
  "party_size": "3-4",
  "phone": "+1234567890",
  "payment_method_id": "pm_stripe_id"
}

// Response 201
{
  "booking": {
    "id": "uuid",
    "venue_name": "Strike Zone",
    "date": "2025-01-20",
    "time": "19:00",
    "party_size": "3-4",
    "amount": 35.00,
    "status": "confirmed",
    "confirmation_code": "BZ-12345"
  },
  "payment": {
    "status": "paid",
    "receipt_url": "https://..."
  }
}
```

#### GET /api/bookings/my-bookings
Get user's bookings.

**Query Parameters:**
- `status`: Filter by status (pending, confirmed, cancelled, completed)
- `upcoming`: true/false

```json
// Response 200
{
  "bookings": [
    {
      "id": "uuid",
      "venue": { /* venue object */ },
      "date": "2025-01-20",
      "time": "19:00",
      "party_size": "3-4",
      "status": "confirmed",
      "amount": 35.00,
      "created_at": "2025-01-15T10:30:00Z"
    }
  ]
}
```

#### PATCH /api/bookings/:id
Update booking (cancel, reschedule).

```json
// Request
{
  "status": "cancelled",
  "reason": "Schedule conflict"
}

// Response 200
{
  "success": true,
  "booking": { /* updated booking */ }
}
```

---

### Favorites

#### POST /api/favorites/:video_id
Add/remove favorite.

```json
// Request
{
  "action": "add" | "remove"
}

// Response 200
{
  "success": true,
  "is_favorite": true
}
```

#### GET /api/favorites
Get user's favorite videos.

```json
// Response 200
{
  "favorites": [ /* array of video objects */ ]
}
```

---

### Operator Endpoints

#### POST /api/operator/videos/upload
Upload new video.

**Content-Type**: multipart/form-data

```json
// Form Data
{
  "video": File,
  "title": "Cosmic Bowling Night",
  "description": "Experience glow-in-the-dark bowling...",
  "category": "bowling",
  "price": 35.00,
  "price_detail": "per lane/hour",
  "tags": ["family-friendly", "groups", "evening"]
}

// Response 201
{
  "video": {
    "id": "uuid",
    "status": "processing",
    "video_url": "https://cdn.example.com/processing/video.mp4",
    "estimated_processing_time_seconds": 120
  }
}
```

#### GET /api/operator/videos
Get operator's videos.

```json
// Response 200
{
  "videos": [
    {
      "id": "uuid",
      "title": "Cosmic Bowling Night",
      "status": "active",
      "views": 2847,
      "likes": 489,
      "bookings": 89,
      "revenue": 3115.00,
      "conversion_rate": 3.12,
      "created_at": "2025-01-01T00:00:00Z"
    }
  ]
}
```

#### GET /api/operator/analytics
Get operator analytics.

**Query Parameters:**
- `start_date`, `end_date`: Date range
- `video_id`: Filter by specific video

```json
// Response 200
{
  "summary": {
    "total_views": 18547,
    "total_bookings": 387,
    "total_revenue": 12450.00,
    "avg_conversion_rate": 5.4,
    "avg_completion_rate": 72.3
  },
  "daily_stats": [
    {
      "date": "2025-01-15",
      "views": 486,
      "bookings": 23,
      "revenue": 805.00
    }
  ],
  "top_videos": [
    {
      "video_id": "uuid",
      "title": "Cosmic Bowling Night",
      "views": 2847,
      "bookings": 89,
      "revenue": 3115.00
    }
  ]
}
```

---

### Payment Integration

#### POST /api/payments/create-intent
Create Stripe payment intent.

```json
// Request
{
  "amount": 35.00,
  "booking_id": "uuid"
}

// Response 200
{
  "client_secret": "pi_xxx_secret_xxx",
  "payment_intent_id": "pi_xxx"
}
```

#### POST /api/payments/confirm
Confirm payment.

```json
// Request
{
  "payment_intent_id": "pi_xxx",
  "booking_id": "uuid"
}

// Response 200
{
  "success": true,
  "receipt_url": "https://..."
}
```

---

### Notifications

#### GET /api/notifications
Get user notifications.

```json
// Response 200
{
  "notifications": [
    {
      "id": "uuid",
      "type": "booking_confirmation",
      "title": "Booking Confirmed!",
      "message": "Your booking at Strike Zone for Jan 20 at 7:00 PM is confirmed.",
      "read": false,
      "action_url": "/bookings/uuid",
      "created_at": "2025-01-15T10:30:00Z"
    }
  ],
  "unread_count": 3
}
```

#### PATCH /api/notifications/:id/read
Mark notification as read.

```json
// Response 200
{
  "success": true
}
```

---

### User Profile

#### GET /api/user/profile
Get user profile.

```json
// Response 200
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "phone": "+1234567890",
    "avatar_url": "https://...",
    "loyalty_points": 450,
    "streak_days": 7,
    "total_bookings": 23,
    "member_since": "2024-06-15T00:00:00Z"
  },
  "badges": [
    { "name": "Early Adopter", "earned_at": "2024-06-15" },
    { "name": "7 Day Streak", "earned_at": "2025-01-15" }
  ]
}
```

#### PATCH /api/user/profile
Update user profile.

```json
// Request
{
  "name": "John Doe Updated",
  "phone": "+1234567890",
  "avatar_url": "https://..."
}

// Response 200
{
  "user": { /* updated user object */ }
}
```

---

## WebSocket Events (Real-time Updates)

### Connection
```javascript
const ws = new WebSocket('wss://api.bookingzone.com/ws?token=JWT_TOKEN');
```

### Events

#### booking_update
```json
{
  "event": "booking_update",
  "data": {
    "booking_id": "uuid",
    "status": "confirmed",
    "message": "Your booking has been confirmed!"
  }
}
```

#### new_deal
```json
{
  "event": "new_deal",
  "data": {
    "venue_id": "uuid",
    "venue_name": "Strike Zone",
    "discount_percentage": 20,
    "expires_at": "2025-01-20T23:59:59Z"
  }
}
```

---

## Implementation Priority

### Phase 1 (MVP - 2 weeks)
- [ ] User authentication
- [ ] Video feed API
- [ ] Basic booking flow
- [ ] Stripe payment integration
- [ ] Video upload for operators

### Phase 2 (Analytics - 1 week)
- [ ] Video analytics tracking
- [ ] Operator dashboard analytics
- [ ] Conversion tracking
- [ ] Real-time stats

### Phase 3 (Engagement - 1 week)
- [ ] Favorites/likes system
- [ ] Notifications
- [ ] User profiles
- [ ] Search functionality

### Phase 4 (Gamification - 1 week)
- [ ] Loyalty points
- [ ] Badges/rewards
- [ ] Streak tracking
- [ ] Referral system

---

## Tech Stack Recommendations

### Backend
- **Framework**: Next.js 14+ API Routes (TypeScript)
- **Database**: Supabase (PostgreSQL with real-time)
- **ORM**: Prisma or Supabase JS Client
- **Authentication**: Supabase Auth
- **File Upload**: Cloudflare R2 or AWS S3
- **Video Processing**: Cloudflare Stream or Mux
- **Payment**: Stripe API
- **Email**: Resend or SendGrid
- **SMS**: Twilio

### Frontend (Already Built!)
- **Consumer**: consumer-v2.html (TikTok-style video feed)
- **Operator**: operator-v2.html (Content management + analytics)
- **Framework**: Can be migrated to Next.js/React

### DevOps
- **Hosting**: Vercel (Next.js) + Supabase
- **CDN**: Cloudflare
- **Monitoring**: Sentry + PostHog
- **CI/CD**: GitHub Actions

---

## Security Considerations

1. **Authentication**: JWT tokens with refresh tokens
2. **Rate Limiting**: 100 req/min per user, 1000 req/min per IP
3. **Input Validation**: Zod schema validation
4. **SQL Injection**: Use parameterized queries only
5. **File Upload**: Validate file types, scan for malware
6. **Payment Security**: PCI-DSS compliance via Stripe
7. **CORS**: Whitelist specific domains only
8. **HTTPS**: Enforce HTTPS everywhere

---

## Performance Optimization

1. **Caching**: Redis for hot data (trending videos, popular venues)
2. **CDN**: Cloudflare for video delivery
3. **Database**: Index on common queries (category, location, date)
4. **Video Processing**: Async queue (BullMQ or Inngest)
5. **Pagination**: Cursor-based for infinite scroll
6. **Compression**: Gzip/Brotli for API responses

---

## Ready to Deploy! 🚀

All frontend components are built. Backend API just needs implementation following this spec.

Estimated development time: **4-6 weeks** for complete backend + integration.

