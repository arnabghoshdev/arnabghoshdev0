import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: {
    default: "Arnab Ghosh | Software Engineering, Application Support & Generative AI",
    template: "%s | Arnab Ghosh",
  },
  description:
    "Portfolio of Arnab Ghosh, a Computer Science graduate with professional experience in production application support, full-stack development, Python, and Generative AI. Explore technical skills, professional experience, and projects including Kanai.",
  icons: "/favicon.png",
  openGraph: {
    title: "Arnab Ghosh | Software Engineering, Application Support & Generative AI",
    description:
      "A Computer Science graduate with professional experience in production application support, full-stack development, Python, and Generative AI. Explore technical skills, experience, and projects including Kanai.",
    siteName: "Arnab Ghosh Portfolio",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Arnab Ghosh | Software Engineering, Application Support & Generative AI",
    description:
      "Production application support, full-stack development, and practical Generative AI projects.",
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
