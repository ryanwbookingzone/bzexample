# Detailed Agent Breakdown: Phase 1 Implementation
## 12 Agents, 144 Subtasks, 6 Weeks

**Project:** Hospitality ONE ERP - Phase 1 (Localhost UI with Sample Data)  
**Total Agents:** 12  
**Total Subtasks:** 144  
**Timeline:** 6 weeks (30 working days)

---

## 📊 Agent Summary

| Agent Group | Agent # | Agent Name | Subtasks | Est. Hours | Priority |
|-------------|---------|------------|----------|------------|----------|
| **Foundation** | 1.1 | Frappe Setup | 10 | 4-6h | 🔴 Critical |
| | 1.2 | Core DocTypes | 12 | 8-12h | 🔴 Critical |
| | 1.3 | Sample Data | 12 | 6-8h | 🔴 Critical |
| **Voice** | 2.1 | 11 Labs Integration | 12 | 12-16h | 🔴 Critical |
| | 2.2 | Voice UI Components | 12 | 10-14h | 🔴 Critical |
| **Booking** | 3.1 | Booking Flow | 12 | 14-18h | 🔴 Critical |
| | 3.2 | Check-In Flow | 12 | 12-16h | 🔴 Critical |
| **CinemaPro** | 4.1 | CinemaPro Core | 13 | 10-14h | 🟡 High |
| | 4.2 | CinemaPro UI | 12 | 12-16h | 🟡 High |
| **AI** | 5.1 | AI Intent Recognition | 12 | 10-14h | 🟡 High |
| | 5.2 | Multi-Service Booking | 12 | 12-16h | 🟡 High |
| **CRM** | 6.1 | CRM Demo | 12 | 14-18h | 🟢 Medium |

**Total:** 12 agents, 144 subtasks, ~140-180 hours

---

## 🤖 Agent 1.1: Frappe Environment Setup

**Agent Type:** DevOps/Backend  
**Priority:** 🔴 Critical  
**Estimated Time:** 4-6 hours  
**Dependencies:** None  
**Blocks:** All other agents

### Subtasks (10)

1. **Install Frappe Bench CLI**
   - Check Python 3.11+ installed
   - Install frappe-bench via pip
   - Verify installation: `bench --version`
   - Document installation steps

2. **Initialize Bench Directory**
   - Create project directory: `~/frappe-projects/hospitality-one`
   - Run: `bench init --frappe-branch version-15 frappe-bench`
   - Wait for installation (10-20 minutes)
   - Verify bench directory structure

3. **Create Development Site**
   - Navigate to bench directory
   - Run: `bench new-site hospitality-one.local`
   - Set admin password
   - Configure MariaDB connection
   - Verify site creation

4. **Install ERPNext App**
   - Run: `bench get-app erpnext --branch version-15`
   - Run: `bench --site hospitality-one.local install-app erpnext`
   - Wait for installation
   - Verify ERPNext modules visible

5. **Create Custom App**
   - Run: `bench new-app hospitality_suite`
   - Enter app details:
     - App Name: `hospitality_suite`
     - App Title: `Hospitality Suite`
     - Description: `Custom hospitality and entertainment modules`
     - Publisher: `Your Company`
   - Verify app directory created

6. **Install Custom App**
   - Run: `bench --site hospitality-one.local install-app hospitality_suite`
   - Verify app installed
   - Check app appears in installed apps list

7. **Configure Site Settings**
   - Set timezone
   - Configure email settings (optional for Phase 1)
   - Set up basic company
   - Configure currency
   - Set default language

8. **Set Up Development Database**
   - Verify MariaDB running
   - Check database connection
   - Create backup script
   - Document database credentials

9. **Create Git Repository**
   - Initialize Git: `git init`
   - Create `.gitignore` for Frappe
   - Create initial commit
   - Set up remote repository (optional)
   - Document Git workflow

10. **Document Setup Process**
    - Create `SETUP.md` with step-by-step instructions
    - Document common issues and solutions
    - Create troubleshooting guide
    - Add setup verification checklist

### Deliverables
- ✅ Frappe Bench installed and working
- ✅ Site `hospitality-one.local` accessible at `http://localhost:8000`
- ✅ ERPNext installed
- ✅ Custom app `hospitality_suite` created and installed
- ✅ Git repository initialized
- ✅ Setup documentation complete

### Success Criteria
- Can access site at `http://localhost:8000`
- Can login as Administrator
- ERPNext modules visible
- Custom app visible in installed apps
- Git repository initialized

---

## 🤖 Agent 1.2: Core DocTypes Creation

**Agent Type:** Backend Developer  
**Priority:** 🔴 Critical  
**Estimated Time:** 8-12 hours  
**Dependencies:** Agent 1.1 (Frappe Setup)  
**Blocks:** Agent 1.3 (Sample Data), Agent 3.1 (Booking Flow)

### Subtasks (12)

1. **Create Outlet DocType**
   - DocType Name: `Outlet`
   - Module: `Hospitality Suite`
   - Fields:
     - `outlet_name` (Data, Required)
     - `outlet_code` (Data, Unique)
     - `outlet_type` (Select: Bowling, Arcade, Restaurant, Cinema, Hotel, Spa, Golf, Water Park)
     - `warehouse` (Link: Warehouse)
     - `address` (Small Text)
     - `phone` (Data)
     - `email` (Data)
     - `status` (Select: Active, Inactive)
   - Save and create

2. **Create Service DocType**
   - DocType Name: `Service`
   - Module: `Hospitality Suite`
   - Fields:
     - `service_name` (Data, Required)
     - `service_code` (Data, Unique)
     - `service_category` (Link: Service Category)
     - `description` (Text Editor)
     - `active` (Check)
   - Save and create

3. **Create Service Category DocType**
   - DocType Name: `Service Category`
   - Module: `Hospitality Suite`
   - Fields:
     - `category_name` (Data, Required)
     - `category_code` (Data, Unique)
     - `description` (Text Editor)
   - Save and create

4. **Create Service Item DocType**
   - DocType Name: `Service Item`
   - Module: `Hospitality Suite`
   - Fields:
     - `service_item_name` (Data, Required)
     - `service_item_code` (Data, Unique)
     - `service` (Link: Service)
     - `item` (Link: Item)
     - `outlet` (Link: Outlet)
     - `price` (Currency)
     - `duration_minutes` (Int)
     - `capacity` (Int)
     - `active` (Check)
   - Save and create

5. **Create Booking DocType**
   - DocType Name: `Booking`
   - Module: `Hospitality Suite`
   - Is Submittable: Yes
   - Fields:
     - `booking_number` (Data, Unique, Auto-generated)
     - `customer` (Link: Customer, Required)
     - `outlet` (Link: Outlet, Required)
     - `service_item` (Link: Service Item, Required)
     - `booking_date` (Date, Required)
     - `booking_time` (Time, Required)
     - `duration_minutes` (Int)
     - `guests` (Table: Booking Guest)
     - `addon_items` (Table: Booking Addon Item)
     - `total_amount` (Currency, Calculated)
     - `status` (Select: Pending, Confirmed, Checked In, Completed, Cancelled)
     - `payment_status` (Select: Unpaid, Paid, Partially Paid, Refunded)
     - `notes` (Text Editor)
   - Save and create

