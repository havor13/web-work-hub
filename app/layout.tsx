import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-space",
});

export const metadata: Metadata = {
  title: "Web Work Hub | Sampson Havor, software developer",
  description:
    "Projects and services from Sampson Havor, a software developer building full-stack web apps with Next.js.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${space.variable}`}>
      <body className="bg-ink font-sans text-[#e8eaed] antialiased">
        {children}
      </body>
    </html>
  );
}
