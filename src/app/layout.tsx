import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  subsets: ["latin"],
});

const body = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mainline — Update your business with technology",
  description:
    "We build the websites, apps, and automations that modern service businesses run on — from a site that books jobs to AI that answers every call. Built for HVAC, trucking, logistics, and the trades.",
  openGraph: {
    title: "Mainline — Update your business with technology",
    description:
      "Websites, custom apps, automated workflows, and AI front-office tools — built for HVAC, trucking, logistics, and the trades.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
