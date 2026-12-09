import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { MotionProvider } from "@/components/shared/MotionProvider";
import { Navbar } from "@/components/shared/Navbar";
import { ScrollToTop } from "@/components/shared/ScrollToTop";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const title = `${siteConfig.name} | ${siteConfig.tagline} in ${siteConfig.location}`;
const description =
  "Full-stack & AI developer in Auckland with an operations background. Projects in Next.js, TypeScript, Node.js and AI.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description,
  openGraph: { title, description, siteName: siteConfig.name, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#0b0c0e",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-ink font-sans text-text antialiased`}
      >
        <MotionProvider>
          <Navbar />
          {children}
          <ScrollToTop />
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
