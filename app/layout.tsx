import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Secret Place Guide | Matheus Martins",
  description: "Hey, I'm Matheus. I help students discover what happens when you actually talk to God alone - not in church, but in your room, where real conversations happen.",
  keywords: ["devotional", "prayer", "teen faith", "youth ministry", "Christian", "Bible", "Jesus", "quiet time", "secret place"],
  authors: [{ name: "Matheus Martins" }],
  creator: "Matheus Martins",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://thesecretplaceguide.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "The Secret Place Guide | Matheus Martins",
    description: "What if 15 minutes with Jesus could change everything? Get the free starter guide to begin your devotional journey.",
    siteName: "The Secret Place Guide",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "The Secret Place Guide - Coffee with Jesus",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Secret Place Guide | Matheus Martins",
    description: "What if 15 minutes with Jesus could change everything?",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        {children}
        {/* Google Analytics - Add your tracking ID below */}
        {/* <Script
          src={`https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GA_MEASUREMENT_ID');
          `}
        </Script> */}
      </body>
    </html>
  );
}

