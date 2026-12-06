import type { Metadata } from "next";
import { Amiri, Montserrat } from "next/font/google";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["700"],
  variable: "--font-amiri",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://radnor.ae"),
  title: {
    default: "Radnor General Trading | Surgical & Medical Products",
    template: "%s | Radnor General Trading",
  },
  description:
    "Manufacturer and B2B supplier of surgical and medical products from Sialkot, Pakistan, serving buyers in the UAE, Europe and worldwide.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${montserrat.variable} ${amiri.variable} h-full`}
    >
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <AnnouncementBar />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
