import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#E67E22",
};

export const metadata: Metadata = {
  title: "Kamath's Culinary Hub | Family Restaurant on Pune–Satara Highway",
  description: "Experience authentic Indian cuisine at Kamath's Culinary Hub, a family restaurant on the Pune–Satara Highway. Clean food, spacious parking, and hygienic facilities. Book your table online.",
  keywords: "restaurant near me, family restaurant, Pune restaurants, Satara restaurants, highway restaurant, Indian food, paneer dishes, biryani, vegetarian food",
  openGraph: {
    title: "Kamath's Culinary Hub | Family Restaurant on Pune–Satara Highway",
    description: "Experience authentic Indian cuisine with clean food, spacious parking, and hygienic facilities.",
    type: "website",
    locale: "en_IN",
    siteName: "Kamath's Culinary Hub",
    images: [
      {
        url: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "Kamath's Culinary Hub - Family Restaurant",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kamath's Culinary Hub | Family Restaurant",
    description: "Authentic Indian cuisine on Pune–Satara Highway",
  },
  robots: "index, follow",
  alternates: {
    canonical: "https://kamathscullinaryhub.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://kamathscullinaryhub.com",
    name: "Kamath's Culinary Hub",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&h=400&fit=crop",
    description: "Family restaurant on Pune–Satara Highway offering authentic Indian cuisine",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Khadki",
      addressLocality: "Chincholi",
      addressRegion: "Maharashtra",
      postalCode: "413130",
      addressCountry: "IN",
    },
    telephone: "+919075013542",
    email: "reserve@kamatshis.com",
    url: "https://kamathscullinaryhub.com",
    priceRange: "₹100 - ₹300",
    servesCuisine: ["Indian", "Vegetarian", "Maharashtrian"],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.5",
      ratingCount: "150",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "11:00",
        closes: "23:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "10:00",
        closes: "00:00",
      },
    ],
  };

  return (
    <html lang="en" className="bg-stone-50">
      <head>
        <meta charSet="utf-8" />
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />
        <meta name="author" content="Kamath's Culinary Hub" />
        <meta name="distribution" content="global" />
        <meta name="rating" content="safe for kids" />
        <link rel="icon" href="/favicon.ico" />
        
        {/* Google Site Verification */}
        <meta name="google-site-verification" content="your-verification-code" />
        
        {/* Structured Data - JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
