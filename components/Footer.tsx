"use client";

import Link from "next/link";
import { useLang } from "./LanguageProvider";

const WHATSAPP_URL = "https://wa.me/919302359022";
const INSTAGRAM_URL =
  "https://www.instagram.com/pavan_sharma0002?cnvx=Y2p6NTVpa2cxaGN0";

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.04 2C6.52 2 2.04 6.48 2.04 12c0 1.77.46 3.5 1.34 5.02L2 22l5.13-1.35A9.93 9.93 0 0012.04 22c5.52 0 10-4.48 10-10s-4.48-10-10-10zm5.82 14.2c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.14.11-1.84-.11-.42-.13-.97-.31-1.67-.61-2.94-1.27-4.86-4.23-5.01-4.43-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.58.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.02 1.12 1 2.07 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.35.07.12.07.72-.17 1.4z" />
    </svg>
  );
}

function GmailIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="M3.5 6l8.5 6.5L20.5 6" />
    </svg>
  );
}

function PhoneIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.21 2.2z" />
    </svg>
  );
}

function LocationIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M12 21s7-6.2 7-11.5a7 7 0 10-14 0C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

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
              "सर्व बगलामुखी पूजा एवं माँ बगलामुखी नलखेड़ा अनुष्ठान सेवाएँ।",
              "Sarva Baglamukhi Puja & Maa Baglamukhi Nalkheda Anushthan Services."
            )}
          </p>

          <div className="flex flex-wrap gap-2 pt-2 text-xs font-bold">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#fbf7f0] border border-amber-300 text-[#6b0f1a] hover:bg-amber-100 transition"
            >
              <InstagramIcon className="w-4 h-4 text-pink-600 shrink-0" />
              <span>Instagram (@pavan_sharma0002)</span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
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

        <div className="space-y-2.5 min-w-0">
          <h4 className="font-bold text-[#1f1410]">
            {t("संपर्क विवरण", "Contact Details")}
          </h4>
          <p className="flex items-start gap-2 text-xs sm:text-sm text-stone-600 leading-relaxed">
            <LocationIcon className="w-4 h-4 text-[#6b0f1a] shrink-0 mt-0.5" />
            <span>
              स्थान: माँ बगलामुखी सिद्धपीठ, नलखेड़ा, जिला - आगर मालवा (म.प्र.) - 465445
            </span>
          </p>
          <p className="flex items-center gap-2 text-xs sm:text-sm text-stone-700 font-semibold">
            <PhoneIcon className="w-4 h-4 text-[#6b0f1a] shrink-0" />
            <span>मोबाइल / WhatsApp: +91 9302359022</span>
          </p>
          <a
            href="mailto:sharmapavan8451@gmail.com"
            className="flex items-center gap-2 text-xs sm:text-sm text-stone-700 hover:text-[#6b0f1a] font-semibold break-all transition"
          >
            <GmailIcon className="w-4 h-4 text-rose-700 shrink-0" />
            <span>ईमेल: sharmapavan8451@gmail.com</span>
          </a>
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