6. **Create Booking Guest DocType (Child Table)**
   - DocType Name: `Booking Guest`
   - Module: `Hospitality Suite`
   - Is Child Table: Yes
   - Fields:
     - `parent` (Dynamic Link: Booking)
     - `guest_name` (Data, Required)
     - `guest_email` (Data)
     - `guest_phone` (Data)
     - `age` (Int)
   - Save and create

7. **Create Booking Addon Item DocType (Child Table)**
   - DocType Name: `Booking Addon Item`
   - Module: `Hospitality Suite`
   - Is Child Table: Yes
   - Fields:
     - `parent` (Dynamic Link: Booking)
     - `item` (Link: Item)
     - `item_name` (Data)
     - `quantity` (Int)
     - `unit_price` (Currency)
     - `total_price` (Currency, Calculated)
   - Save and create

8. **Create Venue DocType**
   - DocType Name: `Venue`
   - Module: `Hospitality Suite`
   - Fields:
     - `venue_name` (Data, Required)
     - `venue_code` (Data, Unique)
     - `outlet` (Link: Outlet)
     - `venue_type` (Select: Room, Table, Lane, Bay, Court, Screen)
     - `capacity` (Int)
     - `status` (Select: Available, Occupied, Maintenance)
   - Save and create

9. **Enhance Customer DocType (ERPNext)**
   - Add custom fields to Customer:
     - `hs_guest_type` (Select: Regular, VIP, Member)
     - `hs_preferences` (JSON)
     - `hs_loyalty_points` (Int)
     - `hs_total_bookings` (Int, Calculated)
     - `hs_total_spent` (Currency, Calculated)
   - Save changes

10. **Set Up Relationships**
    - Link Outlet → Warehouse
    - Link Service Item → Item
    - Link Booking → Customer
    - Link Booking → Outlet
    - Link Booking → Service Item
    - Verify relationships work

11. **Configure Field Validations**
    - Add validations to Booking:
      - Booking date cannot be in past (except for admin)
      - Guests count cannot exceed capacity
      - Total amount must be positive
    - Add validations to Service Item:
      - Price must be positive
      - Capacity must be positive
    - Test validations

12. **Create Print Formats**
    - Create Booking Confirmation print format
    - Create Booking Receipt print format
    - Add company logo
    - Format fields nicely
    - Test print formats

### Deliverables
- ✅ All core DocTypes created
- ✅ Relationships configured
- ✅ Validations working
- ✅ Print formats created
- ✅ Forms functional

### Success Criteria
- Can create Outlet records
- Can create Service Item records
- Can create Booking records
- Relationships work correctly
- Validations prevent invalid data
- Print formats render correctly

---

## 🤖 Agent 1.3: Sample Data Generator

**Agent Type:** Backend Developer / Data Engineer  
**Priority:** 🔴 Critical  
**Estimated Time:** 6-8 hours  
**Dependencies:** Agent 1.2 (Core DocTypes)  
**Blocks:** All UI agents (need data to display)

### Subtasks (12)

1. **Create Sample Data Script**
   - Create `generate_sample_data.py` in app directory
   - Import Frappe framework
   - Create main function
   - Add command-line arguments (--outlets, --bookings, etc.)
   - Add progress indicators

2. **Generate Sample Outlets (5-10)**
   - Create outlets:
     - "Strike Zone Bowling" (Bowling)
     - "Arcade Paradise" (Arcade)
     - "The Grand Restaurant" (Restaurant)
     - "CinemaMax Theater" (Cinema)
     - "Grand Hotel" (Hotel)
     - "Serenity Spa" (Spa)
     - "Eagle Golf Club" (Golf)
     - "Splash Water Park" (Water Park)
   - Link to ERPNext Warehouses
   - Set realistic addresses and contact info

3. **Generate Sample Services (10-20)**
   - Create services:
     - "Bowling Lane Rental"
     - "Arcade Game Card"
     - "Restaurant Table Reservation"
     - "Movie Ticket"
     - "Hotel Room"
     - "Spa Treatment"
     - "Golf Tee Time"
     - "Water Park Admission"
   - Link to Service Categories
   - Add descriptions

4. **Generate Sample Service Categories (5-10)**
   - Create categories:
     - "Entertainment"
     - "Dining"
     - "Accommodation"
     - "Recreation"
     - "Wellness"
   - Add descriptions

5. **Generate Sample Service Items (50-100)**
   - Create service items for each service:
     - Bowling: "Lane 1", "Lane 2", ..., "Lane 20"
     - Arcade: "$25 Game Card", "$50 Game Card", "$100 Game Card"
     - Restaurant: "Table 1", "Table 2", ..., "Table 30"
     - Cinema: Movie tickets for different showtimes
     - Hotel: "Standard Room", "Deluxe Room", "Suite"
     - Spa: "Massage", "Facial", "Manicure", "Pedicure"
     - Golf: "Tee Time 8 AM", "Tee Time 10 AM", etc.
     - Water Park: "Day Pass", "Season Pass"
   - Set realistic prices
   - Link to Outlets

6. **Generate Sample Customers/Guest Profiles (100-200)**
   - Create customers with:
     - Realistic names (use Faker library)
     - Email addresses
     - Phone numbers
     - Addresses
     - Mix of guest types (Regular, VIP, Member)
     - Various loyalty points
     - Purchase histories
   - Link to ERPNext Customer DocType

7. **Generate Sample Bookings (500-1000)**
   - Create bookings with:
     - Past bookings (last 6 months): 300-400
     - Current bookings (today, this week): 100-200
     - Future bookings (next 3 months): 100-200
     - Various statuses:
       - Confirmed: 60%
       - Completed: 20%
       - Cancelled: 10%
       - Pending: 10%
     - Various payment statuses
     - Realistic dates and times
     - Link to customers, outlets, service items
   - Add guests to bookings (1-8 guests per booking)
   - Add addon items to some bookings

8. **Generate Sample Venues (20-50)**
   - Create venues:
     - Bowling lanes (20)
     - Restaurant tables (30)
     - Hotel rooms (50)
     - Golf tee times (various)
   - Link to outlets
   - Set capacities
   - Set statuses (mostly Available, some Occupied)

9. **Create Realistic Relationships**
   - Link bookings to customers (some customers have multiple bookings)
   - Link bookings to outlets
   - Link bookings to service items
   - Link service items to services
   - Link services to categories
   - Link outlets to warehouses
   - Ensure referential integrity

10. **Generate Date Ranges**
    - Past bookings: 6 months ago to yesterday
    - Current bookings: Today to end of week
    - Future bookings: Tomorrow to 3 months ahead
    - Distribute bookings realistically (more on weekends, evenings)
    - Add some recurring bookings

11. **Create Booking Status Distribution**
    - Confirmed: 60% (300-600 bookings)
    - Completed: 20% (100-200 bookings)
    - Cancelled: 10% (50-100 bookings)
    - Pending: 10% (50-100 bookings)
    - Ensure status makes sense with dates (past = completed/cancelled, future = confirmed/pending)

12. **Add Sample Addon Items**
    - Add addon items to 30-40% of bookings:
      - Shoe rental (bowling)
      - Food items (restaurant)
      - Concessions (cinema)
      - Room service (hotel)
      - Equipment rental (golf)
    - Set realistic quantities and prices

