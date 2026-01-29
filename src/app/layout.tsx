import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Rida Kanwal | Senior Supervisor & Data Specialist",
  description: "Executive Data Entry Operator & Financial Consultant. High-volume data processing and analytical precision.",
  keywords: ["Rida Kanwal", "Data Entry", "Supervisor", "Interloop", "Statistics", "Finance"],
  openGraph: {
    type: "profile",
    firstName: "Rida",
    lastName: "Kanwal",
    title: "Senior Supervisor",
    description: "Executive Data Entry Operator & Financial Consultant.",
    images: [{ url: "/assets/hero.jpg" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={cn(inter.variable, "antialiased bg-background text-foreground overflow-x-hidden")}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
