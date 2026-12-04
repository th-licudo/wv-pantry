import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { getAllRoles } from "@/lib/db/dal/category/read/getAllCategories";
import DashboardDataProvider from "@/components/provider/DashboardDataProvider";
import { CategoryProvider } from "@/contexts/CategoryContext";
import { Toaster } from "sonner";

// Tom Licudo - Setup the layout of the whole app (fonts, UI look)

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

/* Sean Lester Benavides 
  Imported getAllRoles and pushed into DashboardDataProvider to be used as context */

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const categories = await getAllRoles();

  return (
    <html
      lang="en"
      className={`${aptos.variable} ${visby.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CategoryProvider>
          <DashboardDataProvider categories={categories}>
            <Toaster />
            <Navbar />
            {children}
          </DashboardDataProvider>
        </CategoryProvider>
      </body>
    </html>
  );
}
