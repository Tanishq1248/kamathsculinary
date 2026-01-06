# Architecture & Data Flow Diagrams

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    KAMATHI'S CULINARY HUB                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              Frontend (Next.js + React)                  │  │
│  │                                                          │  │
│  │  ┌────────────┐  ┌────────────┐  ┌──────────────────┐  │  │
│  │  │  Navbar    │  │   Hero     │  │  Booking Form    │  │  │
│  │  └────────────┘  └────────────┘  └──────────────────┘  │  │
│  │                                                          │  │
│  │  ┌─────────────────────────────────────────────────┐   │  │
│  │  │         Menu Component (Dynamic)                 │   │  │
│  │  │  • Category Filters                             │   │  │
│  │  │  • Search Functionality                         │   │  │
│  │  │  • Dietary Tags                                 │   │  │
│  │  │  • PDF Download Button                          │   │  │
│  │  └─────────────────────────────────────────────────┘   │  │
│  │                                                          │  │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────────┐   │  │
│  │  │ Gallery    │  │ Location   │  │    Footer      │   │  │
│  │  └────────────┘  └────────────┘  └────────────────┘   │  │
│  │                                                          │  │
│  └──────────────────────────────────────────────────────────┘  │
│           │                            │                       │
│           │                            │                       │
│           ▼                            ▼                       │
│  ┌──────────────────┐      ┌──────────────────────┐           │
│  │  PDF Generation  │      │   API Endpoints      │           │
│  │  (Client-Side)   │      │  (send-admin-notifi) │           │
│  │                  │      │                      │           │
│  │  • jsPDF Lib     │      │  • Email (Nodemailer)│           │
│  │  • Layout        │      │  • WhatsApp (Twilio) │           │
│  │  • Formatting    │      │  • Firebase Save     │           │
│  └──────────────────┘      └──────────────────────┘           │
│           │                            │                       │
│           │                            │                       │
│           ▼                            ▼                       │
│        📥 Download            ┌──────────────────┐             │
│                               │    Firebase      │             │
│                               │    Firestore     │             │
│                               └──────────────────┘             │
│                                      │                         │
└──────────────────────────────────────┼─────────────────────────┘
                                       │
                   ┌───────────────────┼───────────────────┐
                   │                   │                   │
                   ▼                   ▼                   ▼
        ┌──────────────────┐  ┌──────────────────┐  ┌──────────────┐
        │ Firestore (DB)   │  │   Gmail SMTP     │  │  Twilio API  │
        │                  │  │   (Email)        │  │  (WhatsApp)  │
        │ Collections:     │  │                  │  │              │
        │ • menu           │  │ Admin Email      │  │ Admin Phone  │
        │ • bookings       │  │ Notifications    │  │ Notifications│
        │ • admin_notif... │  │                  │  │              │
        │                  │  │ Formatted HTML   │  │ Rich Messages│
        └──────────────────┘  └──────────────────┘  └──────────────┘
```

---

## 🔄 Booking Flow Diagram

```
CUSTOMER BOOKING FLOW
═════════════════════

1. CUSTOMER VISITS WEBSITE
   │
   ├─→ Clicks "Book a Table"
   │
   ▼
2. BOOKING FORM DISPLAYED
   │
   ├─→ Full Name
   ├─→ Phone
   ├─→ Email
   ├─→ Date
   ├─→ Time
   ├─→ Number of Guests
   ├─→ Special Requests
   │
   ▼
3. CUSTOMER SUBMITS FORM
   │
   ▼
4. BookingForm.tsx COMPONENT
   │
   ├─→ Validates input
   ├─→ Shows loading state
   │
   ▼
5. SAVE TO FIRESTORE
   │
   └─→ Collection: "bookings"
       ├─→ fullName
       ├─→ phone
       ├─→ email
       ├─→ date
       ├─→ time
       ├─→ guests
       ├─→ specialRequests
       ├─→ createdAt (timestamp)
       └─→ status: "pending"
   │
   ▼
