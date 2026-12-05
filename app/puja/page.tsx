"use client";

import { useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import BookingForm from "@/components/BookingForm";

const WHATSAPP_NUMBER = "919351502082";

const HAVAN_ITEMS = [
  {
    badgeHi: "विशेष शत्रु व बाधा निवारण",
    badgeEn: "Special Protection",
    recHi: "प्रमुख सेवा",
    recEn: "Featured",
    titleHi: "मिर्ची हवन",
    titleEn: "Mirchi Havan",
    dakshina: "परामर्श अनुसार",
    durationHi: "शास्त्रीय विधि",
    durationEn: "Shastric Vidhi",
    samagriHi: "लाल मिर्च व सिद्ध हवन सामग्री",
    samagriEn: "Red Chillies & Siddh Samagri",
    descHi:
      "शत्रु बाधा, तंत्र-मंत्र दोष, नजर व गुप्त विरोधियों से रक्षा हेतु विशेष मिर्ची हवन — नलखेड़ा, मध्य प्रदेश में संपन्न।",
    descEn:
      "Special Mirchi Havan for protection against obstacles and doshas in Nalkheda, MP.",
    bookingLabel: "मिर्ची हवन (शत्रु व बाधा निवारण)",
  },
  {
    badgeHi: "सुख-शांति हेतु",
    badgeEn: "Peace & Harmony",
    titleHi: "सामान्य हवन",
    titleEn: "Samanya Havan",
    dakshina: "₹2,500",
    durationHi: "45 मिनट",
    durationEn: "45 Mins",
    samagriHi: "पीली सरसों व सिद्ध सामग्री",
    samagriEn: "Yellow Mustard & Siddh Samagri",
    descHi:
      "गृह सुख-शांति, दैनिक शुद्धि एवं सामान्य मनोकामना हेतु शास्त्रोक्त हवन।",
    descEn:
      "Shastric havan for household peace, purification, and general wishes.",
    bookingLabel: "सामान्य हवन (₹2,500)",
  },
  {
    badgeHi: "कष्ट व बाधा निवारण",
    badgeEn: "Obstacle Relief",
    titleHi: "विशेष हवन",
    titleEn: "Vishesh Havan",
    dakshina: "₹5,500",
    durationHi: "1.5 घंटे",
    durationEn: "1.5 Hours",
    samagriHi: "विशेष जड़ी-बूटी व हवन सामग्री",
    samagriEn: "Special Herbs & Havan Samagri",
    descHi:
      "व्यापारिक रुकावट, गृह क्लेश एवं कार्यों में आने वाली बाधाओं के निवारण हेतु।",
    descEn:
      "For relief from business hurdles, discord, and recurring obstacles.",
    bookingLabel: "विशेष हवन (₹5,500)",
  },
  {
    badgeHi: "शत्रु-तंत्र नाशक",
    badgeEn: "Enemy & Tantra Shield",
    recHi: "सर्वाधिक अनुशंसित",
    recEn: "Recommended",
    titleHi: "महाविशेष हवन",
    titleEn: "Mahavishesh Havan",
    dakshina: "₹11,000",
    durationHi: "2 घंटे",
    durationEn: "2 Hours",
    samagriHi: "दुर्लभ औषधियाँ व सिद्ध सामग्री",
    samagriEn: "Rare Herbs & Siddh Samagri",
    descHi:
      "कोर्ट-कचहरी, शत्रु बाधा, व्यापार वृद्धि एवं सर्व कार्य सिद्धि हेतु विशेष अनुष्ठान।",
    descEn:
      "Special ritual for legal hurdles, obstacles, business growth, and siddhi.",
    bookingLabel: "महाविशेष हवन (₹11,000)",
  },
];

const ANUSHTHAN_ITEMS = [
  {
    titleHi: "21,000 महामंत्र जाप अनुष्ठान",
    titleEn: "21,000 Mahamantra Jaap Anushthan",
    dakshina: "₹17,000",
    metaHi: "1–2 दिवस • दशांश हवन सहित",
    metaEn: "1–2 Days • Includes Dashansh Havan",
    descHi:
      "वैदिक विधि से मूल मंत्र का 21,000 जाप एवं दशांश हवन अनुष्ठान।",
    descEn:
      "21,000 Vedic mantra chanting followed by dashansh havan.",
    bookingLabel: "21,000 महामंत्र जाप अनुष्ठान (₹17,000)",
  },
  {
    titleHi: "36,000 महामंत्र जाप अनुष्ठान",
    titleEn: "36,000 Mahamantra Jaap Anushthan",
    dakshina: "₹21,000",
    metaHi: "2–3 दिवस • विशेष हवन सहित",
    metaEn: "2–3 Days • Includes Special Havan",
    descHi:
      "36 अक्षरी मूल मंत्र का 36,000 जाप — कठिन बाधाओं व विवादों के शमन हेतु।",
    descEn:
      "36,000 chanting of the 36-syllable mantra for protection and relief.",
    bookingLabel: "36,000 महामंत्र जाप अनुष्ठान (₹21,000)",
  },
];

export default function PujaPage() {
  const { t } = useLang();
  const [category, setCategory] = useState<"all" | "havan" | "anushthan">("all");
  const [selectedService, setSelectedService] = useState(
    "मिर्ची हवन (शत्रु व बाधा निवारण)"
  );

  const selectAndScroll = (label: string) => {
    setSelectedService(label);
    document.getElementById("booking-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const askWhatsApp = (label: string) => {
    const text = `नमस्ते आचार्य दीपक पुरोहित जी (नलखेड़ा, म.प्र.), मुझे *${label}* के बारे में जानकारी व परामर्श चाहिए।`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div>
      {/* Dedicated Puja & Havan Page Banner */}
      <section className="bg-[#580c14] text-white border-b-4 border-amber-500/80 py-10 px-3 sm:px-4">
        <div className="max-w-7xl mx-auto text-center space-y-2.5">
          <p className="text-xs font-bold text-amber-300">
            {t(
              "|| हवन एवं अनुष्ठान सेवा पृष्ठ • नलखेड़ा, मध्य प्रदेश ||",
              "|| HAVAN & ANUSHTHAN SERVICES PAGE • NALKHEDA, MP ||"
            )}
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold">
            {t(
              "मिर्ची हवन एवं सभी प्रकार के हवन व अनुष्ठान",
              "Mirchi Havan & All Vedic Havans / Anushthans"
            )}
          </h1>
          <p className="text-xs sm:text-sm text-amber-100/90 max-w-2xl mx-auto">
            {t(
              "आचार्य दीपक पुरोहित जी (पिताजी: हरिराम जी पुरोहित • अनुभव 6 वर्ष) के सान्निध्य में शास्त्रोक्त हवन व अनुष्ठान चुनें और सीधे WhatsApp पर बुक करें।",
              "Choose your havan or anushthan under Acharya Deepak Purohit Ji (Father: Hariram Ji Purohit • 6 yrs exp) and book via WhatsApp."
            )}
          </p>
        </div>
      </section>

      {/* Filter & Complete Havan / Anushthan Catalog */}
      <section className="max-w-7xl mx-auto px-3 sm:px-4 py-10 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategory("all")}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold border cursor-pointer transition ${
                category === "all"
                  ? "bg-[#6b0f1a] text-white border-[#6b0f1a]"
                  : "bg-white text-stone-700 border-amber-300"
              }`}
            >
              {t("सभी सेवाएँ", "All Services")}
            </button>
            <button
              type="button"
              onClick={() => setCategory("havan")}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold border cursor-pointer transition ${
                category === "havan"
                  ? "bg-[#6b0f1a] text-white border-[#6b0f1a]"
                  : "bg-white text-stone-700 border-amber-300"
              }`}
            >
              {t("मिर्ची हवन व हवन", "Mirchi Havan & Havans")}
            </button>
            <button
              type="button"
              onClick={() => setCategory("anushthan")}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold border cursor-pointer transition ${
                category === "anushthan"
                  ? "bg-[#6b0f1a] text-white border-[#6b0f1a]"
                  : "bg-white text-stone-700 border-amber-300"
              }`}
            >
              {t("महामंत्र जाप अनुष्ठान", "Mantra Jaap Anushthan")}
            </button>
          </div>
        </div>

        {(category === "all" || category === "havan") && (
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1f1410]">
              {t("मिर्ची हवन एवं हवन श्रेणियाँ", "Mirchi Havan & Havan Categories")}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
              {HAVAN_ITEMS.map((c) => (
                <div
                  key={c.titleHi}
                  className="bg-white border border-amber-300 rounded-2xl p-5 flex flex-col justify-between shadow-sm"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-[11px] font-bold bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded">
                        {t(c.badgeHi, c.badgeEn)}
                      </span>
                      {c.recHi && (
                        <span className="text-[10px] font-bold bg-[#6b0f1a] text-white px-2 py-0.5 rounded">
                          {t(c.recHi, c.recEn)}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-extrabold text-[#1f1410]">
                      {t(c.titleHi, c.titleEn)}
                    </h3>
                    <div className="bg-[#fbf7f0] border border-amber-200 rounded-xl p-3 flex items-baseline justify-between gap-2">
                      <span className="text-sm sm:text-base font-extrabold text-[#6b0f1a]">
                        {c.dakshina}
                      </span>
                      <span className="text-xs font-semibold text-stone-700">
                        {t(c.durationHi, c.durationEn)}
                      </span>
                    </div>
                    <p className="text-xs text-stone-700">
                      <strong>{t("सामग्री:", "Samagri:")}</strong>{" "}
                      {t(c.samagriHi, c.samagriEn)}
                    </p>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      {t(c.descHi, c.descEn)}
                    </p>
                  </div>

                  <div className="pt-4 space-y-2">
                    <button
                      type="button"
                      onClick={() => selectAndScroll(c.bookingLabel)}
                      className="w-full bg-[#6b0f1a] hover:bg-[#520912] text-white font-bold py-2.5 rounded-xl text-xs sm:text-sm cursor-pointer transition"
                    >
                      {t("हवन बुक करें", "Book Havan")}
                    </button>
                    <button
                      type="button"
                      onClick={() => askWhatsApp(c.bookingLabel)}
                      className="w-full border border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-bold py-2 rounded-xl text-xs cursor-pointer transition"
                    >
                      {t("WhatsApp परामर्श", "Ask on WhatsApp")}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {(category === "all" || category === "anushthan") && (
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1f1410]">
              {t("महामंत्र जाप एवं विशेष अनुष्ठान", "Mantra Jaap & Special Anushthans")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {ANUSHTHAN_ITEMS.map((a) => (
                <div
                  key={a.titleHi}
                  className="bg-white border border-amber-300 rounded-2xl p-6 flex flex-col justify-between shadow-sm space-y-4"
                >
                  <div className="space-y-2.5">
                    <h3 className="text-xl font-extrabold text-[#1f1410]">
                      {t(a.titleHi, a.titleEn)}
                    </h3>
                    <div className="bg-[#fbf7f0] border border-amber-200 rounded-xl p-3.5 flex items-center justify-between">
                      <span className="text-xl font-extrabold text-[#6b0f1a]">
                        {a.dakshina}
                      </span>
                      <span className="text-xs font-bold text-stone-700">
                        {t(a.metaHi, a.metaEn)}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {t(a.descHi, a.descEn)}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => selectAndScroll(a.bookingLabel)}
                      className="w-full bg-[#6b0f1a] hover:bg-[#520912] text-white font-bold py-2.5 rounded-xl text-sm cursor-pointer"
                    >
                      {t("अनुष्ठान बुक करें", "Book Anushthan")}
                    </button>
                    <button
                      type="button"
                      onClick={() => askWhatsApp(a.bookingLabel)}
                      className="w-full border border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-bold py-2 rounded-xl text-xs cursor-pointer"
                    >
                      {t("WhatsApp परामर्श", "Ask on WhatsApp")}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <BookingForm selectedService={selectedService} />
    </div>
  );
}