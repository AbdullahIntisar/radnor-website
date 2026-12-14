import type { Metadata } from "next";
import { Amiri, Montserrat } from "next/font/google";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SiteLoader } from "@/components/layout/SiteLoader";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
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
    "Radnor General Trading LLC is a UAE-based trading house supplying precision surgical instruments to distributors, hospitals and healthcare professionals across the Middle East and worldwide.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${montserrat.variable} ${amiri.variable} h-full`}
    >
      <head>
        {/* Skip the loader on repeat page loads in the same session, before anything is painted. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("radnor-loader-seen")==="1")document.documentElement.classList.add("loader-seen")}catch(e){}`,
          }}
        />
        <noscript>
          <style>{`#site-loader{display:none}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <SiteLoader />
        <AnnouncementBar />
        <Header />
        {children}
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
