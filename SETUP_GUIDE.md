# Kamathi's Culinary Hub - Setup Guide

## 🚀 New Features Implemented

### 1. **Admin Notifications (Email & WhatsApp)**
   - Booking details are now sent to admin's email AND WhatsApp
   - Real-time notifications for new reservations

### 2. **Category-wise Menu Display**
   - All menu items are automatically organized by category
   - Dynamic filtering by categories fetched from Firestore
   - Search functionality to find dishes by name or description

### 3. **Menu PDF Download**
   - Download button in the menu section
   - PDF includes all menu items organized by category
   - Shows vegetarian, spicy, and special tags
   - Professional restaurant format

---

## 📋 Environment Variables Setup

### Step 1: Create `.env.local` file
Copy the `.env.local.example` file and rename it to `.env.local`:
```bash
cp .env.local.example .env.local
```

### Step 2: Firebase Configuration
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a project or use existing one
3. Get your credentials from Project Settings
4. Update these variables:
   ```
   NEXT_PUBLIC_FIREBASE_API_KEY=xxx
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=xxx.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=xxx
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=xxx.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=xxx
   NEXT_PUBLIC_FIREBASE_APP_ID=xxx
   ```

### Step 3: Gmail Configuration for Admin Emails
1. Use your Gmail address as `ADMIN_EMAIL`
2. Generate an App Password (NOT your regular Gmail password):
   - Go to [Google Account Security](https://myaccount.google.com/security)
   - Enable 2-Step Verification if not enabled
   - Create App Password for "Mail" and "Windows Computer"
   - Copy the 16-character password to `EMAIL_PASSWORD`

### Step 4: Twilio Configuration for WhatsApp
1. Sign up at [Twilio](https://www.twilio.com/)
2. Get a WhatsApp sandbox phone number
3. Update these variables:
   ```
   TWILIO_ACCOUNT_SID=your_account_sid
   TWILIO_AUTH_TOKEN=your_auth_token
   TWILIO_PHONE_NUMBER=whatsapp:+1234567890
   ADMIN_WHATSAPP_NUMBER=whatsapp:+91xxxxxxxxxx (with country code)
   ```

---

## 📦 Installation & Running

### 1. Install Dependencies
```bash
npm install
```

### 2. Seed Menu Items to Firebase
Before running the app, populate menu items:
```bash
node scripts/seedMenu.js
```

### 3. Start Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` to see your app.

---

## 🎯 How to Use

### Admin Receives Bookings Via:
1. **Email** - Receives formatted email with booking details
2. **WhatsApp** - Gets instant WhatsApp notification
3. **Firebase Console** - All bookings saved in `admin_notifications` collection

### Menu Management:
1. Add/Edit menu items in `scripts/seedMenu.js`
2. Re-run `node scripts/seedMenu.js` to update
3. Items are automatically categorized

### Menu PDF Generation:
- Users can click "Download Menu PDF" button
- PDF includes all items with categories, prices, descriptions, and dietary tags

---

## 🔧 File Structure

```
src/
├── app/
│   └── api/
│       └── send-admin-notification/
│           └── route.ts          # Handles email & WhatsApp sending
├── components/
│   ├── Menu.tsx                  # Menu with categories & PDF download
│   └── BookingForm.tsx           # Booking form integrated with notifications
```

---

## ⚙️ Customization

### Customize Email Template
Edit `src/app/api/send-admin-notification/route.ts` - modify the HTML template in the `transporter.sendMail()` section.

### Customize PDF Design
Edit `Menu.tsx` - modify the `generateMenuPDF()` function to change:
- Colors
- Fonts
- Layout
- Additional information

### Add More Menu Categories
1. Edit `scripts/seedMenu.js` and add items with new `category` values
2. Run the seed script again
3. Categories will automatically appear in the filter

---

## 🐛 Troubleshooting

### "WhatsApp message not received"
- Verify `TWILIO_PHONE_NUMBER` has correct format: `whatsapp:+1234567890`
- Verify admin phone has country code: `whatsapp:+91xxxxxxxxxx`
- Check Twilio sandbox is activated

### "Emails not sending"
- Use App Password, NOT your Gmail password
- Enable 2-Step Verification in Google Account
- Check spam folder
- Verify `ADMIN_EMAIL` is correct

### "Menu items not showing"
- Run `node scripts/seedMenu.js` to populate database
- Check Firestore collection name is `menu`
- Verify Firebase credentials in `.env.local`

### "PDF download not working"
- Check browser console for errors
- Ensure jsPDF is installed: `npm install jspdf`
- Clear browser cache and reload

---

## 🚨 Important Notes

- ⚠️ Never commit `.env.local` to git (it's in `.gitignore`)
- 🔒 Keep Twilio and Firebase credentials secret
- 📧 Gmail app passwords are more secure than regular passwords
- 💾 Test notifications before going live

---

## 📝 API Documentation

### Send Admin Notification
**Endpoint:** `POST /api/send-admin-notification`

**Payload:**
```json
{
  "bookingId": "doc_id",
  "fullName": "John Doe",
  "phone": "+919876543210",
  "email": "john@example.com",
  "date": "2024-01-15",
  "time": "19:00",
  "guests": "4",
  "specialRequests": "Window seat preferred"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Notification sent to admin via email and WhatsApp"
}
```

---

## 🎓 Next Steps

1. Configure all environment variables
2. Test email and WhatsApp notifications
3. Populate menu items using seed script
4. Customize menu categories as needed
5. Test PDF download functionality
6. Deploy to production

For questions or issues, check the troubleshooting section or review the implemented code.
