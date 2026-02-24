import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/contexts/CartContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MiniPrint™ - Portable Mini Bluetooth Thermal Printer | Print Anywhere, Anytime",
  description: "The cutest pocket printer that fits in your palm. Print notes, formulas, photos, and to-dos instantly! Perfect for students and stationery lovers.",
  keywords: "mini thermal printer, cute portable printer, Bluetooth pocket printer, portable printer, thermal printer, pocket printer, student printer",
  openGraph: {
    title: "MiniPrint™ - Print Anywhere, Anytime 💕",
    description: "The cutest pocket printer that fits in your palm. Print notes, formulas, photos, and to-dos instantly!",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Product",
              "name": "MiniPrint™ Portable Mini Bluetooth Thermal Printer",
              "image": "/printer-image.jpg",
              "description": "The cutest pocket printer that fits in your palm. Print notes, formulas, photos, and to-dos instantly!",
              "brand": {
                "@type": "Brand",
                "name": "MiniPrint™"
              },
              "offers": {
                "@type": "Offer",
                "url": "https://miniprint.com",
                "priceCurrency": "USD",
                "availability": "https://schema.org/InStock"
              }
            })
          }}
        />
      </head>
      <body className={inter.className}>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}