### Deliverables
- ✅ Sample data script (`generate_sample_data.py`)
- ✅ Database populated with realistic data:
  - 5-10 Outlets
  - 10-20 Services
  - 5-10 Service Categories
  - 50-100 Service Items
  - 100-200 Customers
  - 500-1000 Bookings
  - 20-50 Venues
- ✅ All relationships correct
- ✅ Historical and future data present

### Success Criteria
- Script runs without errors
- All DocTypes have sample data
- Relationships are correct
- Data is realistic and varied
- Can query and display data in UI

---

## 🤖 Agent 2.1: 11 Labs Voice Integration

**Agent Type:** Backend Developer / Voice Engineer  
**Priority:** 🔴 Critical  
**Estimated Time:** 12-16 hours  
**Dependencies:** Agent 1.1 (Frappe Setup)  
**Blocks:** Agent 2.2 (Voice UI), Agent 3.1 (Booking Flow)

### Subtasks (12)

1. **Set Up 11 Labs API Credentials**
   - Sign up for 11 Labs account (or use existing)
   - Get API key
   - Create voice clone (or use default voice)
   - Store credentials securely (environment variables)
   - Document API key setup

2. **Install 11 Labs Python SDK**
   - Install: `pip install elevenlabs`
   - Verify installation
   - Test basic API connection
   - Document SDK usage

3. **Create Voice Service Module**
   - Create `hospitality_suite/hospitality_suite/services/voice_service.py`
   - Create `VoiceService` class
   - Add initialization method
   - Add API key validation
   - Add error handling

4. **Implement Voice-to-Text (Speech Recognition)**
   - Research speech recognition options:
     - Option 1: Use browser Web Speech API (frontend)
     - Option 2: Use 11 Labs speech-to-text (if available)
     - Option 3: Use Google Speech-to-Text API
     - Option 4: Use OpenAI Whisper API
   - Implement chosen solution
   - Create `speech_to_text()` method
   - Handle audio input (microphone, file upload)
   - Return transcribed text
   - Add error handling

5. **Implement Text-to-Speech (Voice Synthesis)**
   - Use 11 Labs text-to-speech API
   - Create `text_to_speech()` method
   - Convert text to audio stream
   - Return audio data (MP3/WAV)
   - Add voice selection (different voices for different contexts)
   - Add error handling

6. **Create Voice Command Parser**
   - Create `voice_command_parser.py` module
   - Parse natural language commands:
     - "Show me bookings for today"
     - "Check in John Smith"
     - "Create a booking for bowling tonight at 7 PM"
   - Extract intent (show, check-in, create)
   - Extract entities (date, time, service, customer)
   - Return structured command object
   - Add fuzzy matching for entity extraction

7. **Create Voice Response Generator**
   - Create `voice_response_generator.py` module
   - Generate natural language responses:
     - "I found 3 bookings for today..."
     - "Checking in John Smith..."
     - "Booking created successfully..."
   - Use templates with variable substitution
   - Add personality to responses (friendly, professional)
   - Return text ready for TTS

8. **Set Up WebSocket for Real-Time Voice**
   - Create WebSocket endpoint in Frappe
   - Handle WebSocket connections
   - Stream audio data (voice input/output)
   - Handle connection lifecycle
   - Add reconnection logic
   - Test WebSocket connection

9. **Create Voice Interaction State Machine**
   - Create `voice_state_machine.py` module
   - Define states:
     - IDLE (waiting for command)
     - LISTENING (receiving audio)
     - PROCESSING (understanding command)
     - EXECUTING (performing action)
     - SPEAKING (responding)
   - Handle state transitions
   - Maintain conversation context
   - Add state persistence

10. **Implement Voice Session Management**
    - Create `voice_session.py` module
    - Track active voice sessions
    - Store conversation history per session
    - Maintain context across multiple turns
    - Handle session timeout
    - Clean up expired sessions

11. **Create Voice Command Routing**
    - Create `voice_router.py` module
    - Route commands to appropriate handlers:
      - Booking commands → Booking handler
      - Check-in commands → Check-in handler
      - Query commands → Query handler
    - Create handler interface
    - Implement booking handler
    - Implement check-in handler
    - Implement query handler
    - Add fallback handler (unknown commands)

12. **Add Error Handling and Fallbacks**
    - Handle API errors gracefully
    - Add retry logic for failed API calls
    - Provide fallback responses ("I didn't understand, please try again")
    - Log errors for debugging
    - Add user-friendly error messages
    - Test error scenarios

### Deliverables
- ✅ 11 Labs integrated
- ✅ Voice-to-text working
- ✅ Text-to-speech working
- ✅ Voice command parser
- ✅ Voice response generator
- ✅ WebSocket for real-time voice
- ✅ Voice state machine
- ✅ Voice session management
- ✅ Voice command routing
- ✅ Error handling

### Success Criteria
- Can speak commands and system understands
- System responds with natural voice
- Voice commands execute correctly
- Conversation context maintained
- Error handling works gracefully

---

## 🤖 Agent 2.2: Voice-First UI Components

**Agent Type:** Frontend Developer  
**Priority:** 🔴 Critical  
**Estimated Time:** 10-14 hours  
**Dependencies:** Agent 2.1 (11 Labs Integration)  
**Blocks:** Agent 3.1 (Booking Flow), Agent 3.2 (Check-In Flow)

### Subtasks (12)

1. **Create Floating Voice Button Component**
   - Create `voice_button.js` component
   - Position: Bottom-right corner
   - States:
     - IDLE (default, microphone icon)
     - LISTENING (animated, pulsing)
     - PROCESSING (spinner)
     - SPEAKING (sound waves animation)
   - Click to activate/deactivate
   - Visual feedback for each state
   - Responsive design (mobile-friendly)

2. **Create Voice Chat Panel Component**
   - Create `voice_chat_panel.js` component
   - Slide-up panel from bottom
   - Display conversation history
   - Show user commands and AI responses
   - Visual indicators for voice states
   - Scrollable conversation area
   - Close/minimize button
   - Responsive design

3. **Create Voice Command Display Component**
   - Create `voice_command_display.js` component
   - Show current command being processed
   - Display recognized text
   - Show confidence level (if available)
   - Highlight extracted entities
   - Visual feedback during processing

4. **Create Visual Confirmation Components**
   - Create `visual_confirmation.js` component
   - Display confirmation for voice actions:
     - "Booking created" → Show booking card
     - "Check-in complete" → Show success message
     - "Found 3 bookings" → Show booking list
   - Animate appearance
   - Auto-dismiss after delay
   - Click to view details

5. **Create Voice Context Visualizers**
   - Create `voice_context_visualizer.js` component
   - Show relevant data during voice conversation:
     - When discussing bookings → Show booking calendar
     - When discussing revenue → Show revenue chart
     - When discussing customer → Show customer profile
   - Update visuals based on voice context
   - Smooth transitions
   - Highlight relevant data

6. **Create Voice Status Indicators**
   - Create `voice_status_indicator.js` component
   - Visual indicators:
     - LISTENING: Pulsing microphone icon
     - PROCESSING: Spinner with "Processing..."
     - SPEAKING: Sound waves animation
     - ERROR: Error icon with message
   - Position: Near voice button or in chat panel
   - Clear visual feedback

