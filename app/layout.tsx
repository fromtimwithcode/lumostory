import type { Metadata } from "next";
import { Nunito, Bungee } from "next/font/google";
import "./globals.css";
import { ConvexClientProvider } from "./ConvexClientProvider";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const bungee = Bungee({
  variable: "--font-bungee",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LumoStory — Bedtime Stories That Spark Imagination",
  description:
    "Create magical bedtime stories for your children. Choose from curated tales or build your own with characters, settings, and moods.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunito.variable} ${bungee.variable} h-full antialiased`}>
      <body className="h-full flex flex-col">
        <ConvexClientProvider>
          {children}
        </ConvexClientProvider>
      </body>
    </html>
  );
}
