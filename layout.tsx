import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/data/site";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "S Interiors | Luxury Interior Design Studio",
  description: site.description,
  metadataBase: new URL(site.canonical),
  alternates: { canonical: "/" },
  openGraph: {
    title: "S Interiors | Luxury Interior Design Studio",
    description: site.description,
    type: "website",
    url: site.canonical
  },
  icons: { icon: "/favicon.svg" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}