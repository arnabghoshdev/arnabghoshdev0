import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "@/components/ui/toaster";
import { professionalIdentity } from "@/lib/profile";

const portfolioTitle = `Arnab Ghosh | ${professionalIdentity}`;
const portfolioDescription =
  "Portfolio of Arnab Ghosh, a Full Stack Developer with professional enterprise application experience, full-stack projects, and hands-on Generative AI work.";

export const metadata: Metadata = {
  title: {
    default: portfolioTitle,
    template: "%s | Arnab Ghosh",
  },
  description: portfolioDescription,
  icons: "/favicon.png",
  openGraph: {
    title: portfolioTitle,
    description: portfolioDescription,
    siteName: "Arnab Ghosh Portfolio",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: portfolioTitle,
    description: portfolioDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="portfolio-body">
        <Navbar />
        {children}
        <Toaster />
        <Footer />
      </body>
    </html>
  );
}
