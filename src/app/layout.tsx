import type { Metadata } from "next";
import { Caprasimo, Jost } from "next/font/google";
import "./globals.css";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import { show } from "@/content/site";

const caprasimo = Caprasimo({
  variable: "--font-caprasimo",
  weight: "400",
  subsets: ["latin"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.didsburycarshow.co.uk"),
  title: "Didsbury Car Show",
  description: `Didsbury Car Show, ${show.date} at ${show.location}. Free admission. Free to display.`,
  twitter: { card: "summary_large_image" },
  verification: {
    google: "ylneYg3s9rLYl9hDenacn3PZI3ZV6W4BkgOkboqDW1E",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      className={`${caprasimo.variable} ${jost.variable}`}
    >
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
