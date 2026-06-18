// src/app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { NotificationProvider } from "@/context/NotificationContext";
import { AuthProvider } from "@/context/AuthContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DiaLabSHM | CVD Lab-Grown Diamond Manufacturer & Technical Diamond Materials",
  description:
    "DiaLabSHM is a leading global producer of high-quality CVD lab-grown diamonds, single crystals, optical diamond windows, thermal management heat sinks, and MPCVD reactors.",
  keywords: [
    "DiaLabSHM",
    "CVD Diamond",
    "Lab Grown Diamond",
    "Single Crystal Diamond",
    "MPCVD Reactor",
    "Laser Machine",
    "Optical Diamond",
    "Thermal Heat Sink",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
        <ThemeProvider>
          <NotificationProvider>
            <AuthProvider>
              <Header />
              <main className="flex-grow">{children}</main>
              <Footer />
            </AuthProvider>
          </NotificationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

