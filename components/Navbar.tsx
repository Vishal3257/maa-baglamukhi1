"use client";

import Link from "next/link";
import { useState } from "react";
import { useLang } from "./LanguageProvider";

const HELPLINE_DISPLAY = "+91 93023 59022";
const WHATSAPP_NUMBER = "919302359022";

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const [logoOk, setLogoOk] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "/", hi: "मुख्य पृष्ठ", en: "Home" },
    { href: "/puja", hi: "पूजा व प्रयोग", en: "Puja & Prayog" },
    { href: "/about", hi: "पंडित परिचय", en: "Pandit Profile" },
    { href: "/mandir", hi: "मंदिर", en: "Mandir" },
    { href: "/gallery", hi: "गैलरी", en: "Gallery" },
    { href: "/contact", hi: "संपर्क", en: "Contact" },
  ];

  return (
    <div className="sticky top-0 z-40 shadow-md overflow-x-hidden">
      <div className="bg-gradient-to-r from-[#2c0509] via-[#580c14] to-[#2c0509] text-amber-100 text-[10px] sm:text-xs py-1.5 px-2.5 sm:px-4 border-b border-amber-500/30">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <span className="truncate font-medium tracking-wide">
            {t(
              "|| विप्र वाणी वैदिक गुरुकुल उज्जैन • अनुभव 2 वर्ष • सर्व बगलामुखी एवं तंत्र पूजा ||",
              "|| VIPRA VANI VEDIC GURUKUL UJJAIN • 2 YRS EXP • BAGLAMUKHI & TANTRA PUJA ||"
            )}
          </span>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 font-bold text-amber-300 hover:text-white transition whitespace-nowrap"
          >
            {HELPLINE_DISPLAY}
          </a>
        </div>
      </div>

      <header className="bg-white/95 backdrop-blur-md border-b border-amber-200/90">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-4 h-14 sm:h-16 flex items-center justify-between gap-2">
          <Link href="/" className="flex items-center gap-2.5 min-w-0 group">
            {logoOk ? (
              <img
                src="/images/logo.webp"
                alt="पंडित पवन शर्मा"
                onError={() => setLogoOk(false)}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover border-2 border-amber-500 group-hover:scale-105 transition duration-300 shrink-0"
              />
            ) : (
              <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-amber-100 border-2 border-amber-500 text-[#6b0f1a] font-extrabold flex items-center justify-center shrink-0 text-sm group-hover:scale-105 transition duration-300">
                ॐ
              </span>
            )}
            <div className="leading-tight min-w-0">
              <p className="text-[9px] sm:text-[10px] font-bold text-amber-800 truncate">
                {t(
                  "• विप्र वाणी वैदिक गुरुकुल उज्जैन • अनुभव 2 वर्ष •",
                  "• VIPRA VANI VEDIC GURUKUL UJJAIN • 2 YRS EXP •"
                )}
              </p>
              <p className="text-xs sm:text-base font-extrabold text-[#1f1410] group-hover:text-[#6b0f1a] transition truncate">
                {t("पंडित पवन शर्मा", "Pandit Pavan Sharma")}
              </p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-bold text-stone-700">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative py-1 hover:text-[#6b0f1a] transition duration-200 whitespace-nowrap after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-amber-600 after:transition-all after:duration-300"
              >
                {t(item.hi, item.en)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div className="flex items-center bg-[#fbf7f0] border border-amber-300 rounded-xl p-0.5 text-[10px] sm:text-[11px] font-bold shadow-inner">
              <button
                type="button"
                onClick={() => setLang("hi")}
                className={`px-2 py-1 rounded-lg cursor-pointer transition duration-200 ${
                  lang === "hi"
                    ? "bg-[#6b0f1a] text-white shadow-sm"
                    : "text-stone-700 hover:text-[#6b0f1a]"
                }`}
              >
                हिन्दी
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2 py-1 rounded-lg cursor-pointer transition duration-200 ${
                  lang === "en"
                    ? "bg-[#6b0f1a] text-white shadow-sm"
                    : "text-stone-700 hover:text-[#6b0f1a]"
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="#booking-form"
              className="hidden sm:inline-flex bg-gradient-to-r from-[#6b0f1a] to-[#8f1624] hover:from-[#520912] hover:to-[#70101b] text-white font-bold text-xs sm:text-sm px-4 py-2 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition duration-200 whitespace-nowrap"
            >
              {t("पूजा बुक करें", "Book Puja")}
            </a>

            <button
              type="button"
              aria-label="Menu"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="lg:hidden bg-[#fbf7f0] hover:bg-amber-100 border border-amber-300 text-[#1f1410] px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-[#fffdf9] border-t border-amber-200 px-3 py-3 shadow-lg">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs sm:text-sm font-bold">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-3 py-2.5 rounded-xl bg-white hover:bg-amber-50 border border-amber-200 text-stone-800 hover:text-[#6b0f1a] hover:border-amber-400 transition text-center"
                >
                  {t(item.hi, item.en)}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>
    </div>
  );
}