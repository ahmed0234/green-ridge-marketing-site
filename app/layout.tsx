import type { Metadata } from "next";
import { Geist_Mono, Inter, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Greenridge Roofing & Exteriors | Residential & Commercial Roofing Portland, OR",
  description:
    "Licensed GAF Master Elite® roofing contractor serving Portland & Willamette Valley. Architectural shingles, standing seam metal roofs, storm repair, and free drone roof inspections.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900 selection:bg-emerald-200 selection:text-emerald-950">
        {children}
        <Script
          id="trackzen-tz_0wKoDjI0rEblBn"
          src="https://track-zen-three.vercel.app/t.js"
          data-site="tz_0wKoDjI0rEblBn"
          strategy="beforeInteractive"
          defer
        />
        <Script
          id="trackzen-tz_TLYmCYEXWxqmwb"
          src="https://track-zen-three.vercel.app/t.js"
          data-site="tz_TLYmCYEXWxqmwb"
          strategy="beforeInteractive"
          defer
        />
      </body>
    </html>
  );
}