7. **Create Voice Command History Display**
   - Create `voice_history.js` component
   - Show recent voice commands
   - Show command results
   - Allow replay of commands
   - Search/filter history
   - Clear history option
   - Export history (optional)

8. **Create Visual Hints for Voice Commands**
   - Create `voice_hints.js` component
   - Display suggested voice commands:
     - "Try saying: 'Show bookings for today'"
     - "You can say: 'Check in John Smith'"
   - Show hints based on current context
   - Dismissible hints
   - Helpful and non-intrusive

9. **Style Voice UI Components**
   - Create `voice_ui.css` stylesheet
   - Modern, clean design
   - Consistent with Frappe UI
   - Smooth animations
   - Accessible (WCAG compliant)
   - Dark mode support (optional)
   - Brand colors

10. **Add Animations and Transitions**
    - Add CSS animations:
      - Button pulse (listening)
      - Panel slide-up
      - Card fade-in
      - Status transitions
    - Smooth transitions between states
    - Performance optimized
    - Test on different browsers

11. **Create Mobile-Responsive Voice UI**
    - Optimize for mobile devices
    - Touch-friendly buttons (44x44px minimum)
    - Responsive panel sizing
    - Mobile-specific layouts
    - Test on iOS and Android
    - Handle mobile browser limitations

12. **Test Voice UI Across Browsers**
    - Test on Chrome, Firefox, Safari, Edge
    - Test Web Speech API compatibility
    - Test WebSocket connections
    - Test audio playback
    - Fix browser-specific issues
    - Document browser requirements

### Deliverables
- ✅ Floating voice button
- ✅ Voice chat panel
- ✅ Voice command display
- ✅ Visual confirmation components
- ✅ Voice context visualizers
- ✅ Voice status indicators
- ✅ Voice command history
- ✅ Voice hints
- ✅ Styled components
- ✅ Animations and transitions
- ✅ Mobile-responsive design
- ✅ Cross-browser tested

### Success Criteria
- Voice button visible and functional
- Chat panel opens/closes smoothly
- Visual feedback during voice interactions
- Components responsive on mobile
- Works across major browsers
- Animations smooth and performant

---

## 🤖 Agent 3.1: Booking Flow (Voice + Visual)

**Agent Type:** Full-Stack Developer  
**Priority:** 🔴 Critical  
**Estimated Time:** 14-18 hours  
**Dependencies:** Agent 1.2 (DocTypes), Agent 1.3 (Sample Data), Agent 2.1 (Voice), Agent 2.2 (Voice UI)  
**Blocks:** None (core feature)

### Subtasks (12)

1. **Create Booking Voice Commands Handler**
   - Create `booking_voice_handler.py` module
   - Handle voice commands:
     - "Create a booking for bowling tonight at 7 PM"
     - "Book a table for 4 at the restaurant"
     - "I want to book a movie ticket"
   - Parse command to extract:
     - Service type
     - Date/time
     - Number of guests
     - Additional details
   - Return structured booking data
   - Add validation

2. **Create Visual Booking Form**
   - Create `booking_form.html` page
   - Create `booking_form.js` component
   - Form fields:
     - Customer selection (search/autocomplete)
     - Outlet selection
     - Service selection
     - Service Item selection
     - Date picker
     - Time picker
     - Guest count
     - Addon items selector
   - Form validation
   - Submit handler

3. **Create Service Selection Interface**
   - Create `service_selector.js` component
   - Display available services
   - Filter by outlet
   - Search services
   - Visual cards for each service
   - Click to select
   - Show service details on hover
   - Responsive grid layout

4. **Create Time Slot Picker (Visual)**
   - Create `time_slot_picker.js` component
   - Display available time slots
   - Visual calendar view
   - Time slot grid
   - Show availability (green=available, red=booked)
   - Click to select time slot
   - Show capacity remaining
   - Filter by date

5. **Create Guest Count Selector**
   - Create `guest_count_selector.js` component
   - Number input with +/- buttons
   - Validate against capacity
   - Show max capacity warning
   - Visual feedback
   - Link to guest details form

6. **Create Addon Items Selector**
   - Create `addon_items_selector.js` component
   - Display available addon items
   - Checkbox selection
   - Quantity selector per item
   - Price display
   - Total calculation
   - Visual cards for items

7. **Integrate Voice with Visual Form**
   - Connect voice commands to form
   - Auto-fill form fields from voice
   - Visual feedback when voice fills fields
   - Allow manual override
   - Show voice command in form
   - Confirm voice input

8. **Create Booking Confirmation Screen**
   - Create `booking_confirmation.html` page
   - Display booking summary:
     - Booking number
     - Service details
     - Date/time
     - Guests
     - Total amount
     - Payment status
   - Visual confirmation animation
   - Print/email options
   - "Create Another" button

9. **Create Booking Summary Display**
   - Create `booking_summary.js` component
   - Show booking details in card format
   - Editable fields (if allowed)
   - Status badge
   - Action buttons (edit, cancel, check-in)
   - Responsive layout

10. **Add Visual Feedback During Voice Booking**
    - Show progress indicators:
      - "Understanding your request..."
      - "Checking availability..."
      - "Creating booking..."
    - Visual updates as voice processes
    - Error messages if voice fails
    - Success animation

11. **Create Booking Calendar View**
    - Create `booking_calendar.js` component
    - Use FullCalendar.js or custom calendar
    - Display bookings on calendar
    - Color-code by status
    - Click to view booking details
    - Filter by outlet/service
    - Month/week/day views
    - Drag-and-drop to reschedule (optional)

12. **Test End-to-End Booking Flow**
    - Test voice-only booking
    - Test visual-only booking
    - Test voice + visual hybrid
    - Test error scenarios
    - Test validation
    - Test with sample data
    - Document flow

### Deliverables
- ✅ Voice-first booking flow
- ✅ Visual booking form
- ✅ Service selection interface
- ✅ Time slot picker
- ✅ Guest count selector
- ✅ Addon items selector
- ✅ Voice + visual integration
- ✅ Booking confirmation screen
- ✅ Booking summary display
- ✅ Visual feedback
- ✅ Booking calendar view
- ✅ End-to-end tested

### Success Criteria
- Can create booking via voice
- Can create booking via visual form
- Voice and visual work together seamlessly
- Form validation works
- Booking confirmation displays correctly
- Calendar shows bookings
- All flows tested and working

---

## 🤖 Agent 3.2: Check-In Flow (Operator)

**Agent Type:** Full-Stack Developer  
**Priority:** 🔴 Critical  
**Estimated Time:** 12-16 hours  
**Dependencies:** Agent 1.2 (DocTypes), Agent 1.3 (Sample Data), Agent 2.1 (Voice), Agent 2.2 (Voice UI)  
**Blocks:** None (core feature)

### Subtasks (12)

1. **Create Check-In Voice Commands**
   - Create `checkin_voice_handler.py` module
   - Handle voice commands:
     - "Check in John Smith"
     - "Check in booking number BZ-12345"
     - "Who's checking in next?"
   - Parse command to extract:
     - Customer name or booking number
   - Look up booking
   - Return booking details
   - Add validation

2. **Create Visual Check-In Form**
   - Create `checkin_form.html` page
   - Create `checkin_form.js` component
   - Form fields:
     - Customer/booking search
     - Booking details display
     - Guest verification
     - Check-in time (auto-filled)
     - Notes
   - Submit handler
   - Validation

