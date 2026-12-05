"use client";

import { useEffect, useState } from "react";
import { useLang } from "./LanguageProvider";

const SERVICES = [
  "सामान्य हवन (शुल्क ₹500)",
  "21 प्रकार की जड़ी बूटी द्वारा तांत्रिक हवन (दक्षिणा 3100 • समय 1 घंटा)",
  "विशेष हवन (शुल्क 750 • 31 जड़ी बूटी • समय 2 घंटा • दक्षिणा 5100)",
  "महाविशेष हवन (शुल्क 1150 • 108 जड़ी बूटी • समय 3 घंटा • दक्षिणा 11000)",
  "बगलामुखी पूजा",
  "बगलामुखी ब्रह्मास्त्र प्रयोग",
  "बगलामुखी शताक्षरी गायत्री प्रयोग",
  "अपराजिता प्रयोग",
  "बगला अष्टक हवन",
  "बगलामुखी बीज मंत्र जाप",
  "राजनीति विजय प्राप्ति हवन",
  "लक्ष्मी प्राप्ति हवन",
  "पत्नी मनोरमा हवन",
  "विक्रांत सरकार उज्जैन तंत्र पूजा",
];

const WHATSAPP_NUMBER = "919302359022";

interface BookingFormProps {
  selectedService?: string;
}

export default function BookingForm({ selectedService }: BookingFormProps) {
  const { t } = useLang();
  const [form, setForm] = useState({
    name: "",
    gotra: "",
    phone: "",
    service: SERVICES[1],
    mode: "उज्जैन पीठ / लाइव संकल्प",
    date: "",
    note: "",
  });

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const msg = `🙏 *जय माँ बगलामुखी • विक्रांत सरकार उज्जैन* 🙏
*पंडित:* पंडित पवन शर्मा (विप्र वाणी वैदिक गुरुकुल उज्जैन)

*भक्त का नाम:* ${form.name}
*गोत्र:* ${form.gotra || "उपलब्ध नहीं"}
*मोबाइल / WhatsApp:* ${form.phone}
*चयनित पूजा / हवन / प्रयोग:* ${form.service}
*माध्यम:* ${form.mode}
*पसंदीदा तिथि:* ${form.date || "परामर्श अनुसार"}
*विशेष निवेदन:* ${form.note || "कोई विशेष निवेदन नहीं"}`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section id="booking-form" className="max-w-4xl mx-auto px-3 sm:px-4 py-12">
      <div className="bg-white border-2 border-amber-300 rounded-2xl p-5 sm:p-8 shadow-md">
        <div className="text-center space-y-1.5 mb-6">
          <p className="text-xs font-bold text-amber-700">
            {t(
              "• विप्र वाणी वैदिक गुरुकुल उज्जैन • सीधे WhatsApp बुकिंग •",
              "• VIPRA VANI VEDIC GURUKUL UJJAIN • DIRECT WHATSAPP BOOKING •"
            )}
          </p>
          <h2 className="text-xl sm:text-3xl font-extrabold text-[#1f1410]">
            {t("ऑनलाइन पूजा, प्रयोग एवं हवन बुकिंग", "Online Puja, Prayog & Havan Booking")}
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            {t(
              "पंडित पवन शर्मा जी से सीधा WhatsApp पर संकल्प व बुकिंग विवरण भेजें (9302359022)।",
              "Send your sankalp and booking details directly to Pandit Pavan Sharma Ji on WhatsApp (9302359022)."
            )}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs sm:text-sm font-bold text-stone-800 mb-1">
                {t("पूरा नाम *", "Full Name *")}
              </label>
              <input
                type="text"
                required
                placeholder={t("अपना नाम लिखें", "Enter your full name")}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl bg-[#fbf7f0] border border-amber-300 px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-[#6b0f1a]"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-bold text-stone-800 mb-1">
                {t("गोत्र", "Gotra")}
              </label>
              <input
                type="text"
                placeholder={t("जैसे: कश्यप, भारद्वाज", "e.g., Kashyap, Bharadwaj")}
                value={form.gotra}
                onChange={(e) => setForm({ ...form, gotra: e.target.value })}
                className="w-full rounded-xl bg-[#fbf7f0] border border-amber-300 px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-[#6b0f1a]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs sm:text-sm font-bold text-stone-800 mb-1">
                {t("मोबाइल / WhatsApp *", "Mobile / WhatsApp *")}
              </label>
              <input
                type="tel"
                required
                placeholder={t("10 अंकों का नंबर", "10-digit mobile number")}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded-xl bg-[#fbf7f0] border border-amber-300 px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-[#6b0f1a]"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-bold text-stone-800 mb-1">
                {t("संकल्प माध्यम", "Sankalp Mode")}
              </label>
              <select
                value={form.mode}
                onChange={(e) => setForm({ ...form, mode: e.target.value })}
                className="w-full rounded-xl bg-[#fbf7f0] border border-amber-300 px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-[#6b0f1a]"
              >
                <option value="उज्जैन पीठ / लाइव संकल्प">
                  {t("उज्जैन पीठ / लाइव संकल्प", "Ujjain Peeth / Live Sankalp")}
                </option>
                <option value="स्वयं उज्जैन उपस्थित होकर">
                  {t("स्वयं उज्जैन उपस्थित होकर", "In-Person at Ujjain")}
                </option>
                <option value="नाम-गोत्र से ई-संकल्प">
                  {t("नाम-गोत्र से ई-संकल्प", "Name & Gotra E-Sankalp")}
                </option>
              </select>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-bold text-stone-800 mb-1">
                {t("संभावित तिथि", "Preferred Date")}
              </label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full rounded-xl bg-[#fbf7f0] border border-amber-300 px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-[#6b0f1a]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-bold text-stone-800 mb-1">
              {t("पूजा / प्रयोग / हवन चुनें *", "Select Puja / Prayog / Havan *")}
            </label>
            <select
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              className="w-full rounded-xl bg-[#fbf7f0] border border-amber-300 px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-[#6b0f1a]"
            >
              {!SERVICES.includes(form.service) && (
                <option value={form.service}>{form.service}</option>
              )}
              {SERVICES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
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
              className="w-full rounded-xl bg-[#fbf7f0] border border-amber-300 px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-[#6b0f1a]"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#16a34a] hover:bg-[#15803d] text-white font-bold py-3.5 rounded-xl transition shadow cursor-pointer text-sm sm:text-base"
          >
            {t("WhatsApp पर बुकिंग भेजें →", "Send Booking on WhatsApp →")}
          </button>
        </form>
      </div>
    </section>
  );
}