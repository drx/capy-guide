import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import Background from "./components/background";
import Link from "next/link";

const alibabaPuHuiTi = localFont({
  src: [
    {
      path: "./fonts/alibaba-puhuiti/AlibabaPuHuiTi-3-55-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/alibaba-puhuiti/AlibabaPuHuiTi-3-85-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-alibaba-pu-hui-ti",
});

export const metadata: Metadata = {
  title: "Capy Guide",
  description: "Capy Guide",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Background
        className={`${alibabaPuHuiTi.variable} ${alibabaPuHuiTi.className} antialiased h-full flex md:flex-row flex-col`}
      >
        <div className="px-4 py-4 flex flex-row gap-1 h-full md:flex-col">
          <Link href="/" className="font-bold">
            Capy Guide
          </Link>
          <div className="h-4" />
          <Link href="/adventurers">Adventurers</Link>
        </div>
        <div className="flex-1 px-4 py-4">{children}</div>
      </Background>
    </html>
  );
}
