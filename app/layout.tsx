import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Noise from "@/components/Noise";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Kanzul Fikri | Full-Stack Developer",
  description: "Premium portfolio showcasing Web Development, UI/UX Design, and Motion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased selection:bg-white selection:text-black bg-[#0A0A0A]`}>
        <Noise />
        {children}
      </body>
    </html>
  );
}