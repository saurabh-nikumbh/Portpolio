import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NeuralNetworkBackground from "@/components/NeuralNetworkBackground";
export const metadata: Metadata = {
  title: "Saurabh K. Nikumbh | Data Analytics & BI",
  description: "Portfolio of Saurabh K. Nikumbh — Business Intelligence, Data Analytics and Analytics Engineering."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth"><body><NeuralNetworkBackground /><div className="site-content"><Navbar />{children}<Footer /></div></body></html>;
}
