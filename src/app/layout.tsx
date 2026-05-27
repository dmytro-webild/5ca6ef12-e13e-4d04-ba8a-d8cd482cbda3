import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Fashion City - Premium Streetwear & Clothing in Fresno',
  description: 'Discover trendy men\'s and women\'s streetwear with a luxury aesthetic at Fashion City in Fresno, CA. Shop exclusive collections online or visit our boutique.',
  keywords: ["fashion, streetwear, clothing, boutique, Fresno, men's fashion, women's fashion, luxury apparel, trendy clothes, online store, local shopping"],
  openGraph: {
    "title": "Fashion City - Premium Streetwear & Clothing in Fresno",
    "description": "Discover trendy men's and women's streetwear with a luxury aesthetic at Fashion City in Fresno, CA. Shop exclusive collections online or visit our boutique.",
    "url": "https://www.fashioncityfresno.com",
    "siteName": "Fashion City",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/man-woman-posing_1153-2075.jpg",
        "alt": "Fashion City storefront with models"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Fashion City - Premium Streetwear & Clothing in Fresno",
    "description": "Discover trendy men's and women's streetwear with a luxury aesthetic at Fashion City in Fresno, CA. Shop exclusive collections online or visit our boutique.",
    "images": [
      "http://img.b2bpic.net/free-photo/man-woman-posing_1153-2075.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${dmSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