3. **Create Guest Lookup Interface**
   - Create `guest_lookup.js` component
   - Search by:
     - Customer name
     - Booking number
     - Phone number
     - Email
   - Fuzzy search
   - Autocomplete dropdown
   - Display matching results
   - Click to select

4. **Create Booking Display Component**
   - Create `booking_display.js` component
   - Show booking details:
     - Booking number
     - Customer name
     - Service details
     - Date/time
     - Guests
     - Status
   - Visual card layout
   - Highlight if overdue
   - Action buttons

5. **Create Check-In Confirmation Screen**
   - Create `checkin_confirmation.html` page
   - Display confirmation:
     - "Check-in successful!"
     - Booking details
     - Check-in time
     - Next steps (if any)
   - Visual success animation
   - Print receipt option
   - "Check In Next" button

6. **Create Guest Profile Display**
   - Create `guest_profile_display.js` component
   - Show guest information:
     - Name, email, phone
     - Photo (if available)
     - Loyalty status
     - Booking history
     - Preferences
   - Visual profile card
   - Quick actions

7. **Integrate Voice with Check-In Form**
   - Connect voice commands to form
   - Auto-fill from voice
   - Visual feedback
   - Allow manual override
   - Show voice command
   - Confirm voice input

8. **Create Visual Status Updates**
   - Show status changes:
     - "Looking up booking..."
     - "Verifying guest..."
     - "Processing check-in..."
     - "Check-in complete!"
   - Visual progress indicators
   - Error messages if fails
   - Success animation

9. **Create Check-In Success Animation**
   - Create CSS animation
   - Green checkmark animation
   - Confetti effect (optional)
   - Smooth transition
   - Auto-dismiss after 3 seconds
   - Play sound (optional)

10. **Add Visual Hints for Voice Commands**
    - Display hints:
      - "Say: 'Check in [customer name]'"
      - "Say: 'Check in booking [number]'"
    - Context-aware hints
    - Dismissible
    - Helpful

11. **Create Operator Dashboard**
    - Create `operator_dashboard.html` page
    - Show:
      - Today's check-ins
      - Upcoming check-ins
      - Pending check-ins
      - Quick stats
    - Visual cards
    - Click to check in
    - Filter/search
    - Responsive layout

12. **Test Operator Check-In Flow**
    - Test voice-only check-in
    - Test visual-only check-in
    - Test voice + visual hybrid
    - Test error scenarios
    - Test with sample data
    - Test guest lookup
    - Document flow

### Deliverables
- ✅ Voice-first check-in flow
- ✅ Visual check-in form
- ✅ Guest lookup interface
- ✅ Booking display component
- ✅ Check-in confirmation screen
- ✅ Guest profile display
- ✅ Voice + visual integration
- ✅ Visual status updates
- ✅ Success animation
- ✅ Voice hints
- ✅ Operator dashboard
- ✅ End-to-end tested

### Success Criteria
- Can check in via voice
- Can check in via visual form
- Voice and visual work together
- Guest lookup works
- Check-in confirmation displays
- Operator dashboard functional
- All flows tested

---

## 🤖 Agent 4.1: CinemaPro Core

**Agent Type:** Backend Developer  
**Priority:** 🟡 High  
**Estimated Time:** 10-14 hours  
**Dependencies:** Agent 1.1 (Frappe Setup), Agent 1.2 (Core DocTypes)  
**Blocks:** Agent 4.2 (CinemaPro UI)

### Subtasks (13)

1. **Create Movie DocType**
   - DocType Name: `Movie`
   - Module: `Hospitality Suite` → `CinemaPro`
   - Fields:
     - `movie_title` (Data, Required)
     - `movie_code` (Data, Unique)
     - `description` (Text Editor)
     - `genre` (Select: Action, Comedy, Drama, Horror, Sci-Fi, etc.)
     - `rating` (Select: G, PG, PG-13, R, NC-17)
     - `duration_minutes` (Int)
     - `release_date` (Date)
     - `end_date` (Date)
     - `poster_image` (Attach Image)
     - `trailer_url` (Data)
     - `status` (Select: Coming Soon, Now Showing, Ended)
   - Save and create

2. **Create Showtime DocType**
   - DocType Name: `Showtime`
   - Module: `Hospitality Suite` → `CinemaPro`
   - Fields:
     - `movie` (Link: Movie, Required)
     - `screen` (Link: Screen, Required)
     - `show_date` (Date, Required)
     - `show_time` (Time, Required)
     - `format` (Select: 2D, 3D, IMAX, 4DX)
     - `tickets_sold` (Int, Calculated)
     - `capacity` (Int, Link to Screen)
     - `available_seats` (Int, Calculated)
     - `adult_price` (Currency)
     - `child_price` (Currency)
     - `senior_price` (Currency)
     - `student_price` (Currency)
     - `status` (Select: Scheduled, In Progress, Completed, Cancelled)
   - Save and create

3. **Create Screen DocType**
   - DocType Name: `Screen`
   - Module: `Hospitality Suite` → `CinemaPro`
   - Fields:
     - `screen_name` (Data, Required)
     - `screen_number` (Int, Unique)
     - `outlet` (Link: Outlet, Required)
     - `capacity` (Int, Required)
     - `seat_layout` (Link: Seat Layout)
     - `amenities` (Table: Screen Amenity)
     - `status` (Select: Available, Maintenance, Closed)
   - Save and create

4. **Create Seat Layout DocType**
   - DocType Name: `Seat Layout`
   - Module: `Hospitality Suite` → `CinemaPro`
   - Fields:
     - `layout_name` (Data, Required)
     - `screen` (Link: Screen)
     - `layout_json` (JSON, Required) - Stores seat positions
     - `total_seats` (Int, Calculated)
     - `premium_seats` (Int, Calculated)
     - `wheelchair_seats` (Int, Calculated)
   - Save and create

5. **Create Seat DocType**
   - DocType Name: `Seat`
   - Module: `Hospitality Suite` → `CinemaPro`
   - Fields:
     - `seat_number` (Data, Required)
     - `row` (Data, Required)
     - `column` (Int)
     - `seat_layout` (Link: Seat Layout, Required)
     - `seat_type` (Select: Standard, Premium, Wheelchair, Companion)
     - `price_multiplier` (Float, Default: 1.0)
     - `x_position` (Float) - For visual layout
     - `y_position` (Float) - For visual layout
   - Save and create

6. **Create Ticket Booking DocType**
   - DocType Name: `Ticket Booking`
   - Module: `Hospitality Suite` → `CinemaPro`
   - Is Submittable: Yes
   - Fields:
     - `booking_number` (Data, Unique, Auto-generated)
     - `customer` (Link: Customer, Required)
     - `showtime` (Link: Showtime, Required)
     - `tickets` (Table: Ticket)
     - `total_amount` (Currency, Calculated)
     - `payment_status` (Select: Unpaid, Paid, Refunded)
     - `status` (Select: Pending, Confirmed, Cancelled)
     - `qr_code` (Attach Image, Auto-generated)
   - Save and create

