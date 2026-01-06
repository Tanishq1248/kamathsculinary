# Quick Start Guide - Kamathi's Culinary Hub

## 🎯 What's New?

### ✨ 3 Major Features Implemented

1. **📧 Admin Gets Booking Notifications**
   - Email notifications with formatted details
   - WhatsApp instant messages
   - Firebase dashboard for all bookings

2. **🍽️ Menu Organized by Category**
   - Browse Appetizers, Main Course, Desserts, Beverages, etc.
   - Search for specific dishes
   - Dietary tags (Veg, Spicy, Special)

3. **📥 Download Menu as PDF**
   - One-click PDF download button
   - Professional format with categories
   - Perfect for customers and print

---

## 🚀 Setup (5 Steps)

### Step 1: Install Packages
```bash
npm install
```

### Step 2: Create Environment File
```bash
cp .env.local.example .env.local
```

Then edit `.env.local` and add:
- Firebase credentials
- Gmail app password (for admin emails)
- Twilio credentials (for WhatsApp)

### Step 3: Configure Gmail
1. Go to Google Account → Security
2. Enable 2-Step Verification
3. Generate App Password for "Mail"
4. Copy 16-character password to `.env.local`

### Step 4: Configure Twilio (for WhatsApp)
1. Sign up at Twilio.com
2. Get WhatsApp sandbox number
3. Verify your phone number
4. Add credentials to `.env.local`

### Step 5: Seed Menu & Run
```bash
node scripts/seedMenu.js
npm run dev
```

Visit `http://localhost:3000`

---

## 📁 Files Changed/Created

### Modified Files
- `src/app/api/send-admin-notification/route.ts` - Email & WhatsApp logic
- `src/components/Menu.tsx` - Category menu & PDF download
- `package.json` - New dependencies

### New Files Created
- `.env.local.example` - Environment variables template
- `SETUP_GUIDE.md` - Detailed setup instructions
- `README.md` - Project overview
- `IMPLEMENTATION_SUMMARY.md` - Technical details

---

## 💻 How Admin Receives Bookings

When a customer books a table:

1. **Email arrives** at `ADMIN_EMAIL` with:
   - Booking ID
   - Customer name, phone, email
   - Date, time, number of guests
   - Special requests

2. **WhatsApp message** sent to `ADMIN_WHATSAPP_NUMBER` with:
   - All booking details
   - Emoji formatting
   - Instant notification

3. **Firebase Dashboard** shows:
   - All bookings in `admin_notifications` collection
   - Marked as read/unread
   - Stored with timestamp

---

## 🍽️ Menu Features

### For Customers
- **Browse by Category**: Click category buttons to filter
- **Search**: Type dish name to find quickly
- **See Details**: Price, description, dietary info
- **Download PDF**: Click "Download Menu PDF" button

### Categories Auto-Detected
Menu items are automatically organized based on their `category` field in Firestore.

Current structure:
```
Appetizers
Main Course
Desserts
Beverages
Chef Special
(and any other categories in your data)
```

---

## 📥 Menu PDF Features

The downloaded PDF includes:
- ✅ Professional header with restaurant name
- ✅ All items organized by category
- ✅ Item prices clearly visible
- ✅ Full descriptions
- ✅ Dietary icons (🌱 Veg, 🌶️ Spicy, ⭐ Special)
- ✅ Multiple pages if needed
- ✅ Footer with restaurant name

Downloaded as: `Kamathis_Menu.pdf`

---

## 🔧 Environment Variables Explained

```env
# Firebase - Get from Firebase Console
NEXT_PUBLIC_FIREBASE_API_KEY=xxx
NEXT_PUBLIC_FIREBASE_PROJECT_ID=xxx
# ... (other Firebase vars)

# Gmail - Your admin email setup
ADMIN_EMAIL=your_email@gmail.com
EMAIL_PASSWORD=16_char_app_password  # NOT your Gmail password!

# Twilio - For WhatsApp notifications
TWILIO_ACCOUNT_SID=xxx
TWILIO_PHONE_NUMBER=whatsapp:+1234567890
ADMIN_WHATSAPP_NUMBER=whatsapp:+91xxxxxxxxxx
```

---

## ⚠️ Important Notes

1. **Don't Share .env.local**
   - Never commit to git
   - Never share credentials
   - Already in `.gitignore`

2. **Gmail Password**
   - Use App Password, NOT regular Gmail password
   - Get it from Google Account Security
   - 16 characters, generated specifically

3. **WhatsApp Number**
   - Must include country code (+91 for India)
   - Format: `whatsapp:+91xxxxxxxxxx`
   - Must be verified in Twilio sandbox

4. **Menu Seeding**
   - Run `node scripts/seedMenu.js` before first use
   - Creates test menu items in Firestore
   - Edit `scripts/seedMenu.js` to customize

---

## 🔄 Data Flow Summary

```
User Books Table
    ↓
Data saved to Firestore
    ↓
API sends email + WhatsApp
    ↓
Admin notified on both channels
    ↓
Booking visible in Firebase dashboard
```

```
Admin Opens Menu Page
    ↓
Loads items from Firestore
    ↓
Organizes by category
    ↓
Shows category filters + search
    ↓
User can filter, search, or download PDF
```

---

## 🆘 Quick Troubleshooting

### "Email not received"
- ✓ Check spam folder
- ✓ Verify `EMAIL_PASSWORD` is app password (16 chars)
- ✓ Verify `ADMIN_EMAIL` is correct

### "WhatsApp not received"
- ✓ Check `ADMIN_WHATSAPP_NUMBER` includes +91
- ✓ Verify phone is registered in Twilio sandbox
- ✓ Check Twilio account is active

### "Menu items not showing"
- ✓ Run `node scripts/seedMenu.js`
- ✓ Check Firestore collection is named `menu`
- ✓ Verify Firebase is configured

### "PDF download fails"
- ✓ Check browser console for errors
- ✓ Ensure jsPDF is installed
- ✓ Clear browser cache

---

## 📚 Detailed Documentation

For more information, see:
- **SETUP_GUIDE.md** - Complete setup with screenshots
- **README.md** - Project overview
- **IMPLEMENTATION_SUMMARY.md** - Technical details

---

## ✅ Verification Checklist

After setup, verify:

- [ ] npm install completed
- [ ] .env.local created with all variables
- [ ] Firebase credentials configured
- [ ] Gmail app password generated
- [ ] Twilio account created and configured
- [ ] Menu seeded to Firebase: `node scripts/seedMenu.js`
- [ ] Dev server running: `npm run dev`
- [ ] Home page loads: `http://localhost:3000`
- [ ] Menu shows items with categories
- [ ] PDF download button works
- [ ] Test booking submits and admin gets email
- [ ] Test booking submits and admin gets WhatsApp

---

## 🎯 Next Steps

1. Complete the setup checklist above
2. Test all features in development
3. Customize menu items in `scripts/seedMenu.js`
4. Customize email template in `src/app/api/send-admin-notification/route.ts`
5. Deploy to production

---

**Ready to go? Start with Step 1 of Setup above!** 🚀
