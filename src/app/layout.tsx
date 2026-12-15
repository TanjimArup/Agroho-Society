import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { ModalProvider } from "@/context/ModalContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { VolunteerPartnerModal } from "@/components/modals/VolunteerPartnerModal";
import { assetPath } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Agroho Society | Grassroots Health, WASH & Inclusive Finance",
  description:
    "A multidisciplinary, Dhaka-based non-profit working across grassroots healthcare, inclusive finance, WASH, and environmental sustainability.",
  icons: {
    icon: assetPath("/images/logo.jpg"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <LanguageProvider>
          <ModalProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <VolunteerPartnerModal />
          </ModalProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
