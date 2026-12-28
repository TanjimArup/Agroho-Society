import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { ModalProvider } from "@/context/ModalContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageLoader } from "@/components/layout/PageLoader";
import { CurtainDoorTransition } from "@/components/layout/CurtainDoorTransition";
import { ScrollProgressBar } from "@/components/layout/ScrollProgressBar";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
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
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('agroho-theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Open+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <LanguageProvider>
          <ModalProvider>
            <SmoothScrollProvider>
              <ScrollProgressBar />
              <PageLoader />
              <CurtainDoorTransition />
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
              <VolunteerPartnerModal />
            </SmoothScrollProvider>
          </ModalProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
