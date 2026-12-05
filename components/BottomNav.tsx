"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const WHATSAPP_NUMBER = "919302359022";

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <>
      {/* दाएँ कोने में Floating Call व WhatsApp बटन */}
      <div className="fixed bottom-24 right-3 z-40 flex flex-col gap-2.5 md:bottom-6 md:right-6">
        <a
          href={`tel:${WHATSAPP_NUMBER}`}
          aria-label="Call Pandit Pavan Sharma"
          className="w-11 h-11 rounded-full bg-[#8f1624] hover:bg-[#6b0f1a] text-white shadow-lg border-2 border-white flex items-center justify-center hover:scale-105 transition"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5 fill-current"
            aria-hidden="true"
          >
            <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.21 2.2z" />
          </svg>
        </a>

        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Booking"
          className="w-11 h-11 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white shadow-lg border-2 border-white flex items-center justify-center hover:scale-105 transition"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5 fill-current"
            aria-hidden="true"
          >
            <path d="M12.04 2C6.52 2 2.04 6.48 2.04 12c0 1.77.46 3.5 1.34 5.02L2 22l5.13-1.35A9.93 9.93 0 0012.04 22c5.52 0 10-4.48 10-10s-4.48-10-10-10zm5.82 14.2c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.14.11-1.84-.11-.42-.13-.97-.31-1.67-.61-2.94-1.27-4.86-4.23-5.01-4.43-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.58.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.02 1.12 1 2.07 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.35.07.12.07.72-.17 1.4z" />
          </svg>
        </a>
      </div>

      {/* मोबाइल बॉटम आइकन बार (बीच में उठा हुआ "पूजा बुकिंग" बटन) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-amber-300 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] grid grid-cols-5 items-end px-1 pt-1.5 pb-1.5 text-[10px] font-bold"
      >
        <Link
          href="/"
          className={`flex flex-col items-center justify-center gap-0.5 py-0.5 rounded-lg ${
            pathname === "/" ? "text-[#7c111d] bg-amber-50" : "text-stone-600"
          }`}
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current stroke-2">
            <path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z" />
          </svg>
          <span>मुख्य</span>
        </Link>

        <Link
          href="/about"
          className={`flex flex-col items-center justify-center gap-0.5 py-0.5 rounded-lg ${
            pathname === "/about" ? "text-[#7c111d] bg-amber-50" : "text-stone-600"
          }`}
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current stroke-2">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6" />
          </svg>
          <span>परिचय</span>
        </Link>

        <a
          href="#booking-form"
          className="relative -top-3 mx-auto flex flex-col items-center justify-center bg-gradient-to-b from-[#8f1624] to-[#630b15] text-white px-2.5 py-2 rounded-xl shadow-lg border-2 border-amber-300/80 whitespace-nowrap"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current stroke-2 mb-0.5">
            <rect x="3" y="4" width="18" height="17" rx="2" />
            <path d="M8 2v4M16 2v4M3 10h18" />
          </svg>
          <span className="text-[10px] font-extrabold leading-none">पूजा बुकिंग</span>
        </a>

        <Link
          href="/mandir"
          className={`flex flex-col items-center justify-center gap-0.5 py-0.5 rounded-lg ${
            pathname === "/mandir" ? "text-[#7c111d] bg-amber-50" : "text-stone-600"
          }`}
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current stroke-2">
            <path d="M12 3l8 6v11H4V9l8-6z" />
            <path d="M10 20v-6h4v6" />
          </svg>
          <span>मंदिर</span>
        </Link>

        <Link
          href="/gallery"
          className={`flex flex-col items-center justify-center gap-0.5 py-0.5 rounded-lg ${
            pathname === "/gallery" ? "text-[#7c111d] bg-amber-50" : "text-stone-600"
          }`}
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current stroke-2">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <circle cx="9" cy="10" r="1.5" />
            <path d="M21 15l-5-5-6 6-3-3-4 4" />
          </svg>
          <span>गैलरी</span>
        </Link>
      </nav>
    </>
  );
}