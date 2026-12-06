"use client";

import { useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import BookingForm from "@/components/BookingForm";

const WHATSAPP_NUMBER = "919302359022";
const PHONE_DISPLAY = "+91 93023 59022";
const EMAIL_DISPLAY = "sharmapavan8451@gmail.com";
const INSTAGRAM_URL =
  "https://www.instagram.com/pavan_sharma0002?cnvx=Y2p6NTVpa2cxaGN0";

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function GmailIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="M3.5 6l8.5 6.5L20.5 6" />
    </svg>
  );
}

function PhoneIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.21 2.2z" />
    </svg>
  );
}

const REVIEWS = [
  {
    name: "राहुल शर्मा",
    city: "उज्जैन",
    puja: "21 प्रकार की जड़ी बूटी द्वारा तांत्रिक हवन (दक्षिणा 3100 • समय 1 घंटा)",
    comment:
      "पंडित पवन शर्मा जी ने 1 घंटे का तांत्रिक हवन स्पष्ट व विधिवत रूप से संपन्न कराया। मार्गदर्शन अत्यंत सरल रहा।",
  },
  {
    name: "पूजा जोशी",
    city: "इंदौर",
    puja: "बगलामुखी ब्रह्मास्त्र प्रयोग",
    comment:
      "बगलामुखी ब्रह्मास्त्र प्रयोग एवं पूजन व्यवस्थित रहा। WhatsApp से बुकिंग आसानी से हो गई।",
  },
  {
    name: "मनीष पाटीदार",
    city: "भोपाल",
    puja: "विशेष हवन (शुल्क 750 • 31 जड़ी-बूटी • समय 2 घंटा • दक्षिणा 5100)",
    comment:
      "विप्र वाणी वैदिक गुरुकुल उज्जैन की सेवा और समयपालन बहुत अच्छा लगा।",
  },
  {
    name: "अमित दुबे",
    city: "जयपुर",
    puja: "सामान्य हवन (शुल्क हवन ₹500)",
    comment:
      "सामान्य हवन से लेकर विशेष संकल्प तक पंडित पवन शर्मा जी से स्पष्ट जानकारी मिली।",
  },
];

