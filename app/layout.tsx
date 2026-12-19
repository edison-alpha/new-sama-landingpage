import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  // Variable weight plus the optical-size axis: large headlines get Inter's tighter display cut.
  axes: ["opsz"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SAMA · Swap stock for stock, matched wallet to wallet",
  description:
    "Sell one tokenized stock and receive another with one signature. SAMA matches orders wallet to wallet on Solana and settles each ring at one reference price.",
  icons: { icon: "/favicon-32.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0b0d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
