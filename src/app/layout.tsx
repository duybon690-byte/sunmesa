import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});

const title =
  "Retirement Income Planning in Scottsdale, AZ | Sunmesa Retirement Advisors";
const description =
  "Sunmesa Retirement Advisors builds retirement paychecks for Arizona retirees and pre-retirees: Social Security timing, tax-smart withdrawals, RMDs and Medicare.";

const ogImage = {
  url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
  width: 1200,
  height: 630,
  alt: "Sunlit desert landscape above the Arizona mesas",
};

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_US",
    siteName: "Sunmesa Retirement Advisors",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage.url],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${archivo.className} h-full`}>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