6. TRIGGER NOTIFICATION API
   │
   └─→ POST /api/send-admin-notification
       ├─→ bookingId
       └─→ [all booking data]
   │
   ▼
7. ADMIN NOTIFICATIONS SENT
   │
   ├──────────────────────┬──────────────────────┬──────────────────┐
   │                      │                      │                  │
   ▼                      ▼                      ▼                  ▼
   
   EMAIL               WHATSAPP            FIREBASE         CUSTOMER
   SENT                SENT               NOTIFICATION     CONFIRMATION
   
   • Gmail SMTP        • Twilio API       Collection:      • Success Modal
   • Formatted HTML    • Rich message     admin_notif...   • Confirmation #
   • Admin Email       • Instant delivery • bookingId       • Contact Info
   • Full details      • Phone alert      • Details
   • Timestamp                           • Read: false
                                         • Timestamp

   │                      │                      │                  │
   └──────────────────────┴──────────────────────┴──────────────────┘
                          │
                          ▼
   ADMIN SEES BOOKING IN FIREBASE DASHBOARD
   
   ├─→ Can mark as read
   ├─→ Can view full details
   ├─→ Can respond to customer
   └─→ Can manage reservation status
```

---

## 🍽️ Menu Display & PDF Flow

```
MENU VIEWING & PDF DOWNLOAD FLOW
════════════════════════════════

1. CUSTOMER VISITS MENU PAGE
   │
   ▼
2. Menu.tsx COMPONENT LOADS
   │
   ├─→ Initial state: loading = true
   │
   ▼
3. FETCH FROM FIRESTORE
   │
   └─→ Collection: "menu"
       ├─→ Query all documents
       │
       ▼
       Extract data:
       ├─→ name
       ├─→ price
       ├─→ description
       ├─→ category ← USED FOR GROUPING
       ├─→ image
       ├─→ isVeg
       ├─→ isSpicy
       └─→ isSpecial
   │
   ▼
4. PROCESS DATA
   │
   ├─→ Build items array
   ├─→ Extract unique categories
   ├─→ Sort categories alphabetically
   ├─→ Add "All Dishes" as default
   │
   ▼
5. RENDER UI
   │
   ├─→ Title & Search Box
   │
   ├─→ Category Filter Buttons
   │  ├─→ All Dishes
   │  ├─→ Category 1
   │  ├─→ Category 2
   │  └─→ Category N
   │
   ├─→ "Download Menu PDF" Button ← PDF FEATURE
   │
   └─→ Menu Items Grid
      ├─→ Item Image
      ├─→ Item Name
      ├─→ Price
      ├─→ Description
      ├─→ Dietary Tags (🌱 🌶️ ⭐)
      └─→ "Add to Order" Button

   │
   ├────────────────────────┬──────────────────────────────┐
   │                        │                              │
   ▼                        ▼                              ▼

FILTER BY CATEGORY    SEARCH FUNCTIONALITY      PDF DOWNLOAD CLICK
   │                        │                        │
   ├─→ User clicks          ├─→ User types          ├─→ Call generateMenuPDF()
   │   category button          search term         │
   │                        │                        ├─→ Group items by category
   ├─→ Filter items         ├─→ Filter items        │
   │   by selected              by name match       ├─→ Create jsPDF object
   │   category                                    │
   │                        ├─→ Show matching      ├─→ Add header
   ├─→ Re-render grid           items              │
   │   with filtered                               ├─→ Loop through categories
   │   items                ├─→ Clear search:       │
   │                            type empty         ├─→ For each item:
   ├─→ Show only items                            │    • Add item details
   │   in that category     └─→ Shows all items   │    • Check page height
   │                                              │    • Add new page if needed
   └─→ Search still                               │
       works within                               ├─→ Add footer
       category                                   │
                                                 ├─→ Generate filename
                                                 │
                                                 ▼
                                              
                                           📥 DOWNLOAD
                                              
                                           File: Kamathis_Menu.pdf
                                           
                                           Contains:
                                           ├─→ Restaurant name header
                                           ├─→ All categories
                                           ├─→ Item names & prices
                                           ├─→ Descriptions
                                           ├─→ Dietary indicators
                                           ├─→ Professional formatting
                                           └─→ Restaurant footer