7. **Create Ticket DocType (Child Table)**
   - DocType Name: `Ticket`
   - Module: `Hospitality Suite` → `CinemaPro`
   - Is Child Table: Yes
   - Fields:
     - `parent` (Dynamic Link: Ticket Booking)
     - `seat` (Link: Seat)
     - `ticket_type` (Select: Adult, Child, Senior, Student)
     - `price` (Currency)
     - `seat_row` (Data)
     - `seat_number` (Data)
   - Save and create

8. **Create Seat Assignment DocType**
   - DocType Name: `Seat Assignment`
   - Module: `Hospitality Suite` → `CinemaPro`
   - Fields:
     - `showtime` (Link: Showtime, Required)
     - `seat` (Link: Seat, Required)
     - `ticket_booking` (Link: Ticket Booking)
     - `status` (Select: Available, Reserved, Sold, Blocked)
     - `reserved_until` (Datetime) - For temporary holds
   - Save and create

9. **Create Seat Map Visualizer**
   - Create `seat_map_visualizer.js` component
   - Render seat layout from JSON
   - Show seat status (available, reserved, sold)
   - Click to select seats
   - Visual feedback
   - Responsive design
   - Use SVG or Canvas

10. **Generate Sample Movies (20-30)**
    - Create movies:
      - Current releases (10-15)
      - Coming soon (5-10)
      - Past releases (5-10)
    - Add realistic data:
      - Titles, descriptions, genres
      - Ratings, durations
      - Release dates
      - Poster images (placeholder or real)
    - Link to CinemaPro outlet

11. **Generate Sample Screens (5-10)**
    - Create screens:
      - Screen 1-10
      - Various capacities (50-300 seats)
      - Different amenities (IMAX, 3D, recliners)
    - Link to CinemaPro outlet
    - Create seat layouts for each screen

12. **Generate Sample Showtimes (100-200)**
    - Create showtimes:
      - Various movies
      - Different screens
      - Multiple time slots per day
      - Different formats (2D, 3D, IMAX)
      - Various prices
    - Distribute across dates (past, present, future)
    - Link to movies and screens

13. **Generate Sample Seat Layouts**
    - Create seat layouts for each screen
    - Generate JSON layout data
    - Create Seat records
    - Set seat types (standard, premium, wheelchair)
    - Set positions for visual rendering
    - Link to screens

### Deliverables
- ✅ CinemaPro DocTypes created
- ✅ Movie management functional
- ✅ Showtime scheduling functional
- ✅ Seat layout system functional
- ✅ Sample movies (20-30)
- ✅ Sample screens (5-10)
- ✅ Sample showtimes (100-200)
- ✅ Sample seat layouts
- ✅ Seat map visualizer component

### Success Criteria
- Can create movies
- Can create showtimes
- Can create screens
- Seat layouts render correctly
- Sample data realistic
- All relationships work

---

## 🤖 Agent 4.2: CinemaPro UI & Voice

**Agent Type:** Full-Stack Developer  
**Priority:** 🟡 High  
**Estimated Time:** 12-16 hours  
**Dependencies:** Agent 4.1 (CinemaPro Core), Agent 2.1 (Voice), Agent 2.2 (Voice UI)  
**Blocks:** None

### Subtasks (12)

1. **Create Movie Browsing Interface**
   - Create `movie_browser.html` page
   - Create `movie_browser.js` component
   - Display movies in grid/cards
   - Filter by:
     - Genre
     - Rating
     - Status (Now Showing, Coming Soon)
   - Search movies
   - Show movie details on click
   - Responsive layout

2. **Create Showtime Selection Interface**
   - Create `showtime_selector.js` component
   - Display showtimes for selected movie
   - Filter by date
   - Show format (2D, 3D, IMAX)
   - Show available seats
   - Show prices
   - Click to select showtime
   - Visual cards

3. **Create Interactive Seat Map Component**
   - Create `seat_map.js` component
   - Render seat layout
   - Show seat status:
     - Green = Available
     - Red = Sold
     - Yellow = Reserved
     - Blue = Selected
   - Click to select/deselect seats
   - Show seat numbers on hover
   - Show seat types (premium, wheelchair)
   - Visual feedback
   - Responsive design

4. **Create Seat Selection Logic**
   - Create `seat_selection.js` module
   - Handle seat selection
   - Validate seat availability
   - Check seat holds (temporary reservations)
   - Prevent double-booking
   - Update seat map in real-time
   - Calculate total price
   - Handle seat release on timeout

5. **Create Ticket Type Selector**
   - Create `ticket_type_selector.js` component
   - Display ticket types:
     - Adult
     - Child
     - Senior
     - Student
   - Show prices per type
   - Quantity selector per type
   - Total calculation
   - Visual cards

6. **Create Cinema Booking Voice Commands**
   - Create `cinema_voice_handler.py` module
   - Handle voice commands:
     - "Show me movies playing today"
     - "Book tickets for Dune 2 at 7 PM"
     - "Select seats in row F"
   - Parse commands
     - Extract movie, showtime, seats
   - Route to appropriate handlers
   - Return structured data

7. **Integrate Voice with Seat Selection**
   - Connect voice commands to seat map
   - Voice: "Select seats F5, F6, F7"
     - Visual: Highlights those seats
   - Voice: "Show me premium seats"
     - Visual: Highlights premium seats
   - Voice: "Select best available seats"
     - Visual: Auto-selects best seats
   - Visual feedback for voice commands

8. **Create Visual Feedback for Seat Selection**
   - Show selection progress:
     - "Selecting seats..."
     - "Seats selected: F5, F6, F7"
     - "Total: $45.00"
   - Visual highlights
   - Price update animation
   - Seat count display
   - Error messages if seat unavailable

9. **Create Cinema Booking Confirmation**
   - Create `cinema_booking_confirmation.html` page
   - Display confirmation:
     - Booking number
     - Movie title
     - Showtime
     - Seats selected
     - Ticket types and quantities
     - Total amount
     - QR code
   - Visual confirmation animation
   - Print/email ticket options

10. **Create Cinema Dashboard**
    - Create `cinema_dashboard.html` page
    - Show:
      - Today's showtimes
      - Movies now showing
      - Ticket sales summary
      - Occupancy rates
      - Revenue by movie
    - Visual charts
    - Click to drill down
    - Responsive layout

11. **Add Voice Narration for Seat Map**
    - Voice describes seat map:
      - "Screen layout showing 200 seats..."
      - "Row F has premium seats..."
      - "Seats F5, F6, F7 are available..."
    - Context-aware narration
    - Natural language descriptions
    - Helpful for accessibility

12. **Test Cinema Booking Flow**
    - Test movie browsing
    - Test showtime selection
    - Test seat selection (visual)
    - Test seat selection (voice)
    - Test voice + visual hybrid
    - Test booking confirmation
    - Test with sample data
    - Document flow

### Deliverables
- ✅ Movie browsing interface
- ✅ Showtime selection interface
- ✅ Interactive seat map
- ✅ Seat selection logic
- ✅ Ticket type selector
- ✅ Cinema voice commands
- ✅ Voice + visual integration
- ✅ Visual feedback
- ✅ Booking confirmation
- ✅ Cinema dashboard
- ✅ Voice narration
- ✅ End-to-end tested

### Success Criteria
- Can browse movies
- Can select showtimes
- Can select seats (visual and voice)
- Seat map renders correctly
- Booking confirmation works
- Voice commands work
- Dashboard displays data

---

## 🤖 Agent 5.1: AI Intent Recognition

