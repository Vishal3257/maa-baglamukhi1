"use client";

import { useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import BookingForm from "@/components/BookingForm";

const WHATSAPP_NUMBER = "919302359022";
const PHONE_DISPLAY = "+91 93023 59022";
const EMAIL_DISPLAY = "sharmapavan8451@gmail.com";
const INSTAGRAM_URL =
  "https://www.instagram.com/pavan_sharma0002?cnvx=Y2p6NTVpa2cxaGN0";

const CHAPTERS = [
  {
    id: "swaroop",
    tab: "१. माँ का स्वरूप",
    badge: "अध्याय 01",
    title: "माँ बगलामुखी कौन हैं",
    body1:
      "माँ बगलामुखी दस महाविद्याओं में आठवीं महाविद्या मानी जाती हैं। पीले रंग से जुड़े होने के कारण उन्हें पीताम्बरा देवी भी कहा जाता है। मान्यता है कि वे वाणी, शत्रु-बाधा और संकटों को स्तंभित कर अपने भक्तों की रक्षा करती हैं।",
    body2:
      "कथा के अनुसार, जगत को एक भीषण तूफ़ान से बचाने के लिए भगवान विष्णु ने हरिद्रा सरोवर के पास तपस्या की और वहीं माँ प्रकट हुईं। एक अन्य कथा में मदन नामक असुर को वरदान मिला था कि वह जो कहे वही हो जाए, तब माँ ने उसकी वाणी को स्तंभित कर दिया।",
  },
  {
    id: "katha",
    tab: "२. पौराणिक कथा",
    badge: "अध्याय 02",
    title: "नलखेड़ा सिद्धपीठ की पौराणिक गाथा",
    body1:
      "मध्य प्रदेश के आगर-मालवा जिले के नलखेड़ा में पावन लखुन्दर नदी के तट पर स्थित यह मंदिर महाभारत कालीन सिद्धपीठ माना जाता है। मान्यता है कि भगवान श्रीकृष्ण के मार्गदर्शन में पांडवों ने यहाँ माँ बगलामुखी की आराधना कर विजय प्राप्त की थी।",
    body2:
      "यह पावन तीर्थ धार्मिक, आध्यात्मिक और तांत्रिक तीनों ही तरह की साधनाओं एवं सिद्धियों के लिए विश्वविख्यात है।",
  },
  {
    id: "mandir",
    tab: "३. मंदिर स्वरूप",
    badge: "अध्याय 03",
    title: "मंदिर परिसर एवं त्रिशक्ति स्वरूप",
    body1:
      "नलखेड़ा मंदिर के गर्भगृह में माँ बगलामुखी त्रिशक्ति स्वरूप (स्वयंभू प्रतिमा, मान्यता के अनुसार) में विराजमान हैं। परिसर में भैरव, हनुमान, श्रीकृष्ण विग्रह तथा अखंड जाग्रत हवन कुंड स्थापित हैं।",
    body2:
      "पीताम्बरी वस्त्र, पीले पुष्प और हल्दी की माला से माँ का दिव्य श्रृंगार एवं पूजन किया जाता है।",
  },
  {
    id: "sadhana",
    tab: "४. साधना व हवन",
    badge: "अध्याय 04",
    title: "विशेष साधना, प्रयोग एवं हवन",
    body1:
      "यहाँ संपन्न होने वाला बगलामुखी महाहवन (अग्नि अनुष्ठान) अत्यंत प्रभावशाली माना जाता है। पंडित पवन शर्मा जी (विप्र वाणी वैदिक गुरुकुल उज्जैन • अनुभव: 2 वर्ष) के मार्गदर्शन में बगलामुखी पूजा, ब्रह्मास्त्र प्रयोग, शताक्षरी गायत्री प्रयोग, अपराजिता प्रयोग, बगला अष्टक हवन एवं जड़ी-बूटी हवन संपन्न होते हैं।",
    body2:
      "श्रद्धालु शत्रु बाधा निवारण, न्यायालयीन विजय, राजनीति विजय, व्यापार समृद्धि व मनोकामना पूर्ति हेतु अनुष्ठान कराते हैं।",
  },
  {
    id: "parv",
    tab: "५. प्रमुख पर्व",
    badge: "अध्याय 05",
    title: "प्रमुख पर्व एवं विशेष तिथियाँ",
    body1:
      "बगलामुखी जयंती (वैशाख शुक्ल अष्टमी), चैत्र व शारदीय नवरात्रि, गुप्त नवरात्रि, अमावस्या तथा विशेष चतुर्दशी पर मंदिर में भव्य श्रृंगार, महाआरती एवं विशेष अनुष्ठान होते हैं।",
    body2:
      "विशेष पर्वों पर दर्शन व हवन बुकिंग के लिए पंडित पवन शर्मा जी से अग्रिम संपर्क किया जा सकता है।",
  },
];

export default function MandirPage() {
  const { t } = useLang();
  const [activeChapter, setActiveChapter] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const chapter = CHAPTERS[activeChapter];

  return (
    <div className="overflow-x-hidden pb-16 md:pb-0">
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#1b0c09] border border-amber-400/60 rounded-2xl max-w-3xl w-full p-3 sm:p-4 space-y-3 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-2 text-white">
              <p className="text-xs sm:text-sm font-extrabold text-amber-200 truncate">
                श्री माँ बगलामुखी मंदिर — नलखेड़ा धाम
              </p>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="min-h-[36px] px-3 py-1 rounded-lg bg-[#6b0f1a] hover:bg-[#8f1624] text-white text-xs font-bold cursor-pointer"
              >
                ✕ बंद करें
              </button>
            </div>
            <img
              src="/images/temple.webp"
              alt="श्री माँ बगलामुखी मंदिर नलखेड़ा"
              className="w-full max-h-[75vh] object-contain rounded-xl bg-black"
            />
          </div>
        </div>
      )}

      <section className="bg-gradient-to-br from-[#2d0509] via-[#580c14] to-[#240306] text-white border-b-4 border-amber-500/80 py-8 sm:py-10 px-3 sm:px-4">
        <div className="max-w-7xl mx-auto text-center space-y-2">
          <p className="text-[11px] sm:text-xs font-bold text-amber-300 tracking-wide">
            {t(
              "|| शासकीय माँ बगलामुखी सिद्धपीठ, नलखेड़ा (आगर-मालवा, म.प्र.) ||",
              "|| SHASKIYA MAA BAGLAMUKHI SIDDHAPEETH, NALKHEDA (AGAR-MALWA, M.P.) ||"
            )}
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold">
            {t(
              "माँ बगलामुखी मंदिर — नलखेड़ा धाम",
              "Maa Baglamukhi Mandir — Nalkheda Dham"
            )}
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-3 sm:px-4 py-8 sm:py-10 space-y-8">
        <div className="bg-white border border-amber-300 rounded-3xl p-4 sm:p-8 shadow-sm hover:shadow-xl transition duration-300 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div className="lg:col-span-5 group overflow-hidden rounded-2xl border-2 border-amber-300">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="block w-full cursor-pointer"
            >
              <img
                src="/images/temple.webp"
                alt="श्री माँ बगलामुखी मंदिर नलखेड़ा"
                className="w-full h-56 sm:h-80 object-cover group-hover:scale-105 transition duration-500"
              />
            </button>
          </div>

          <div className="lg:col-span-7 space-y-4 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-amber-800">
                | पौराणिक इतिहास एवं परिचय
              </span>
              <span className="text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-300 px-3 py-1 rounded-full">
                शासकीय सिद्धपीठ, नलखेड़ा (आगर-मालवा)
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1f1410]">
              मंदिर के बारे में जानें
            </h2>

            <div className="border-l-4 border-[#6b0f1a] pl-4 space-y-3 text-xs sm:text-base text-stone-700 leading-relaxed">
              <p>
                माँ बगलामुखी माता का यह अलौकिक व दिव्य मंदिर मध्य प्रदेश के आगर-मालवा जिले के नलखेड़ा में पावन लखुन्दर नदी के तट पर स्थित है। यह पावन तीर्थ धार्मिक, आध्यात्मिक और तांत्रिक तीनों ही तरह की साधनाओं एवं सिद्धियों के लिए विश्वविख्यात है।
              </p>
              <p>
                यहाँ संपन्न होने वाला बगलामुखी महाहवन (अग्नि अनुष्ठान) संपूर्ण विश्व में अद्वितीय माना जाता है। भारत तथा विदेशों से श्रद्धालु शत्रु बाधा निवारण, न्यायालयीन विजय और विशेष मनोकामना पूर्ति हेतु दर्शन व हवन के लिए आते हैं।
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="bg-[#fbf7f0] hover:bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs sm:text-sm font-bold text-[#1f1410] transition">
                ✓ महाभारत कालीन सिद्ध पीठ
              </div>
              <div className="bg-[#fbf7f0] hover:bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs sm:text-sm font-bold text-[#1f1410] transition">
                ✓ अखंड जाग्रत हवन कुंड
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-amber-300 rounded-3xl p-4 sm:p-8 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-amber-800">
                | दैनिक दर्शन व आरती सारिणी
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1f1410]">
                मंदिर बंद होने एवं खुलने का समय
              </h2>
            </div>
            <span className="text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-full">
              कपाट दर्शन खुले हैं
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#fbf7f0] hover:bg-amber-50/70 border border-amber-200 hover:border-amber-400 rounded-2xl p-4 sm:p-5 space-y-1 transition duration-200">
              <p className="text-xs font-bold text-amber-800">☀ मंगला आरती</p>
              <p className="text-xl sm:text-2xl font-extrabold text-[#6b0f1a]">
                प्रातः 06:00 बजे
              </p>
              <p className="text-xs text-stone-600">
                प्रातःकालीन प्रथम दिव्य श्रृंगार एवं मंगला पूजन आरती
              </p>
            </div>

            <div className="bg-[#fbf7f0] hover:bg-amber-50/70 border border-amber-200 hover:border-amber-400 rounded-2xl p-4 sm:p-5 space-y-1 transition duration-200">
              <p className="text-xs font-bold text-amber-800">☾ संध्या महाआरती</p>
              <p className="text-xl sm:text-2xl font-extrabold text-[#6b0f1a]">
                सायं 07:30 बजे
              </p>
              <p className="text-xs text-stone-600">
                सांयकालीन शंखनाद, दीप ज्योति एवं दिव्य महाआरती
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="bg-[#fbf7f0] border border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-[#1f1410]">
                  दैनिक सामान्य दर्शन
                </h3>
                <p className="text-xs sm:text-sm font-bold text-[#6b0f1a]">
                  प्रातः 06:00 बजे से रात्रि 09:30 बजे तक
                </p>
                <p className="text-xs text-stone-600">
                  समस्त श्रद्धालुओं एवं आगंतुकों हेतु मंदिर के मुख्य कपाट खुले रहते हैं।
                </p>
              </div>
              <span className="self-start sm:self-center text-[11px] font-bold bg-amber-100 text-amber-900 px-3 py-1 rounded-full">
                प्रतिदिन खुला
              </span>
            </div>

            <div className="bg-[#fbf7f0] border border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-[#1f1410]">
                  हवन एवं अनुष्ठान समय
                </h3>
                <p className="text-xs sm:text-sm font-bold text-[#6b0f1a]">
                  आरती समय को छोड़कर संपूर्ण दिवस
                </p>
                <p className="text-xs text-stone-600">
                  विशेष मनोकामना एवं हवन दिनभर विधिवत संपन्न होते हैं।
                </p>
              </div>
              <span className="self-start sm:self-center text-[11px] font-bold bg-amber-100 text-amber-900 px-3 py-1 rounded-full">
                नियमित
              </span>
            </div>

            <div className="bg-[#fbf7f0] border border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-[#1f1410]">
                  नवरात्रि एवं विशेष पर्व
                </h3>
                <p className="text-xs sm:text-sm font-bold text-[#6b0f1a]">
                  प्रातः 06:00 बजे से रात्रि 11:00 बजे तक
                </p>
                <p className="text-xs text-stone-600">
                  चैत्र व शारदीय नवरात्रि, गुप्त नवरात्रि तथा विशेष चतुर्दशी पर विस्तारित समय।
                </p>
              </div>
              <span className="self-start sm:self-center text-[11px] font-bold bg-amber-100 text-amber-900 px-3 py-1 rounded-full">
                विशेष पर्व
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-white border border-amber-300 rounded-3xl p-4 sm:p-7 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300 px-3 py-1 rounded-full">
                श्री माँ बगलामुखी नलखेड़ा तीर्थ • विस्तृत प्रामाणिक आलेख
              </span>
              <span className="text-xs font-bold text-amber-800">
                ५ पावन अध्याय • संपूर्ण विवरण
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveChapter(idx)}
                  className={`min-h-[38px] px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer transition duration-200 ${
                    activeChapter === idx
                      ? "bg-[#6b0f1a] text-white border-[#6b0f1a] shadow-sm"
                      : "bg-[#fbf7f0] hover:bg-amber-100 text-stone-700 border-amber-300"
                  }`}
                >
                  {ch.tab}
                </button>
              ))}
            </div>

            <div className="space-y-3 pt-1">
              <span className="inline-block text-xs font-bold text-[#6b0f1a] bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded">
                {chapter.badge}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1f1410]">
                {chapter.title}
              </h2>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                {chapter.body1}
              </p>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                {chapter.body2}
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white border-2 border-amber-300 rounded-3xl p-5 shadow-sm hover:shadow-lg transition duration-300 space-y-4">
            <div className="flex items-center justify-between border-b border-amber-200 pb-3">
              <div>
                <p className="text-[11px] font-bold text-amber-800">प्रामाणिक तथ्य</p>
                <h3 className="text-lg font-extrabold text-[#1f1410]">एक नज़र में</h3>
              </div>
              <span className="text-xs font-bold bg-amber-100 text-amber-900 px-2.5 py-1 rounded-full">
                नलखेड़ा धाम
              </span>
            </div>

            <div className="divide-y divide-amber-100 text-xs sm:text-sm">
              <div className="py-2.5 flex justify-between gap-3">
                <span className="text-stone-500">स्थान</span>
                <span className="font-bold text-right text-[#1f1410]">
                  माँ बगलामुखी सिद्धपीठ, नलखेड़ा, जिला - आगर मालवा (म.प्र.) - 465445
                </span>
              </div>
              <div className="py-2.5 flex justify-between gap-3">
                <span className="text-stone-500">नदी तट</span>
                <span className="font-bold text-right text-[#1f1410]">
                  लखुन्दर नदी
                </span>
              </div>
              <div className="py-2.5 flex justify-between gap-3">
                <span className="text-stone-500">उज्जैन से दूरी</span>
                <span className="font-bold text-right text-[#1f1410]">
                  लगभग 105 किमी
                </span>
              </div>
              <div className="py-2.5 flex justify-between gap-3">
                <span className="text-stone-500">देवी स्वरूप</span>
                <span className="font-bold text-right text-[#1f1410]">
                  त्रिशक्ति (स्वयंभू प्रतिमा, मान्यता के अनुसार)
                </span>
              </div>
              <div className="py-2.5 flex justify-between gap-3">
                <span className="text-stone-500">अन्य विग्रह</span>
                <span className="font-bold text-right text-[#1f1410]">
                  भैरव, हनुमान, श्रीकृष्ण
                </span>
              </div>
              <div className="py-2.5 flex justify-between gap-3">
                <span className="text-stone-500">प्रमुख पर्व</span>
                <span className="font-bold text-right text-[#1f1410]">
                  बगलामुखी जयंती (वैशाख), नवरात्रि
                </span>
              </div>
              <div className="py-2.5 flex justify-between gap-3">
                <span className="text-stone-500">गुरुकुल</span>
                <span className="font-bold text-right text-[#1f1410]">
                  विप्र वाणी वैदिक गुरुकुल, उज्जैन
                </span>
              </div>
            </div>

            <div className="bg-[#fbf7f0] border border-amber-200 rounded-2xl p-3.5 space-y-2.5">
              <p className="text-xs font-bold text-[#1f1410]">
                दर्शन व अनुष्ठान परामर्श • पंडित पवन शर्मा (अनुभव: 2 वर्ष)
              </p>
              <p className="text-[11px] text-stone-600 break-all">
                ईमेल: {EMAIL_DISPLAY} • Instagram:{" "}
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#6b0f1a] font-bold underline"
                >
                  @pavan_sharma0002
                </a>
              </p>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${WHATSAPP_NUMBER}`}
                  className="min-h-[38px] inline-flex items-center justify-center bg-[#6b0f1a] hover:bg-[#520912] text-white font-bold py-2 rounded-xl text-xs transition"
                >
                  सीधा कॉल ({PHONE_DISPLAY})
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] inline-flex items-center justify-center bg-[#16a34a] hover:bg-[#15803d] text-white font-bold py-2 rounded-xl text-xs transition"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-amber-300 rounded-3xl p-3 sm:p-4 shadow-sm space-y-2">
          <h3 className="text-base sm:text-lg font-extrabold text-[#1f1410] px-1">
            माँ बगलामुखी मंदिर, नलखेड़ा (आगर-मालवा, म.प्र.) मानचित्र
          </h3>
          <div className="overflow-hidden rounded-2xl border border-amber-200 aspect-video w-full">
            <iframe
              title="Maa Baglamukhi Mandir Nalkheda Map"
              src="https://maps.google.com/maps?q=Maa%20Baglamukhi%20Mandir%20Nalkheda%20Madhya%20Pradesh&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <BookingForm />
    </div>
  );
}