"use client";

import { useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import BookingForm from "@/components/BookingForm";

interface GalleryMediaItem {
  src: string;
  fallbackSrc: string;
  titleHi: string;
  titleEn: string;
  descHi: string;
  descEn: string;
}

const GALLERY_SLIDES: GalleryMediaItem[] = [
  {
    src: "/images/baglamukhi-maa-1.jpeg",
    fallbackSrc: "/images/temple.webp",
    titleHi: "श्री माँ बगलामुखी पीताम्बरा देवी — दिव्य दर्शन",
    titleEn: "Shri Maa Baglamukhi Pitambara Devi — Divine Darshan",
    descHi: "जय माँ बगलामुखी • सर्व बाधा निवारण एवं विजय कृपा।",
    descEn: "Jai Maa Baglamukhi • Divine grace and protection.",
  },
  {
    src: "/images/baglamukhi-maa-2.jpeg",
    fallbackSrc: "/images/temple.webp",
    titleHi: "माँ बगलामुखी महाविद्या — पावन स्वरूप",
    titleEn: "Maa Baglamukhi Mahavidya — Sacred Form",
    descHi: "विप्र वाणी वैदिक गुरुकुल उज्जैन एवं नलखेड़ा सिद्धपीठ परंपरा।",
    descEn: "Vipra Vani Vedic Gurukul Ujjain & Nalkheda Siddhapeeth tradition.",
  },
  {
    src: "/images/deepak-puja.jpeg",
    fallbackSrc: "/images/temple.webp",
    titleHi: "यह बगलामुखी ब्रह्मास्त्र प्रयोग है — दीपक एवं चौकी साधना",
    titleEn: "Baglamukhi Brahmastra Prayog — Deepak & Peeth Sadhana",
    descHi:
      "प्रज्वलित दीपकों व संकल्पित चौकी के साथ बगलामुखी ब्रह्मास्त्र प्रयोग पूजन।",
    descEn:
      "Baglamukhi Brahmastra Prayog with sacred lamps and consecrated peeth.",
  },
  {
    src: "/images/pavan-3.jpeg",
    fallbackSrc: "/images/temple.webp",
    titleHi: "पंडित पवन शर्मा — पीतांबरी वस्त्र साधना",
    titleEn: "Pandit Pavan Sharma — Pitambari Attire Sadhana",
    descHi: "विप्र वाणी वैदिक गुरुकुल उज्जैन • सर्व बगलामुखी पूजा।",
    descEn: "Vipra Vani Vedic Gurukul Ujjain • Sarva Baglamukhi Puja.",
  },
  {
    src: "/images/pavan-1.jpeg",
    fallbackSrc: "/images/temple.webp",
    titleHi: "पंडित पवन शर्मा — मंदिर प्रांगण",
    titleEn: "Pandit Pavan Sharma — Temple Courtyard",
    descHi: "विक्रांत सरकार उज्जैन तंत्र पूजा परंपरा।",
    descEn: "Vikrant Sarkar Ujjain Tantra Puja tradition.",
  },
  {
    src: "/images/pavan-2.jpeg",
    fallbackSrc: "/images/temple.webp",
    titleHi: "पूजन आसन एवं आशीर्वाद",
    titleEn: "Puja Asana & Blessing",
    descHi: "शास्त्रीय विधि से हवन, प्रयोग व अनुष्ठान।",
    descEn: "Classical havan, prayog, and anushthan.",
  },
  {
    src: "/images/group-puja.jpeg",
    fallbackSrc: "/images/temple.webp",
    titleHi: "सामूहिक अनुष्ठान झलक",
    titleEn: "Group Anushthan Glimpse",
    descHi: "उज्जैन गुरुकुल व तंत्र साधना सहभागिता।",
    descEn: "Ujjain Gurukul and tantra sadhana participation.",
  },
  {
    src: "/images/temple.webp",
    fallbackSrc: "/images/logo.webp",
    titleHi: "श्री बगलामुखी मंदिर एवं साधना स्थल",
    titleEn: "Shri Baglamukhi Mandir & Sadhana Shrine",
    descHi: "नलखेड़ा सिद्धपीठ एवं वैदिक हवन केंद्र।",
    descEn: "Nalkheda Siddhapeeth & Vedic havan center.",
  },
];

export default function GalleryPage() {
  const { t } = useLang();
  const [slideIdx, setSlideIdx] = useState(0);
  const [brokenMap, setBrokenMap] = useState<Record<string, boolean>>({});
  const [videoSrc, setVideoSrc] = useState("/videos/havan-video.mp4");
  const [videoHidden, setVideoHidden] = useState(false);

  const markBroken = (src: string) => {
    setBrokenMap((prev) => ({ ...prev, [src]: true }));
  };

  const getImgSrc = (item: GalleryMediaItem) => {
    if (brokenMap[item.src]) {
      return item.fallbackSrc;
    }
    return item.src;
  };

  const prevSlide = () => {
    setSlideIdx((prev) =>
      prev === 0 ? GALLERY_SLIDES.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setSlideIdx((prev) =>
      prev === GALLERY_SLIDES.length - 1 ? 0 : prev + 1
    );
  };

  const handleVideoError = () => {
    if (videoSrc === "/videos/havan-video.mp4") {
      setVideoSrc("/images/havan-video.mp4");
    } else {
      setVideoHidden(true);
    }
  };

  const activeSlide = GALLERY_SLIDES[slideIdx];

  return (
    <div className="overflow-x-hidden pb-14 md:pb-0">
      <section className="bg-gradient-to-br from-[#2d0509] via-[#580c14] to-[#240306] text-white border-b-4 border-amber-500/80 py-8 sm:py-10 px-3 sm:px-4">
        <div className="max-w-7xl mx-auto text-center space-y-2">
          <p className="text-[11px] sm:text-xs font-bold text-amber-300">
            {t(
              "|| विप्र वाणी वैदिक गुरुकुल उज्जैन • पंडित पवन शर्मा ||",
              "|| VIPRA VANI VEDIC GURUKUL UJJAIN • PANDIT PAVAN SHARMA ||"
            )}
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold">
            {t(
              "दीपक साधना स्लाइडर एवं गैलरी",
              "Deepak Sadhana Slider & Gallery"
            )}
          </h1>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-3 sm:px-4 py-8 sm:py-10 space-y-8">
        <div className="bg-white border-2 border-amber-300 rounded-2xl p-3.5 sm:p-6 shadow-md space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold bg-amber-100 text-amber-900 px-3 py-1 rounded-full">
              {t("गैलरी स्लाइडर", "Gallery Slider")} ({slideIdx + 1} /{" "}
              {GALLERY_SLIDES.length})
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={prevSlide}
                className="px-3 py-1.5 rounded-lg bg-[#6b0f1a] hover:bg-[#520912] text-white font-bold text-xs sm:text-sm cursor-pointer transition"
              >
                {t("← पिछला", "← Prev")}
              </button>
              <button
                type="button"
                onClick={nextSlide}
                className="px-3 py-1.5 rounded-lg bg-[#6b0f1a] hover:bg-[#520912] text-white font-bold text-xs sm:text-sm cursor-pointer transition"
              >
                {t("अगला →", "Next →")}
              </button>
            </div>
          </div>

          <img
            src={getImgSrc(activeSlide)}
            alt={t(activeSlide.titleHi, activeSlide.titleEn)}
            onError={() => markBroken(activeSlide.src)}
            className="w-full h-64 sm:h-[440px] object-cover object-top rounded-xl border border-amber-200"
          />

          <div className="space-y-1">
            <h2 className="text-base sm:text-2xl font-extrabold text-[#1f1410]">
              {t(activeSlide.titleHi, activeSlide.titleEn)}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600">
              {t(activeSlide.descHi, activeSlide.descEn)}
            </p>
          </div>

          <div className="flex justify-center gap-2 pt-1">
            {GALLERY_SLIDES.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setSlideIdx(idx)}
                className={`h-2.5 rounded-full transition cursor-pointer ${
                  idx === slideIdx ? "w-7 bg-[#6b0f1a]" : "w-2.5 bg-amber-300"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {GALLERY_SLIDES.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setSlideIdx(idx)}
              className="group text-left bg-white border border-amber-300 rounded-2xl overflow-hidden shadow-sm hover:border-[#6b0f1a] hover:shadow-xl hover:-translate-y-1 transition duration-300 cursor-pointer"
            >
              <div className="overflow-hidden">
                <img
                  src={getImgSrc(item)}
                  alt={t(item.titleHi, item.titleEn)}
                  onError={() => markBroken(item.src)}
                  className="w-full h-56 object-cover object-top group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-4 space-y-1">
                <h3 className="text-sm sm:text-base font-extrabold text-[#1f1410]">
                  {t(item.titleHi, item.titleEn)}
                </h3>
                <p className="text-xs text-stone-600">
                  {t(item.descHi, item.descEn)}
                </p>
              </div>
            </button>
          ))}
        </div>

        {!videoHidden && (
          <div className="bg-white border border-amber-300 rounded-2xl p-4 sm:p-6 shadow-sm space-y-3">
            <h2 className="text-base sm:text-lg font-extrabold text-[#1f1410]">
              {t("अनुष्ठान वीडियो झलक", "Anushthan Video")}
            </h2>
            <video
              src={videoSrc}
              controls
              playsInline
              preload="metadata"
              onError={handleVideoError}
              className="w-full max-h-[450px] rounded-xl bg-black"
            />
          </div>
        )}
      </section>

      <BookingForm />
    </div>
  );
}