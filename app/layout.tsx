import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";

export const metadata: Metadata = {
  title: "पंडित पवन शर्मा | विप्र वाणी वैदिक गुरुकुल उज्जैन",
  description:
    "पंडित पवन शर्मा (अनुभव: 2 वर्ष) — सर्व बगलामुखी पूजा एवं विक्रांत सरकार तंत्र पूजा, हवन व बुकिंग सेवाएँ (विप्र वाणी वैदिक गुरुकुल उज्जैन • माँ बगलामुखी सिद्धपीठ नलखेड़ा)।",
  icons: {
    icon: "/images/logo.webp",
    shortcut: "/images/logo.webp",
    apple: "/images/logo.webp",
  },
  openGraph: {
    title: "पंडित पवन शर्मा | सर्व बगलामुखी एवं तंत्र पूजा",
    description:
      "विप्र वाणी वैदिक गुरुकुल उज्जैन • माँ बगलामुखी सिद्धपीठ नलखेड़ा। सीधी WhatsApp पूजा एवं हवन बुकिंग।",
    images: [
      {
        url: "/images/logo.webp",
        width: 512,
        height: 512,
        alt: "पंडित पवन शर्मा — माँ बगलामुखी सेवा",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <body className="min-h-screen flex flex-col bg-[#fbf7f0] text-[#1f1410] antialiased overflow-x-hidden">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <BottomNav />
        </LanguageProvider>
      </body>
    </html>
  );
}