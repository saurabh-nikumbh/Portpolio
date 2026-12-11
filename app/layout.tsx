import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NeuralNetworkBackground from "@/components/NeuralNetworkBackground";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  title: "Saurabh K. Nikumbh | Data Analytics & BI",
  description: "Portfolio of Saurabh K. Nikumbh — Business Intelligence, Data Analytics and Analytics Engineering.",
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Saurabh K. Nikumbh | Data Analytics & BI",
    title: "Saurabh K. Nikumbh | Data Analytics & BI",
    description: "Portfolio of Saurabh K. Nikumbh — Business Intelligence, Data Analytics and Analytics Engineering."
  }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning><body suppressHydrationWarning><NeuralNetworkBackground /><div className="site-content"><Navbar />{children}<Footer /></div></body></html>;
}
