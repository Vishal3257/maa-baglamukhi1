"use client";

import Link from "next/link";
import { useLang } from "./LanguageProvider";

const WHATSAPP_URL = "https://wa.me/919302359022";
const INSTAGRAM_URL =
  "https://www.instagram.com/pavan_sharma0002?cnvx=Y2p6NTVpa2cxaGN0";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-white border-t-2 border-amber-300/80 text-stone-700 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 text-sm">
        <div className="space-y-2 min-w-0">
          <p className="text-xs font-bold text-amber-700">
            || विप्र वाणी वैदिक गुरुकुल • उज्जैन ||
          </p>
          <h3 className="text-lg font-extrabold text-[#6b0f1a]">
            {t("पंडित पवन शर्मा", "Pandit Pavan Sharma")}
          </h3>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            {t(
              "सर्व बगलामुखी पूजा एवं विक्रांत सरकार तंत्र पूजा।",
              "Sarva Baglamukhi Puja & Vikrant Sarkar Tantra Puja."
            )}
          </p>

          <div className="flex flex-wrap gap-2 pt-2 text-xs font-bold">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-[#fbf7f0] border border-amber-300 text-[#6b0f1a] hover:bg-amber-100 transition"
            >
              Instagram (@pavan_sharma0002)
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="space-y-2 min-w-0">
          <h4 className="font-bold text-[#1f1410]">{t("पृष्ठ", "Pages")}</h4>
          <ul className="grid grid-cols-2 gap-1.5 text-xs sm:text-sm">
            <li>
              <Link href="/" className="hover:text-[#6b0f1a] transition">
                {t("मुख्य पृष्ठ", "Home")}
              </Link>
            </li>
            <li>
              <Link href="/puja" className="hover:text-[#6b0f1a] transition">
                {t("पूजा व प्रयोग", "Puja & Prayog")}
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#6b0f1a] transition">
                {t("पंडित परिचय", "Pandit Profile")}
              </Link>
            </li>
            <li>
              <Link href="/mandir" className="hover:text-[#6b0f1a] transition">
                {t("मंदिर", "Mandir")}
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-[#6b0f1a] transition">
                {t("गैलरी", "Gallery")}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#6b0f1a] transition">
                {t("संपर्क", "Contact")}
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2 min-w-0">
          <h4 className="font-bold text-[#1f1410]">
            {t("संपर्क विवरण", "Contact Details")}
          </h4>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            स्थान: माँ बगलामुखी सिद्धपीठ, नलखेड़ा, जिला - आगर मालवा (म.प्र.) - 465445
          </p>
          <p className="text-xs sm:text-sm text-stone-700 font-semibold">
            मोबाइल / WhatsApp: +91 9302359022
          </p>
          <p className="text-xs sm:text-sm text-stone-700 font-semibold break-all">
            ईमेल: sharmapavan8451@gmail.com
          </p>
        </div>
      </div>

      <div className="bg-[#fbf7f0] border-t border-amber-200 py-4 px-3 sm:px-4 text-xs text-stone-600 pb-20 md:pb-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1.5 text-center sm:text-left">
          <p>
            © 2026{" "}
            {t(
              "पंडित पवन शर्मा • विप्र वाणी वैदिक गुरुकुल, उज्जैन",
              "Pandit Pavan Sharma • Vipra Vani Vedic Gurukul, Ujjain"
            )}
          </p>
          <p className="font-semibold text-stone-700">
            Designed &amp; Developed by{" "}
            <span className="font-extrabold text-[#6b0f1a]">
              Prism Infotech Solution
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}