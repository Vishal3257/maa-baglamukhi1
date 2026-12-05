"use client";

import { useEffect, useState } from "react";
import { useLang } from "./LanguageProvider";

const SERVICES = [
  "सामान्य हवन (शुल्क हवन ₹500 • 21 जड़ी बूटी तांत्रिक हवन • दक्षिणा 3100 • समय 1 घंटा)",
  "विशेष हवन (शुल्क 750 • 31 प्रकार की जड़ी बूटी से तांत्रिक हवन • समय 2 घंटा • दक्षिणा 5100)",
  "महाविशेष हवन (शुल्क 1150 • 108 प्रकार की जड़ी बूटी द्वारा तंत्रोक्त हवन • समय 3 घंटा • दक्षिणा 11000)",
  "बगलामुखी पूजा",
  "बगलामुखी ब्रह्मास्त्र प्रयोग",
  "बगलामुखी शताक्षरी गायत्री प्रयोग",
  "अपराजिता प्रयोग",
  "बगला अष्टक हवन",
  "बगलामुखी बीज मंत्र जाप",
  "राजनीति विजय प्राप्ति हवन",
  "लक्ष्मी प्राप्ति हवन",
  "पत्नी मनोरमा हवन",
];

const WHATSAPP_NUMBER = "919302359022";

interface BookingFormProps {
  selectedService?: string;
  quickNote?: string;
}

