import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import { ToastProvider } from "../components/ToastProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: {
    default: "MedPlatform — Platform Konsultasi Kesehatan Digital",
    template: "%s | MedPlatform",
  },
  description:
    "Temukan dokter spesialis terbaik, jadwalkan konsultasi online, dapatkan resep digital, dan beli obat dengan mudah di MedPlatform.",
  keywords: [
    "konsultasi dokter online",
    "telemedicine",
    "apotek online",
    "cari dokter",
    "resep digital",
    "platform kesehatan",
    "medplatform",
  ],
  authors: [{ name: "MedPlatform" }],
  creator: "MedPlatform",
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: "MedPlatform — Platform Konsultasi Kesehatan Digital",
    description:
      "Temukan dokter spesialis, konsultasi online, dan beli obat dengan mudah.",
    siteName: "MedPlatform",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0d9488",
  width: "device-width",
  initialScale: 1,
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={inter.variable} data-scroll-behavior="smooth">
      <body className="antialiased bg-mesh-primary min-h-screen flex flex-col">
        <ToastProvider>
          <Navbar />
          <main className="flex-1 flex flex-col">
            {children}
          </main>
        </ToastProvider>
      </body>
    </html>
  );
}
