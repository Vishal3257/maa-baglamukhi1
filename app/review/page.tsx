"use client";

import { useLang } from "@/components/LanguageProvider";
import BookingForm from "@/components/BookingForm";

const REVIEWS = [
  {
    name: "राहुल शर्मा",
    city: "उज्जैन",
    service: "21 प्रकार की जड़ी बूटी द्वारा तांत्रिक हवन (दक्षिणा ₹3,100 • 1 घंटा)",
    quote:
      "पंडित पवन शर्मा जी ने 1 घंटे का तांत्रिक हवन स्पष्ट व विधिवत रूप से संपन्न कराया। मार्गदर्शन अत्यंत सरल रहा।",
  },
  {
    name: "पूजा जोशी",
    city: "इंदौर",
    service: "बगलामुखी ब्रह्मास्त्र प्रयोग",
    quote:
      "प्रज्वलित दीपकों व चौकी के साथ बगलामुखी ब्रह्मास्त्र प्रयोग व्यवस्थित रहा और WhatsApp से बुकिंग आसानी से हो गई।",
  },
  {
    name: "मनीष पाटीदार",
    city: "भोपाल",
    service: "विशेष हवन (31 जड़ी-बूटी • दक्षिणा ₹5,100)",
    quote:
      "विप्र वाणी वैदिक गुरुकुल उज्जैन की सेवा और समयपालन बहुत अच्छा लगा।",
  },
  {
    name: "अमित दुबे",
    city: "जयपुर",
    service: "सामान्य हवन (शुल्क ₹500)",
    quote:
      "सामान्य हवन से लेकर विशेष संकल्प तक पंडित पवन शर्मा जी से स्पष्ट जानकारी मिली।",
  },
];

export default function ReviewPage() {
  const { t } = useLang();

  return (
    <div>
      <section className="bg-[#580c14] text-white border-b-4 border-amber-500/80 py-10 px-3 sm:px-4">
        <div className="max-w-7xl mx-auto text-center space-y-2">
          <p className="text-xs font-bold text-amber-300">
            || विप्र वाणी वैदिक गुरुकुल उज्जैन • पंडित पवन शर्मा ||
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold">
            {t("श्रद्धालुओं एवं यजमानों के अनुभव", "Devotee & Yajman Reviews")}
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-3 sm:px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {REVIEWS.map((r) => (
            <div
              key={`${r.name}-${r.service}`}
              className="bg-white border border-amber-300 rounded-2xl p-6 shadow-sm space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                  {r.service}
                </span>
                <span className="text-amber-500 text-sm">★★★★★</span>
              </div>
              <p className="text-sm text-stone-700 leading-relaxed">
                “{r.quote}”
              </p>
              <p className="text-xs font-extrabold text-[#1f1410] pt-1">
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