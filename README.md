# Kamathi's Culinary Hub

A modern restaurant website built with Next.js, featuring online table reservations, dynamic menu management, and admin notifications.

## ✨ Features

### 🎫 Table Reservations
- Easy online booking form
- Real-time booking confirmation
- Admin notifications via email and WhatsApp

### 📱 Dual Admin Notifications
- **Email**: Formatted booking details sent to admin email
- **WhatsApp**: Instant WhatsApp message with booking info
- **Dashboard**: All bookings stored in Firebase for easy management

### 🍽️ Dynamic Menu System
- Browse menu by category (Appetizers, Main Course, Desserts, Beverages, etc.)
- Search functionality for quick dish lookup
- Dietary tags: Vegetarian, Spicy, Chef's Special
- High-quality dish images

### 📥 Menu PDF Download
- Download complete menu as PDF
- Organized by category
- Includes prices, descriptions, and dietary information
- Perfect for printing or sharing

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Firebase project
- Twilio account (for WhatsApp)
- Gmail account with app password

### Installation

1. **Clone and install dependencies:**
```bash
npm install
```

2. **Configure environment variables:**
```bash
cp .env.local.example .env.local
# Edit .env.local with your Firebase, Gmail, and Twilio credentials
```

3. **Seed menu items:**
```bash
node scripts/seedMenu.js
```

4. **Start development server:**
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📖 Configuration

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed setup instructions including:
- Firebase configuration
- Gmail setup for admin emails
- Twilio setup for WhatsApp notifications
- Menu management

## 🏗️ Project Structure

```
src/
├── app/
│   ├── page.tsx                    # Home page
│   ├── firebase.ts                 # Firebase config
│   ├── globals.css                 # Global styles
│   ├── api/
│   │   └── send-admin-notification/ # Admin notification API
│   └── admine/                      # Admin dashboard
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Menu.tsx                    # Menu with categories & PDF
│   ├── BookingForm.tsx             # Reservation form
│   ├── Gallery.tsx
│   ├── Location.tsx
│   └── Footer.tsx
scripts/
└── seedMenu.js                     # Menu data seeding
```

## 🔧 Technology Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Database**: Firebase Firestore
- **Notifications**: Nodemailer (Email), Twilio (WhatsApp)
- **PDF**: jsPDF
- **Icons**: Lucide React

## 📧 Admin Features

### Booking Notifications
- Email with formatted booking details
- WhatsApp message with key information
- Dashboard view of all bookings
- Mark bookings as read/unread

### Menu Management
- Add/edit menu items in `scripts/seedMenu.js`
- Organize by category
- Mark items as vegetarian, spicy, or special

## 🎨 Customization

### Edit Email Template
File: `src/app/api/send-admin-notification/route.ts`
Modify the HTML in `transporter.sendMail()` call

### Customize PDF Layout
File: `src/components/Menu.tsx`
Edit the `generateMenuPDF()` function

### Update Menu Items
File: `scripts/seedMenu.js`
Add/modify items and run: `node scripts/seedMenu.js`

## ⚡ Performance

- Server-side rendering with Next.js
- Optimized images with next/image
- Efficient Firebase queries
- CSS-in-JS with Tailwind for minimal bundle size

## 🔒 Security

- Environment variables for sensitive data
- Firebase security rules for database
- API rate limiting recommended for production
- HTTPS required for deployment

## 📱 Responsive Design

- Mobile-first approach
- Fully responsive layout
- Touch-friendly interface
- Optimized for all screen sizes

## 🐛 Troubleshooting

See [SETUP_GUIDE.md#Troubleshooting](./SETUP_GUIDE.md#-troubleshooting) for common issues and solutions.

## 📝 License

This project is proprietary software for Kamathi's Culinary Hub.

## 🤝 Support

For issues or questions, refer to the SETUP_GUIDE.md file or contact the development team.

---

**Built with ❤️ for Kamathi's Culinary Hub**