```

---

## 📧 Email Notification Flow

```
EMAIL NOTIFICATION FLOW
══════════════════════

Booking Submitted
      │
      ▼
API Route triggered
/api/send-admin-notification
      │
      ├─────────────────────────────────────────────┐
      │                                             │
      ▼                                             ▼
   
Save to Firebase          Initialize Nodemailer
      │                             │
      ├─→ Collection:               ├─→ Gmail SMTP Server
      │   admin_notifications       │
      │                             ├─→ Credentials:
      ├─→ Document fields:          │   • ADMIN_EMAIL
      │   ├─→ type: "booking"       │   • EMAIL_PASSWORD
      │   ├─→ bookingId             │
      │   ├─→ fullName              ├─→ Create transporter
      │   ├─→ phone                 │
      │   ├─→ email                 ├─→ Prepare email
      │   ├─→ date                  │   ├─→ From: ADMIN_EMAIL
      │   ├─→ time                  │   ├─→ To: ADMIN_EMAIL
      │   ├─→ guests                │   ├─→ Subject: "New Booking"
      │   ├─→ specialRequests       │   └─→ HTML template
      │   ├─→ read: false           │
      │   ├─→ createdAt             ├─→ Send mail
      │   └─→ [timestamp]           │
      │                             ├─→ Error handling
      ▼                             │
                                    ▼
Admin can see in 
Firebase Dashboard          Email Delivered to Admin
      │                             │
      ├─→ View booking               ├─→ Gmail Inbox
      ├─→ Mark as read              ├─→ Beautiful HTML format
      ├─→ See all details           ├─→ All booking info
      └─→ Manage status             ├─→ Timestamp
                                    └─→ Easy to read
```

---

## 💬 WhatsApp Notification Flow

```
WHATSAPP NOTIFICATION FLOW
═════════════════════════

Booking Submitted
      │
      ▼
API Route triggered
/api/send-admin-notification
      │
      ▼
Initialize Twilio Client
      │
      ├─→ Credentials:
      │   • TWILIO_ACCOUNT_SID
      │   • TWILIO_AUTH_TOKEN
      │
      ├─→ Create Twilio client
      │
      ▼
