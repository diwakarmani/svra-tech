import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SVRA Technologies Private Limited – Guiding You to the Best IT Solutions",
  description:
    "SVRA Technologies Private Limited delivers IT services including web development, app development, remote support and security. Based in Challapalli, AP, India. Available 24/7.",
  keywords: [
    "IT solutions",
    "managed IT",
    "web development",
    "cybersecurity",
    "remote support",
    "app development",
    "Challapalli AP India",
    "SVRA Technologies",
  ],
  openGraph: {
    title: "SVRA Technologies Private Limited",
    description:
      "Customized IT solutions tailored to your business goals. Web development, app development, remote support and security.",
    url: "https://svra-tech.com",
    siteName: "SVRA Technologies Private Limited",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