export default function BookingForm({
  selectedService,
  quickNote,
}: BookingFormProps) {
  const { t } = useLang();
  const [form, setForm] = useState({
    name: "",
    gotra: "",
    phone: "",
    service: SERVICES[0],
    mode: "नलखेड़ा / लाइव संकल्प",
    date: "",
    note: "",
  });

  useEffect(() => {
    if (
      selectedService &&
      selectedService !== "विक्रांत सरकार उज्जैन तंत्र पूजा"
    ) {
      setForm((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  useEffect(() => {
    if (quickNote) {
      setForm((prev) => ({ ...prev, note: quickNote }));
    }
  }, [quickNote]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const msg = `🙏 जय माँ बगलामुखी • माँ बगलामुखी नलखेड़ा 🙏
पंडित: पंडित पवन शर्मा (विप्र वाणी वैदिक गुरुकुल उज्जैन • अनुभव: 2 वर्ष)

भक्त का नाम: ${form.name}
गोत्र: ${form.gotra || "उपलब्ध नहीं"}
मोबाइल / WhatsApp: ${form.phone}
चयनित पूजा / हवन / प्रयोग: ${form.service}
माध्यम: ${form.mode}
पसंदीदा तिथि: ${form.date || "परामर्श अनुसार"}
विशेष निवेदन: ${form.note || "कोई विशेष निवेदन नहीं"}`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="booking-form"
      className="max-w-4xl mx-auto px-3 sm:px-4 py-10 sm:py-12 overflow-x-hidden"
    >
      <div className="bg-white border-2 border-amber-300 rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-md hover:shadow-xl transition duration-300 min-w-0">
        <div className="text-center space-y-1.5 mb-6">
          <p className="text-[11px] sm:text-xs font-bold text-amber-800">
            {t(
              "• माँ बगलामुखी नलखेड़ा • विप्र वाणी वैदिक गुरुकुल उज्जैन •",
              "• MAA BAGLAMUKHI NALKHEDA • VIPRA VANI VEDIC GURUKUL UJJAIN •"
            )}
          </p>
          <h2 className="text-xl sm:text-3xl font-extrabold text-[#1f1410]">
            {t(
              "ऑनलाइन पूजा, प्रयोग एवं हवन बुकिंग",
              "Online Puja, Prayog & Havan Booking"
            )}
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            {t(
              "पंडित पवन शर्मा जी से सीधा WhatsApp पर संकल्प व बुकिंग विवरण भेजें (9302359022)।",
              "Send your sankalp and booking details directly to Pandit Pavan Sharma Ji on WhatsApp (9302359022)."
            )}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 min-w-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="min-w-0">
              <label className="block text-xs sm:text-sm font-bold text-stone-800 mb-1">
                {t("पूरा नाम *", "Full Name *")}
              </label>
              <input
                type="text"
                required
                placeholder={t("अपना नाम लिखें", "Enter your full name")}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full max-w-full min-h-[44px] rounded-xl bg-[#fbf7f0] border border-amber-300 px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-[#6b0f1a]"
              />
            </div>

            <div className="min-w-0">
              <label className="block text-xs sm:text-sm font-bold text-stone-800 mb-1">
                {t("गोत्र", "Gotra")}
              </label>
              <input
                type="text"
                placeholder={t("जैसे: कश्यप, भारद्वाज", "e.g., Kashyap, Bharadwaj")}
                value={form.gotra}
                onChange={(e) => setForm({ ...form, gotra: e.target.value })}
                className="w-full max-w-full min-h-[44px] rounded-xl bg-[#fbf7f0] border border-amber-300 px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-[#6b0f1a]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="min-w-0">
              <label className="block text-xs sm:text-sm font-bold text-stone-800 mb-1">
                {t("मोबाइल / WhatsApp *", "Mobile / WhatsApp *")}
              </label>
              <input
                type="tel"
                required
                inputMode="tel"
                pattern="[0-9+\-\s]{10,15}"
                placeholder={t("10 अंकों का नंबर", "10-digit mobile number")}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full max-w-full min-h-[44px] rounded-xl bg-[#fbf7f0] border border-amber-300 px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-[#6b0f1a]"
              />
            </div>

            <div className="min-w-0">
              <label className="block text-xs sm:text-sm font-bold text-stone-800 mb-1">
                {t("संकल्प माध्यम", "Sankalp Mode")}
              </label>
              <select
                value={form.mode}
                onChange={(e) => setForm({ ...form, mode: e.target.value })}
                className="w-full max-w-full min-h-[44px] truncate rounded-xl bg-[#fbf7f0] border border-amber-300 px-3 py-2.5 text-xs sm:text-sm text-stone-900 focus:outline-none focus:border-[#6b0f1a]"
              >
                <option value="नलखेड़ा / लाइव संकल्प">
                  {t("नलखेड़ा / लाइव संकल्प", "Nalkheda / Live Sankalp")}
                </option>
                <option value="स्वयं उपस्थित होकर">
                  {t("स्वयं उपस्थित होकर", "In-Person Sankalp")}
                </option>
                <option value="नाम-गोत्र से ई-संकल्प">
                  {t("नाम-गोत्र से ई-संकल्प", "Name & Gotra E-Sankalp")}
                </option>
              </select>
            </div>

            <div className="min-w-0">
              <label className="block text-xs sm:text-sm font-bold text-stone-800 mb-1">
                {t("संभावित तिथि", "Preferred Date")}
              </label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full max-w-full min-h-[44px] rounded-xl bg-[#fbf7f0] border border-amber-300 px-3 py-2.5 text-xs sm:text-sm text-stone-900 focus:outline-none focus:border-[#6b0f1a]"
              />
            </div>
          </div>

          <div className="min-w-0">
            <label className="block text-xs sm:text-sm font-bold text-stone-800 mb-1">
              {t("पूजा / प्रयोग / हवन चुनें *", "Select Puja / Prayog / Havan *")}
            </label>
            <select
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              className="w-full max-w-full min-h-[44px] truncate rounded-xl bg-[#fbf7f0] border border-amber-300 px-3 py-2.5 text-xs sm:text-sm text-stone-900 focus:outline-none focus:border-[#6b0f1a]"
            >
              {SERVICES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0">
            <label className="block text-xs sm:text-sm font-bold text-stone-800 mb-1">
              {t("विशेष निवेदन / समस्या विवरण", "Special Message / Sankalp Details")}
            </label>
            <textarea
              rows={3}
              placeholder={t(
                "अपनी समस्या, मनोकामना या विशेष निवेदन लिखें...",
                "Write your query or sankalp details..."
              )}
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              className="w-full max-w-full rounded-xl bg-[#fbf7f0] border border-amber-300 px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-[#6b0f1a]"
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-[46px] bg-[#16a34a] hover:bg-[#15803d] text-white font-bold py-3.5 rounded-xl transition shadow-md hover:shadow-lg cursor-pointer text-sm sm:text-base"
          >
            {t("WhatsApp पर बुकिंग भेजें →", "Send Booking on WhatsApp →")}
          </button>
        </form>
      </div>
    </section>
  );
}