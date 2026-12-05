"use client";

import { useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import BookingForm from "@/components/BookingForm";

const WHATSAPP_NUMBER = "919302359022";

const HAVAN_PACKAGES = [
  {
    titleHi: "सामान्य हवन",
    titleEn: "Samanya Havan",
    badgeHi: "21 जड़ी-बूटी तांत्रिक हवन",
    badgeEn: "21 Herbs Tantric Havan",
    feeLine: "शुल्क हवन ₹500",
    dakshinaLine: "दक्षिणा 3100",
    timeLine: "समय 1 घंटा",
    descHi:
      "शुल्क हवन ₹500 • 21 प्रकार की जड़ी बूटी द्वारा तांत्रिक हवन • दक्षिणा 3100 • समय 1 घंटा।",
    descEn:
      "Fee ₹500 • 21 herbs tantric havan • Dakshina 3100 • Time 1 hour.",
    bookingLabel:
      "सामान्य हवन (शुल्क हवन ₹500 • 21 जड़ी बूटी तांत्रिक हवन • दक्षिणा 3100 • समय 1 घंटा)",
  },
  {
    titleHi: "विशेष हवन",
    titleEn: "Vishesh Havan",
    badgeHi: "31 जड़ी-बूटी तांत्रिक हवन",
    badgeEn: "31 Herbs Tantric Havan",
    feeLine: "शुल्क 750 • दक्षिणा 5100",
    dakshinaLine: "31 प्रकार की जड़ी बूटी से तांत्रिक हवन",
    timeLine: "समय 2 घंटा",
    descHi:
      "शुल्क 750 • 31 प्रकार की जड़ी बूटी से तांत्रिक हवन • समय 2 घंटा • दक्षिणा 5100।",
    descEn:
      "Fee 750 • 31 herbs tantric havan • Time 2 hours • Dakshina 5100.",
    bookingLabel:
      "विशेष हवन (शुल्क 750 • 31 प्रकार की जड़ी बूटी से तांत्रिक हवन • समय 2 घंटा • दक्षिणा 5100)",
  },
  {
    titleHi: "महाविशेष हवन",
    titleEn: "Mahavishesh Havan",
    badgeHi: "108 जड़ी-बूटी तंत्रोक्त हवन",
    badgeEn: "108 Herbs Tantrokta Havan",
    feeLine: "शुल्क 1150 • दक्षिणा 11000",
    dakshinaLine: "108 प्रकार की जड़ी बूटी द्वारा तंत्रोक्त हवन",
    timeLine: "समय 3 घंटा",
    descHi:
      "शुल्क 1150 • 108 प्रकार की जड़ी बूटी द्वारा तंत्रोक्त हवन • समय 3 घंटा • दक्षिणा 11000।",
    descEn:
      "Fee 1150 • 108 herbs tantrokta havan • Time 3 hours • Dakshina 11000.",
    bookingLabel:
      "महाविशेष हवन (शुल्क 1150 • 108 प्रकार की जड़ी बूटी द्वारा तंत्रोक्त हवन • समय 3 घंटा • दक्षिणा 11000)",
  },
];

const PUJA_SERVICES = [
  {
    title: "बगलामुखी पूजा",
    category: "puja",
    tag: "माँ बगलामुखी नलखेड़ा",
    desc: "विप्र वाणी वैदिक गुरुकुल उज्जैन की शास्त्रीय विधि से बगलामुखी पूजा।",
  },
  {
    title: "बगलामुखी ब्रह्मास्त्र प्रयोग",
    category: "prayog",
    tag: "ब्रह्मास्त्र प्रयोग",
    desc: "यह बगलामुखी ब्रह्मास्त्र प्रयोग है — विशेष साधना व संकल्प।",
  },
  {
    title: "बगलामुखी शताक्षरी गायत्री प्रयोग",
    category: "prayog",
    tag: "शताक्षरी गायत्री प्रयोग",
    desc: "मंत्र शक्ति व आत्मबल हेतु शताक्षरी गायत्री प्रयोग।",
  },
  {
    title: "अपराजिता प्रयोग",
    category: "prayog",
    tag: "अपराजिता प्रयोग",
    desc: "कार्यों में निरंतरता व रक्षा हेतु अपराजिता प्रयोग।",
  },
  {
    title: "बगला अष्टक हवन",
    category: "havan",
    tag: "अष्टक हवन",
    desc: "बगला अष्टक पाठ व आहुतियों के साथ हवन।",
  },
  {
    title: "बगलामुखी बीज मंत्र जाप",
    category: "puja",
    tag: "बीज मंत्र जाप",
    desc: "नाम व गोत्र से बगलामुखी बीज मंत्र जाप।",
  },
  {
    title: "महाविशेष हवन",
    category: "havan",
    tag: "महाविशेष हवन",
    desc: "शुल्क 1150 • 108 प्रकार की जड़ी बूटी द्वारा तंत्रोक्त हवन • समय 3 घंटा • दक्षिणा 11000।",
  },
  {
    title: "राजनीति विजय प्राप्ति हवन",
    category: "havan",
    tag: "राजनीति विजय प्राप्ति हवन",
    desc: "राजनीतिक क्षेत्र में सफलता हेतु विशेष हवन।",
  },
  {
    title: "लक्ष्मी प्राप्ति हवन",
    category: "havan",
    tag: "लक्ष्मी प्राप्ति हवन",
    desc: "धन व व्यापार वृद्धि हेतु लक्ष्मी प्राप्ति हवन।",
  },
  {
    title: "पत्नी मनोरमा हवन",
    category: "havan",
    tag: "पत्नी मनोरमा हवन",
    desc: "दांपत्य सुख व पारिवारिक सौहार्द हेतु हवन।",
  },
];

export default function PujaPage() {
  const { t } = useLang();
  const [selectedService, setSelectedService] = useState(
    HAVAN_PACKAGES[0].bookingLabel
  );
  const [filter, setFilter] = useState<"all" | "prayog" | "havan" | "puja">(
    "all"
  );

  const visibleServices =
    filter === "all"
      ? PUJA_SERVICES
      : PUJA_SERVICES.filter((s) => s.category === filter);

  const selectAndScroll = (label: string) => {
    setSelectedService(label);
    document
      .getElementById("booking-form")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const askWhatsApp = (label: string) => {
    const text = `नमस्ते पंडित पवन शर्मा जी (विप्र वाणी वैदिक गुरुकुल उज्जैन • माँ बगलामुखी नलखेड़ा), मुझे *${label}* के बारे में जानकारी व परामर्श चाहिए।`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="overflow-x-hidden pb-16 md:pb-0">
      <section className="bg-gradient-to-br from-[#2d0509] via-[#580c14] to-[#240306] text-white border-b-4 border-amber-500/80 py-8 sm:py-10 px-3 sm:px-4">
        <div className="max-w-7xl mx-auto text-center space-y-2">
          <p className="text-[11px] sm:text-xs font-bold text-amber-300">
            {t(
              "|| माँ बगलामुखी नलखेड़ा • विप्र वाणी वैदिक गुरुकुल उज्जैन ||",
              "|| MAA BAGLAMUKHI NALKHEDA • VIPRA VANI VEDIC GURUKUL UJJAIN ||"
            )}
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold">
            {t("पूजा, प्रयोग एवं हवन सेवाएँ", "Puja, Prayog & Havan Services")}
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-3 sm:px-4 py-8 sm:py-10 space-y-8">
        <div className="space-y-4">
          <div>
            <p className="text-xs font-bold text-amber-800">
              {t(
                "• हवन शुल्क, जड़ी-बूटी, समय व दक्षिणा •",
                "• HAVAN FEE, HERBS, TIME & DAKSHINA •"
              )}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1f1410]">
              {t("प्रमुख हवन पैकेज", "Main Havan Packages")}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HAVAN_PACKAGES.map((pkg) => {
              const isSelected = selectedService === pkg.bookingLabel;
              return (
                <div
                  key={pkg.bookingLabel}
                  onClick={() => setSelectedService(pkg.bookingLabel)}
                  className={`group bg-white rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition duration-300 space-y-4 cursor-pointer active:scale-[0.99] border ${
                    isSelected
                      ? "border-[#6b0f1a] ring-2 ring-amber-400/60 shadow-xl"
                      : "border-amber-300/90 hover:border-[#6b0f1a] shadow-sm hover:shadow-xl hover:-translate-y-1.5"
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block text-[11px] font-bold bg-amber-100 group-hover:bg-[#6b0f1a] group-hover:text-white text-amber-900 px-3 py-0.5 rounded-full transition">
                        {t(pkg.badgeHi, pkg.badgeEn)}
                      </span>
                      {isSelected && (
                        <span className="text-[11px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                          चयनित ✓
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#1f1410]">
                      {t(pkg.titleHi, pkg.titleEn)}
                    </h3>
                    <div className="bg-[#fbf7f0] border border-amber-200 rounded-xl p-3.5 space-y-1 text-xs sm:text-sm">
                      <p className="font-extrabold text-[#6b0f1a] text-sm sm:text-base">
                        {pkg.feeLine}
                      </p>
                      <p className="font-bold text-stone-800">
                        {pkg.dakshinaLine}
                      </p>
                      <p className="font-bold text-amber-900">{pkg.timeLine}</p>
                    </div>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {t(pkg.descHi, pkg.descEn)}
                    </p>
                  </div>

                  <div
                    className="space-y-2 pt-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => selectAndScroll(pkg.bookingLabel)}
                      className="w-full min-h-[42px] bg-[#6b0f1a] hover:bg-[#520912] text-white font-bold py-2.5 rounded-xl text-xs sm:text-sm cursor-pointer transition"
                    >
                      {t("बुकिंग चुनें", "Select for Booking")}
                    </button>
                    <button
                      type="button"
                      onClick={() => askWhatsApp(pkg.bookingLabel)}
                      className="w-full min-h-[40px] border border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-bold py-2 rounded-xl text-xs cursor-pointer transition"
                    >
                      {t("WhatsApp परामर्श", "Ask on WhatsApp")}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1f1410]">
              {t("सभी पूजा, प्रयोग एवं हवन", "All Puja, Prayog & Havans")}
            </h2>
            <div className="flex flex-wrap gap-1.5 bg-[#fbf7f0] border border-amber-300 p-1 rounded-xl text-xs font-bold">
              {[
                { key: "all", label: "सभी (10)" },
                { key: "prayog", label: "विशेष प्रयोग" },
                { key: "havan", label: "विशेष हवन" },
                { key: "puja", label: "पूजा व जाप" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() =>
                    setFilter(tab.key as "all" | "prayog" | "havan" | "puja")
                  }
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg cursor-pointer transition ${
                    filter === tab.key
                      ? "bg-[#6b0f1a] text-white"
                      : "text-stone-700 hover:text-[#6b0f1a]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {visibleServices.map((item) => (
              <div
                key={item.title}
                className="group bg-white border border-amber-300/80 hover:border-[#6b0f1a] rounded-2xl p-4 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-1.5">
                  <span className="inline-block text-[10px] font-bold bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full">
                    {item.tag}
                  </span>
                  <h3 className="text-base font-extrabold text-[#1f1410]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => selectAndScroll(item.title)}
                  className="w-full min-h-[38px] bg-[#6b0f1a] hover:bg-[#520912] text-white font-bold py-2 rounded-xl text-xs cursor-pointer transition"
                >
                  {t("बुक करें", "Book Now")}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BookingForm selectedService={selectedService} />
    </div>
  );
}