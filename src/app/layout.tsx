import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";

const aptos = localFont({
  variable: "--font-aptos",
  src: [
    { path: "../fonts/Aptos.woff2", weight: "400", style: "normal" },
    { path: "../fonts/Aptos-Italic.woff2", weight: "400", style: "italic" },
    { path: "../fonts/Aptos-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../fonts/Aptos-Bold.woff2", weight: "700", style: "normal" },
  ],
});

const visby = localFont({
  variable: "--font-visby",
  src: [
    { path: "../fonts/VisbyCF-DemiBold.otf", weight: "600", style: "normal" },
    { path: "../fonts/VisbyCF-Bold.woff2", weight: "700", style: "normal" },
  ],
});

export const metadata: Metadata = {
  title: "Wellevate Pantry",
  description: "Wellevate Pantry",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${aptos.variable} ${visby.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
