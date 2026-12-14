import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/source-serif-4";
import "@fontsource-variable/source-serif-4/wght-italic.css";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppButton";
import { CartDrawer } from "@/components/CartDrawer";
import { SizeGuideModal } from "@/components/SizeGuideModal";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "IMPRESSION — Pakistani Womenswear in the UAE", template: "%s · IMPRESSION" },
  description: "Elegance in Every Thread. Authentic Pakistani luxury pret, unstitched suits and festive wear with delivery across the UAE.",
  openGraph: { title: "IMPRESSION", description: "Pakistani womenswear · UAE delivery · Cash on delivery available", type: "website", images: ["/images/hero.jpg"] },
};

export const viewport: Viewport = { themeColor: "#1b2a4a", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <AnnouncementBar />
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppFloat />
          <CartDrawer />
          <SizeGuideModal />
        </StoreProvider>
      </body>
    </html>
  );
}
