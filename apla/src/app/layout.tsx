import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PwaRegister from "@/components/PwaRegister";

export const metadata: Metadata = {
  title: "आपलं अकोले | Aapla Akole — Akole Taluka Civic & Tourism Portal",
  description:
    "Official-grade digital portfolio, civic governance, 12 revenue circles, development work tracker, and Sahyadri tourism directory for Akole Taluka, Ahilyanagar.",
  manifest: "/manifest.json"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#14532D" />
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased font-sans bg-topo-pattern relative">
        {/* Fixed Centered Akole Watermark Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden select-none print:hidden"
        >
          <img
            src="/images/akole-watermark.svg"
            alt=""
            className="w-[420px] max-w-[85vw] sm:w-[540px] opacity-90"
          />
        </div>
        <LanguageProvider>
          <PwaRegister />
          <Navbar />
          <main className="relative z-10 flex-1">{children}</main>
          <div className="relative z-10">
            <Footer />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
