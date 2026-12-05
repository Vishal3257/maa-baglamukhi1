"use client";

import { useLang } from "@/components/LanguageProvider";
import BookingForm from "@/components/BookingForm";

const WHATSAPP_NUMBER = "919302359022";
const PHONE_DISPLAY = "+91 93023 59022";
const EMAIL_DISPLAY = "sharmapavan8451@gmail.com";
const INSTAGRAM_URL =
  "https://www.instagram.com/pavan_sharma0002?cnvx=Y2p6NTVpa2cxaGN0";

export default function ContactPage() {
  const { t } = useLang();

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
            {t("संपर्क विवरण एवं परामर्श", "Contact Details & Consultation")}
          </h1>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-3 sm:px-4 py-8 sm:py-10">
        <div className="bg-white border-2 border-amber-300 rounded-3xl p-5 sm:p-8 shadow-sm space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="bg-[#fbf7f0] border border-amber-200 rounded-2xl p-4 space-y-1">
              <p className="text-xs font-bold text-amber-800">आचार्य / पंडित</p>
              <p className="text-base font-extrabold text-[#1f1410]">
                पंडित पवन शर्मा (अनुभव: 2 वर्ष)
              </p>
              <p className="text-stone-600">
                विप्र वाणी वैदिक गुरुकुल, उज्जैन (म.प्र.)
              </p>
            </div>

            <div className="bg-[#fbf7f0] border border-amber-200 rounded-2xl p-4 space-y-1">
              <p className="text-xs font-bold text-amber-800">मंदिर स्थान</p>
              <p className="text-sm font-extrabold text-[#1f1410] leading-relaxed">
                माँ बगलामुखी सिद्धपीठ, नलखेड़ा, जिला - आगर मालवा (म.प्र.) - 465445
              </p>
            </div>

            <div className="bg-[#fbf7f0] border border-amber-200 rounded-2xl p-4 space-y-1">
              <p className="text-xs font-bold text-amber-800">मोबाइल / WhatsApp</p>
              <p className="text-base font-extrabold text-[#6b0f1a]">
                {PHONE_DISPLAY}
              </p>
              <p className="text-stone-600 break-all">ईमेल: {EMAIL_DISPLAY}</p>
            </div>

            <div className="bg-[#fbf7f0] border border-amber-200 rounded-2xl p-4 space-y-2">
              <p className="text-xs font-bold text-amber-800">त्वरित माध्यम</p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`tel:${WHATSAPP_NUMBER}`}
                  className="min-h-[38px] inline-flex items-center bg-[#6b0f1a] hover:bg-[#520912] text-white font-bold px-3.5 py-2 rounded-xl text-xs transition"
                >
                  सीधा कॉल
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] inline-flex items-center bg-[#16a34a] hover:bg-[#15803d] text-white font-bold px-3.5 py-2 rounded-xl text-xs transition"
                >
                  WhatsApp
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] inline-flex items-center bg-white hover:bg-amber-50 border border-amber-300 text-[#1f1410] font-bold px-3.5 py-2 rounded-xl text-xs transition"
                >
                  @pavan_sharma0002
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BookingForm />
    </div>
  );
}