**Agent Type:** Backend Developer / AI Engineer  
**Priority:** 🟡 High  
**Estimated Time:** 10-14 hours  
**Dependencies:** Agent 1.1 (Frappe Setup), Agent 2.1 (Voice)  
**Blocks:** Agent 5.2 (Multi-Service Booking)

### Subtasks (12)

1. **Set Up AI API (OpenAI/Claude or Mock)**
   - Option 1: Use OpenAI GPT-4 API
   - Option 2: Use Anthropic Claude API
   - Option 3: Create mock API for Phase 1
   - Set up API credentials
   - Install SDK (openai, anthropic)
   - Test API connection
   - Document API setup

2. **Create Intent Recognition Module**
   - Create `intent_recognition.py` module
   - Create `IntentRecognizer` class
   - Define intent types:
     - BOOKING (create booking)
     - CHECK_IN (check in guest)
     - QUERY (ask question)
     - CANCEL (cancel booking)
     - MODIFY (modify booking)
   - Implement recognition logic
   - Return intent object

3. **Create Entity Extraction**
   - Create `entity_extraction.py` module
   - Extract entities:
     - Dates ("today", "tomorrow", "next week", "January 15")
     - Times ("7 PM", "evening", "afternoon")
     - Services ("bowling", "restaurant", "movie")
     - Customers ("John Smith", "customer 123")
     - Numbers (guest count, booking number)
   - Use regex + NLP
   - Return structured entities

4. **Create Intent Classification**
   - Create `intent_classifier.py` module
   - Classify user intent from text
   - Use AI API or rule-based
   - Return intent type + confidence
   - Handle ambiguous intents
   - Provide fallback

5. **Create Sample Intents**
   - Define sample intents:
     - "Show me bookings for today" → QUERY
     - "Check in John Smith" → CHECK_IN
     - "Create a booking for bowling tonight" → BOOKING
     - "Cancel booking BZ-12345" → CANCEL
     - "What's our revenue today?" → QUERY
   - Create intent examples database
   - Use for training/testing

6. **Create Intent-to-Action Mapper**
   - Create `intent_action_mapper.py` module
   - Map intents to actions:
     - BOOKING → create_booking()
     - CHECK_IN → check_in_guest()
     - QUERY → execute_query()
     - CANCEL → cancel_booking()
   - Return action function
   - Handle unknown intents

7. **Create AI Response Generator**
   - Create `ai_response_generator.py` module
   - Generate natural language responses
   - Use AI API or templates
   - Personalize responses
   - Add context
   - Return response text

8. **Create Context Management**
   - Create `context_manager.py` module
   - Maintain conversation context
   - Store user session data
   - Track conversation history
   - Provide context to AI
   - Handle context expiration

9. **Create Conversation History**
   - Create `conversation_history.py` module
   - Store conversation turns
   - Link to user session
   - Retrieve history for context
   - Limit history length
   - Clean up old history

10. **Add Voice Integration for AI**
    - Connect AI to voice system
    - Voice input → AI processing → Voice output
    - Handle voice-specific intents
    - Add voice context
    - Test voice + AI flow

11. **Create Visual AI Response Display**
    - Create `ai_response_display.js` component
    - Display AI responses visually
    - Show intent recognized
    - Show entities extracted
    - Show confidence level
    - Show action taken
    - Visual feedback

12. **Test AI Intent Recognition**
    - Test with sample queries
    - Test intent classification accuracy
    - Test entity extraction
    - Test response generation
    - Test voice integration
    - Test error handling
    - Document results

### Deliverables
- ✅ AI API integrated (or mocked)
- ✅ Intent recognition module
- ✅ Entity extraction
- ✅ Intent classification
- ✅ Intent-to-action mapper
- ✅ AI response generator
- ✅ Context management
- ✅ Conversation history
- ✅ Voice integration
- ✅ Visual response display
- ✅ Tested and working

### Success Criteria
- Recognizes common intents (>90% accuracy)
- Extracts entities correctly
- Generates natural responses
- Maintains conversation context
- Works with voice
- Visual feedback works

---

## 🤖 Agent 5.2: Multi-Service Booking Demo

**Agent Type:** Full-Stack Developer / AI Engineer  
**Priority:** 🟡 High  
**Estimated Time:** 12-16 hours  
**Dependencies:** Agent 5.1 (AI Intent Recognition), Agent 1.2 (DocTypes)  
**Blocks:** None

### Subtasks (12)

1. **Create Multi-Service Booking DocType**
   - DocType Name: `Multi Service Booking`
   - Module: `Hospitality Suite` → `AI Orchestration`
   - Fields:
     - `booking_group_id` (Data, Unique)
     - `customer` (Link: Customer, Required)
     - `intent_type` (Select: Vacation, Business Trip, Event, Single Service)
     - `destination` (Data)
     - `start_date` (Date)
     - `end_date` (Date)
     - `total_cost` (Currency, Calculated)
     - `status` (Select: Planning, Confirmed, In Progress, Completed, Cancelled)
     - `bookings` (Table: Vendor Booking)
     - `itinerary` (Link: Itinerary)
     - `preferences` (JSON)
     - `ai_confidence_score` (Float)
   - Save and create

2. **Create Service Coordination Logic**
   - Create `service_coordinator.py` module
   - Coordinate multiple bookings
   - Check for conflicts
     - Time conflicts
     - Location conflicts
     - Capacity conflicts
   - Resolve conflicts automatically
   - Optimize timing
   - Return coordinated bookings

3. **Create Vacation Plan Generator**
   - Create `vacation_planner.py` module
   - Generate vacation plans from intent
   - Search for services:
     - Hotels
     - Restaurants
     - Activities
     - Transportation
   - Create combinations
   - Score combinations
   - Return top 3 plans

4. **Create Service Search (Mock)**
   - Create `service_search.py` module
   - Mock service search:
     - Hotels (10-20 options)
     - Restaurants (10-20 options)
     - Activities (10-20 options)
   - Return mock results
   - Realistic data structure
   - Filter by criteria (date, location, budget)

5. **Create Service Combination Scorer**
   - Create `combination_scorer.py` module
   - Score service combinations:
     - Price (lower is better, within budget)
     - Rating (higher is better)
     - Preference match
     - Availability
     - Vendor reliability
   - Return scored combinations
   - Sort by score

6. **Create Itinerary Generator**
   - Create `itinerary_generator.py` module
   - Generate unified itinerary
   - Order events chronologically
   - Add travel time between events
   - Add notes and instructions
   - Create visual timeline
   - Return itinerary object

7. **Create Visual Vacation Plan Display**
   - Create `vacation_plan_display.js` component
   - Display vacation plan:
     - Timeline view
     - Service cards
     - Map view (if locations available)
     - Cost breakdown
     - Booking status
   - Visual cards
   - Click to view details
   - Responsive layout

8. **Create Voice Commands for Vacation Planning**
   - Create `vacation_voice_handler.py` module
   - Handle voice commands:
     - "I want to visit Miami next weekend. Book me a hotel, restaurant, and activity."
     - "Plan a vacation to New York for 3 days"
   - Parse complex intents
   - Extract multiple services
   - Generate vacation plan
   - Return plan options

