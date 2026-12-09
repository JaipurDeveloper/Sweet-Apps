import type { Metadata } from "next";
import { Inter, Poppins, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_URL } from "@/data/apps";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sweet App — Android App & Website Development Studio",
    template: "%s | Sweet App",
  },
  description:
    "Sweet App builds purposeful Android applications and modern websites—including Speak Anything for online health consultations and MySolar Supervisor for 3D solar installation presentations.",
  keywords: [
    "Sweet App",
    "Android App Development",
    "Website Development",
    "Speak Anything",
    "MySolar Supervisor",
  ],
  openGraph: {
    type: "website",
    siteName: "Sweet App",
    title: "Sweet App — Android App & Website Development Studio",
    description:
      "Sweet App creates dependable Android apps and modern websites, including Speak Anything and MySolar Supervisor.",
    url: "/index.html",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sweet App — Android App & Website Development Studio",
    description:
      "Sweet App creates dependable Android apps and modern websites, including Speak Anything and MySolar Supervisor.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
