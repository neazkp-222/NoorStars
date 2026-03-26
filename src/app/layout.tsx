import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/BottomNav";

const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  weight: ["400", "700"],
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
});

export const metadata: Metadata = {
  title: "NoorStars ✨ - Learn Quran, Earn Rewards",
  description:
    "A gamified Quran memorization app for kids with real SAR rewards",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${nunito.variable} ${fredoka.variable} font-sans antialiased bg-gradient-to-b from-sky-50 to-white min-h-screen`}
        style={{ fontFamily: "var(--font-nunito), sans-serif" }}
      >
        <main className="pb-24">{children}</main>
        <BottomNav />
      </body>
    </html>
  );
}