Prepare WhatsApp Message
      │
      ├─→ From: TWILIO_PHONE_NUMBER
      │   (your WhatsApp number)
      │
      ├─→ To: ADMIN_WHATSAPP_NUMBER
      │   (admin's WhatsApp)
      │
      ├─→ Message body with:
      │   • 📋 NEW BOOKING RECEIVED
      │   • Booking ID
      │   • Customer name
      │   • Phone
      │   • Email
      │   • Date
      │   • Time
      │   • Guests
      │   • Special Requests
      │
      ▼
Send via Twilio API
      │
      ├─→ API request to Twilio
      │
      ├─→ Twilio routes to WhatsApp
      │
      ▼
Message Delivered
      │
      ├─→ Appears in Admin's WhatsApp
      ├─→ Instant notification
      ├─→ Easy to read format
      ├─→ Can reply if needed
      └─→ Stored in chat history
```

---

## 🗄️ Firebase Database Structure

```
FIRESTORE DATABASE
══════════════════

kamathis-cullinary-hub (Project)
│
├── Collection: menu
│   │
│   ├── Document: doc1
│   │   ├─ name: "Paneer Butter Masala"
│   │   ├─ price: "340"
│   │   ├─ description: "Classic creamy tomato based gravy..."
│   │   ├─ category: "Main Course"
│   │   ├─ image: "https://..."
│   │   ├─ isVeg: true
│   │   ├─ isSpicy: true
│   │   └─ isSpecial: false
│   │
│   ├── Document: doc2
│   │   ├─ name: "Fry Papad"
│   │   ├─ price: "20"
│   │   ├─ description: "Deep-fried crispy papad"
│   │   ├─ category: "Appetizers"
│   │   ├─ image: "https://..."
│   │   ├─ isVeg: true
│   │   ├─ isSpicy: false
│   │   └─ isSpecial: false
│   │
│   └── ... more menu items
│
├── Collection: bookings
│   │
│   ├── Document: booking1
│   │   ├─ fullName: "John Doe"
│   │   ├─ phone: "+919876543210"
│   │   ├─ email: "john@example.com"
│   │   ├─ date: "2024-01-15"
│   │   ├─ time: "19:00"
│   │   ├─ guests: "4"
│   │   ├─ specialRequests: "Window seat"
│   │   ├─ status: "pending"
│   │   └─ createdAt: timestamp
│   │
│   └── ... more bookings
│
└── Collection: admin_notifications
    │
    ├── Document: notif1
    │   ├─ type: "booking"
    │   ├─ bookingId: "booking1"
    │   ├─ fullName: "John Doe"
    │   ├─ phone: "+919876543210"
    │   ├─ email: "john@example.com"
    │   ├─ date: "2024-01-15"
    │   ├─ time: "19:00"
    │   ├─ guests: "4"
    │   ├─ specialRequests: "Window seat"
    │   ├─ read: false
    │   └─ createdAt: timestamp
    │
    └── ... more notifications
```

---

## 🔐 Environment Variables Map

```
.env.local Configuration
════════════════════════

┌─────────────────────────────────────────────────────┐
│                 Firebase Credentials                 │
│                  (Get from Firebase Console)         │
├─────────────────────────────────────────────────────┤
│ NEXT_PUBLIC_FIREBASE_API_KEY                        │
│ NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN                    │
│ NEXT_PUBLIC_FIREBASE_PROJECT_ID                     │
│ NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET                 │
│ NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID            │
│ NEXT_PUBLIC_FIREBASE_APP_ID                         │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│              Gmail Credentials                       │
│         (Gmail SMTP for sending emails)             │
├─────────────────────────────────────────────────────┤
│ ADMIN_EMAIL=your_email@gmail.com                    │
│ EMAIL_PASSWORD=16_char_app_password                 │
│    (NOT your regular Gmail password!)               │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│              Twilio Credentials                      │
│         (WhatsApp messaging via Twilio)             │
├─────────────────────────────────────────────────────┤
│ TWILIO_ACCOUNT_SID=your_account_sid                 │
│ TWILIO_AUTH_TOKEN=your_auth_token                   │
│ TWILIO_PHONE_NUMBER=whatsapp:+1234567890            │
│ ADMIN_WHATSAPP_NUMBER=whatsapp:+91xxxxxxxxxx        │
└─────────────────────────────────────────────────────┘
```

---

## 📊 Component Dependency Tree

```
app/page.tsx
│
├── components/Navbar
├── components/Hero
├── components/Gallery
├── components/Location
│
├── components/Menu.tsx
│   ├── Hooks: useState, useEffect
│   ├── Firebase: db, collection, getDocs
│   ├── Libraries: jsPDF, lucide-react icons
│   └── Features:
│       ├── Fetch from Firestore
│       ├── Category filtering
│       ├── Search functionality
│       ├── PDF generation
│       └── UI rendering
│
├── components/BookingForm.tsx
│   ├── Hooks: useState
│   ├── Firebase: db, collection, addDoc, serverTimestamp
│   ├── API: /api/send-admin-notification
│   └── Features:
│       ├── Form validation
│       ├── Save to Firestore
│       ├── Trigger notifications
│       └── Modal feedback
│
└── components/Footer
```

---

This comprehensive architecture shows how all components work together to provide a seamless booking and menu experience!
