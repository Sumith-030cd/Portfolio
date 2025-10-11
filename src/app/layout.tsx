import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "SUMITH V SUVARNA - Portfolio | Full-Stack Web Developer",
  description: "Portfolio of SUMITH V SUVARNA - Full-Stack Developer specializing in modern web applications with expertise in React, Node.js, and cloud technologies.",
  keywords: "Full-Stack Developer, Web Development, React, Next.js, Node.js, JavaScript, TypeScript, MongoDB, PostgreSQL",
  authors: [{ name: "SUMITH V SUVARNA" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} antialiased bg-background text-foreground`}>
        {children}
      </body>
    </html>
  );
}