9. **Generate Sample Multi-Service Bookings**
   - Create sample bookings:
     - Vacation bookings (10-20)
     - Business trip bookings (5-10)
     - Event bookings (5-10)
   - Link multiple services
   - Create itineraries
   - Set realistic dates
   - Various statuses

10. **Create Visual Itinerary View**
    - Create `itinerary_view.js` component
    - Display itinerary:
      - Timeline (vertical or horizontal)
      - Events with times
      - Locations (if available)
      - Travel time between events
      - Notes
    - Visual timeline
    - Click to view event details
    - Print itinerary option

11. **Create Service Conflict Detection**
    - Create `conflict_detector.py` module
    - Detect conflicts:
      - Time overlaps
      - Location too far apart
      - Capacity exceeded
    - Visualize conflicts
    - Suggest resolutions
    - Auto-resolve when possible

12. **Test Multi-Service Booking Flow**
    - Test vacation planning
    - Test service coordination
    - Test conflict detection
    - Test itinerary generation
    - Test voice commands
    - Test visual display
    - Test with sample data
    - Document flow

### Deliverables
- ✅ Multi-service booking DocType
- ✅ Service coordination logic
- ✅ Vacation plan generator
- ✅ Service search (mock)
- ✅ Combination scorer
- ✅ Itinerary generator
- ✅ Visual vacation plan display
- ✅ Voice commands
- ✅ Sample multi-service bookings
- ✅ Visual itinerary view
- ✅ Conflict detection
- ✅ End-to-end tested

### Success Criteria
- Can create multi-service bookings
- Service coordination works
- Conflicts detected and resolved
- Itinerary generated correctly
- Visual display works
- Voice commands work
- Sample data realistic

---

## 🤖 Agent 6.1: CRM Demo & Dashboard

**Agent Type:** Full-Stack Developer  
**Priority:** 🟢 Medium  
**Estimated Time:** 14-18 hours  
**Dependencies:** Agent 1.2 (DocTypes), Agent 1.3 (Sample Data), Agent 2.1 (Voice)  
**Blocks:** None

### Subtasks (12)

1. **Create Unified Inbox Interface**
   - Create `unified_inbox.html` page
   - Create `unified_inbox.js` component
   - Display all messages:
     - Email
     - SMS
     - Social media (mock)
   - Filter by channel
   - Filter by contact
   - Filter by status
   - Search messages
   - Responsive layout

2. **Create Message Threading**
   - Create `message_threading.js` module
   - Group messages by conversation
   - Thread emails by subject
   - Thread SMS by contact
   - Show conversation history
   - Visual thread view
   - Click to expand/collapse

3. **Create CRM Dashboard**
   - Create `crm_dashboard.html` page
   - Show KPIs:
     - Total customers
     - Active bookings
     - Revenue (today, week, month)
     - Customer satisfaction
     - Response time
   - Visual charts (Chart.js)
   - Click to drill down
   - Responsive layout

4. **Create Marketing Automation Demo**
   - Create `marketing_automation_demo.html` page
   - Show automation sequences:
     - Welcome email sequence
     - Abandoned cart SMS
     - Birthday email
   - Visual workflow builder (mock)
   - Show automation stats
   - Click to view details

5. **Create Email Campaign Demo**
   - Create `email_campaign_demo.html` page
   - Show sample campaigns:
     - Campaign name
     - Recipients
     - Open rate
     - Click rate
     - Conversion rate
   - Visual campaign cards
   - Click to view details
   - Show email preview

6. **Create SMS Campaign Demo**
   - Create `sms_campaign_demo.html` page
   - Show sample SMS campaigns:
     - Campaign name
     - Recipients
     - Delivery rate
     - Response rate
   - Visual campaign cards
   - Click to view details
   - Show SMS preview

7. **Create Contact Segmentation Demo**
   - Create `contact_segmentation_demo.html` page
   - Show segments:
     - VIP Customers
     - Regular Customers
     - New Customers
     - Inactive Customers
   - Show segment criteria
   - Show segment size
   - Visual segment cards
   - Click to view contacts

8. **Generate Sample Messages**
   - Create sample messages:
     - Email messages (200-300)
     - SMS messages (100-200)
     - Social media messages (50-100)
   - Various statuses (sent, received, read, replied)
   - Link to customers
   - Realistic content
   - Various dates (past 3 months)

9. **Generate Sample Campaigns**
   - Create sample campaigns:
     - Email campaigns (10-20)
     - SMS campaigns (5-10)
   - Various statuses (draft, scheduled, sent, completed)
   - Realistic stats
     - Open rates: 20-30%
     - Click rates: 2-5%
     - Response rates: 5-15%
   - Link to customers

10. **Create Visual Analytics Widgets**
    - Create `analytics_widgets.js` component
    - Widgets:
      - Revenue chart (line chart)
      - Customer growth (bar chart)
      - Message volume (area chart)
      - Campaign performance (pie chart)
    - Use Chart.js
    - Interactive charts
    - Click to filter
    - Responsive design

11. **Create Voice Commands for CRM**
    - Create `crm_voice_handler.py` module
    - Handle voice commands:
      - "Show me unread messages"
      - "Send email to John Smith"
      - "What's our customer satisfaction score?"
    - Parse commands
    - Route to CRM handlers
    - Return results
    - Visual feedback

12. **Test CRM Features**
    - Test unified inbox
    - Test message threading
    - Test dashboard
    - Test marketing automation demo
    - Test campaign demos
    - Test segmentation
    - Test voice commands
    - Test with sample data
    - Document features

### Deliverables
- ✅ Unified inbox interface
- ✅ Message threading
- ✅ CRM dashboard
- ✅ Marketing automation demo
- ✅ Email campaign demo
- ✅ SMS campaign demo
- ✅ Contact segmentation demo
- ✅ Sample messages
- ✅ Sample campaigns
- ✅ Visual analytics widgets
- ✅ Voice commands
- ✅ Tested and working

### Success Criteria
- Unified inbox displays all messages
- Message threading works
- Dashboard shows KPIs
- Marketing automation demo functional
- Campaign demos show realistic data
- Voice commands work
- Analytics widgets display correctly

---

## 📊 Implementation Summary

### Agent Distribution
- **Foundation Agents:** 3 (26 subtasks)
- **Voice Agents:** 2 (24 subtasks)
- **Booking Agents:** 2 (24 subtasks)
- **CinemaPro Agents:** 2 (25 subtasks)
- **AI Agents:** 2 (24 subtasks)
- **CRM Agent:** 1 (12 subtasks)

### Timeline
- **Week 1:** Foundation (Agents 1.1, 1.2, 1.3)
- **Week 2:** Voice (Agents 2.1, 2.2)
- **Week 3:** Booking (Agents 3.1, 3.2)
- **Week 4:** CinemaPro (Agents 4.1, 4.2)
- **Week 5:** AI (Agents 5.1, 5.2)
- **Week 6:** CRM & Polish (Agent 6.1 + testing)

### Success Metrics
- ✅ All 12 agents complete their subtasks
- ✅ All 144 subtasks completed
- ✅ Working UI on localhost
- ✅ Sample data populated
- ✅ Voice integration working
- ✅ Core flows functional
- ✅ Demos working

---

## 🚀 Ready to Begin!

Each agent can work independently on their subtasks. Use Git for version control and coordinate through regular sync meetings.

**Next Step:** Assign agents and begin Week 1 (Foundation)!

