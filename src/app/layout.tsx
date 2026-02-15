import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import localFont from "next/font/local";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inlanderSmooth = localFont({
  variable: "--font-inlander-smooth",
  src: "../../public/fonts/InlanderSmooth.otf",
});

export const metadata: Metadata = {
  title: "Didsbury Car Show",
  description: "Didsbury Car Show 2026 - Register your car today!",
  other: {
    name: "google-site-verification",
    content: "ylneYg3s9rLYl9hDenacn3PZI3ZV6W4BkgOkboqDW1E",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${inlanderSmooth.variable} antialiased bg-neutral-300`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