export default function AboutPage() {
  const { t } = useLang();
  const [previewImg, setPreviewImg] = useState<{
    src: string;
    title: string;
  } | null>(null);

  return (
    <div className="overflow-x-hidden pb-16 md:pb-0">
      {previewImg && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewImg(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#1b0c09] border border-amber-400/60 rounded-2xl max-w-2xl w-full p-3 sm:p-4 space-y-3 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-2 text-white">
              <p className="text-xs sm:text-sm font-extrabold text-amber-200 truncate">
                {previewImg.title}
              </p>
              <button
                type="button"
                onClick={() => setPreviewImg(null)}
                className="min-h-[36px] px-3 py-1 rounded-lg bg-[#6b0f1a] hover:bg-[#8f1624] text-white text-xs font-bold cursor-pointer"
              >
                ✕ बंद करें
              </button>
            </div>
            <img
              src={previewImg.src}
              alt={previewImg.title}
              className="w-full max-h-[75vh] object-contain rounded-xl bg-black"
            />
          </div>
        </div>
      )}

      <section className="bg-gradient-to-br from-[#2d0509] via-[#580c14] to-[#240306] text-white border-b-4 border-amber-500/80 py-10 px-3 sm:px-4">
        <div className="max-w-7xl mx-auto text-center space-y-2">
          <p className="text-[11px] sm:text-xs font-bold text-amber-300 tracking-wide">
            {t(
              "|| विप्र वाणी वैदिक गुरुकुल उज्जैन • अनुभव: 2 वर्ष • पंडित परिचय ||",
              "|| VIPRA VANI VEDIC GURUKUL UJJAIN • 2 YRS EXP • PANDIT PROFILE ||"
            )}
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold">
            {t("पंडित पवन शर्मा — परिचय", "Pandit Pavan Sharma — Profile")}
          </h1>
        </div>
      </section>

      <section className="bg-white border-b border-amber-200 py-10 sm:py-14 px-3 sm:px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() =>
                setPreviewImg({
                  src: "/images/pavan-3.jpeg",
                  title: "पंडित पवन शर्मा — पीतांबरी वस्त्र",
                })
              }
              className="group block w-full overflow-hidden rounded-2xl border-2 border-amber-300 shadow-md hover:shadow-xl transition duration-300 cursor-pointer"
            >
              <img
                src="/images/pavan-3.jpeg"
                alt="पंडित पवन शर्मा — पीतांबरी वस्त्र"
                className="w-full h-72 sm:h-96 object-cover object-top group-hover:scale-105 transition duration-500"
              />
            </button>
          </div>

          <div className="lg:col-span-7 space-y-4 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-block text-xs font-bold text-amber-900 bg-amber-100 border border-amber-300 px-3.5 py-1 rounded-full">
                {t(
                  "|| विप्र वाणी वैदिक गुरुकुल उज्जैन ||",
                  "|| VIPRA VANI VEDIC GURUKUL UJJAIN ||"
                )}
              </span>
              <span className="inline-block text-xs font-bold text-[#6b0f1a] bg-amber-50 border border-amber-300 px-3.5 py-1 rounded-full">
                {t("अनुभव: 2 वर्ष", "Experience: 2 Years")}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1f1410]">
              {t("पंडित पवन शर्मा", "Pandit Pavan Sharma")}
            </h2>

            <p className="text-sm sm:text-base font-bold text-[#6b0f1a]">
              {t(
                "विप्र वाणी वैदिक गुरुकुल, उज्जैन • अनुभव: 2 वर्ष • माँ बगलामुखी नलखेड़ा",
                "Vipra Vani Vedic Gurukul, Ujjain • Experience: 2 Years • Maa Baglamukhi Nalkheda"
              )}
            </p>

            <p className="text-xs sm:text-base text-stone-700 leading-relaxed">
              {t(
                "2 वर्ष के अनुभव के साथ विप्र वाणी वैदिक गुरुकुल उज्जैन एवं माँ बगलामुखी नलखेड़ा परंपरा के अंतर्गत पंडित पवन शर्मा जी द्वारा बगलामुखी पूजा, बगलामुखी ब्रह्मास्त्र प्रयोग, बगलामुखी शताक्षरी गायत्री प्रयोग, अपराजिता प्रयोग, बगला अष्टक हवन, बगलामुखी बीज मंत्र जाप, महाविशेष हवन, राजनीति विजय प्राप्ति हवन, लक्ष्मी प्राप्ति हवन, पत्नी मनोरमा हवन तथा जड़ी-बूटी हवन सेवाएँ संपन्न की जाती हैं।",
                "With 2 years of experience under Vipra Vani Vedic Gurukul Ujjain and Maa Baglamukhi Nalkheda tradition, Pandit Pavan Sharma conducts Baglamukhi Puja, Brahmastra Prayog, Shatakshari Gayatri Prayog, Aparajita Prayog, Bagla Ashtak Havan, Beej Mantra Jaap, Mahavishesh Havan, Rajniti Vijay Havan, Lakshmi Prapti Havan, Patni Manorama Havan, and herbal havans."
              )}
            </p>

            <div className="text-xs sm:text-sm text-stone-800 space-y-2 bg-[#fbf7f0] border border-amber-200 rounded-2xl p-4 shadow-inner">
              <p>
                <strong>अनुभव:</strong> 2 वर्ष
              </p>
              <p>
                <strong>गुरुकुल:</strong> विप्र वाणी वैदिक गुरुकुल, उज्जैन (म.प्र.)
              </p>
              <p>
                <strong>मंदिर स्थान:</strong> माँ बगलामुखी सिद्धपीठ, नलखेड़ा, जिला - आगर मालवा (म.प्र.) - 465445
              </p>
              <p className="flex items-center gap-2">
                <PhoneIcon className="w-4 h-4 text-[#6b0f1a] shrink-0" />
                <strong>मोबाइल / WhatsApp:</strong> <span>{PHONE_DISPLAY}</span>
              </p>
              <p className="flex items-center gap-2 break-all">
                <GmailIcon className="w-4 h-4 text-rose-700 shrink-0" />
                <strong>ईमेल:</strong>
                <a href={`mailto:${EMAIL_DISPLAY}`} className="underline hover:text-[#6b0f1a]">
                  {EMAIL_DISPLAY}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <InstagramIcon className="w-4 h-4 text-pink-600 shrink-0" />
                <strong>Instagram:</strong>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#6b0f1a] font-bold underline hover:text-amber-800 transition"
                >
                  @pavan_sharma0002
                </a>
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] inline-flex items-center bg-[#16a34a] hover:bg-[#15803d] text-white font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm shadow-sm hover:shadow-md transition"
              >
                WhatsApp पर संपर्क करें
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] inline-flex items-center gap-2 bg-white hover:bg-amber-50 border border-amber-300 text-[#1f1410] font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm transition"
              >
                <InstagramIcon className="w-4 h-4 text-pink-600" />
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-3 sm:px-4 py-10 sm:py-12 space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-bold text-amber-800">
            {t(
              "• श्रद्धालुओं व यजमानों के अनुभव •",
              "• DEVOTEE & YAJMAN EXPERIENCES •"
            )}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1f1410]">
            {t("यजमानों के अनुभव", "Devotee Experiences")}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {REVIEWS.map((r) => (
            <div
              key={`${r.name}-${r.puja}`}
              className="bg-white border border-amber-300/90 hover:border-[#6b0f1a] rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] sm:text-xs font-bold bg-amber-100 text-amber-900 px-3 py-1 rounded-full">
                  {r.puja}
                </span>
                <span className="text-amber-500 text-sm shrink-0">★★★★★</span>
              </div>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                “{r.comment}”
              </p>
              <p className="text-xs font-extrabold text-[#6b0f1a] pt-1">
                {r.name} • {r.city}
              </p>
            </div>
          ))}
        </div>
      </section>

      <BookingForm />
    </div>
  );
}