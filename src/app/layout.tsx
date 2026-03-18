import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Selamat Hari Raya Idul Fitri | Ucapan Lebaran",
  description:
    "Website ucapan Hari Lebaran yang hangat, elegan, dan modern untuk menyampaikan doa serta kebersamaan di Hari Raya Idul Fitri.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${geistSans.variable} bg-background text-foreground antialiased`}>
        {children}
      </body>
    </html>
  );
}
