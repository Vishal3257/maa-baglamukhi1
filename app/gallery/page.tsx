"use client";

import { useEffect, useRef, useState } from "react";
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
    descHi: "जय माँ बगलामुखी • माँ बगलामुखी नलखेड़ा।",
    descEn: "Jai Maa Baglamukhi • Maa Baglamukhi Nalkheda.",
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
    descHi: "विप्र वाणी वैदिक गुरुकुल उज्जैन • अनुभव: 2 वर्ष।",
    descEn: "Vipra Vani Vedic Gurukul Ujjain • 2 Years Exp.",
  },
  {
    src: "/images/pavan-1.jpeg",
    fallbackSrc: "/images/temple.webp",
    titleHi: "पंडित पवन शर्मा — मंदिर प्रांगण",
    titleEn: "Pandit Pavan Sharma — Temple Courtyard",
    descHi: "माँ बगलामुखी नलखेड़ा व उज्जैन साधना परंपरा।",
    descEn: "Maa Baglamukhi Nalkheda & Ujjain sadhana tradition.",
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
    descHi: "उज्जैन गुरुकुल व साधना सहभागिता।",
    descEn: "Ujjain Gurukul and sadhana participation.",
  },
  {
    src: "/images/temple.webp",
    fallbackSrc: "/images/logo.webp",
    titleHi: "श्री माँ बगलामुखी मंदिर — नलखेड़ा धाम",
    titleEn: "Shri Maa Baglamukhi Mandir — Nalkheda Dham",
    descHi: "माँ बगलामुखी सिद्धपीठ, नलखेड़ा (आगर-मालवा, म.प्र.)।",
    descEn: "Maa Baglamukhi Siddhapeeth, Nalkheda (Agar-Malwa, M.P.).",
  },
];

export default function GalleryPage() {
  const { t } = useLang();
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [brokenMap, setBrokenMap] = useState<Record<string, boolean>>({});
  const [lightbox, setLightbox] = useState<{
    src: string;
    title: string;
  } | null>(null);
  const [videoSrc, setVideoSrc] = useState("/videos/havan-video.mp4");
  const [videoHidden, setVideoHidden] = useState(false);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    if (paused || lightbox) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % GALLERY_SLIDES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [paused, lightbox]);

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

  const handleTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchX.current;
    const diff = touchX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    touchX.current = null;
  };

  const handleVideoError = () => {
    if (videoSrc === "/videos/havan-video.mp4") {
      setVideoSrc("/images/havan-video.mp4");
    } else {
      setVideoHidden(true);
    }
  };

  const activeSlide = GALLERY_SLIDES[slideIdx];
  const activeImg = getImgSrc(activeSlide);

  return (
    <div className="overflow-x-hidden pb-16 md:pb-0">
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#1b0c09] border border-amber-400/60 rounded-2xl max-w-3xl w-full p-3 sm:p-4 space-y-3 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-2 text-white">
              <p className="text-xs sm:text-sm font-extrabold text-amber-200 truncate">
                {lightbox.title}
              </p>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="min-h-[36px] px-3 py-1 rounded-lg bg-[#6b0f1a] hover:bg-[#8f1624] text-white text-xs font-bold cursor-pointer"
              >
                ✕ बंद करें
              </button>
            </div>
            <img
              src={lightbox.src}
              alt={lightbox.title}
              className="w-full max-h-[75vh] object-contain rounded-xl bg-black"
            />
          </div>
        </div>
      )}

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
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="bg-white border-2 border-amber-300 rounded-2xl p-3.5 sm:p-6 shadow-md space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold bg-amber-100 text-amber-900 px-3 py-1 rounded-full">
                {t("गैलरी स्लाइडर", "Gallery Slider")} ({slideIdx + 1} /{" "}
                {GALLERY_SLIDES.length})
              </span>
              <button
                type="button"
                onClick={() => setPaused((prev) => !prev)}
                className="min-h-[34px] text-[11px] font-bold bg-[#fbf7f0] border border-amber-300 text-stone-700 px-2.5 py-1 rounded-full cursor-pointer"
              >
                {paused ? "▶ चलाएँ" : "⏸ रोकें"}
              </button>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={prevSlide}
                className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#6b0f1a] hover:bg-[#520912] text-white font-bold text-xs sm:text-sm cursor-pointer transition"
              >
                {t("← पिछला", "← Prev")}
              </button>
              <button
                type="button"
                onClick={nextSlide}
                className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#6b0f1a] hover:bg-[#520912] text-white font-bold text-xs sm:text-sm cursor-pointer transition"
              >
                {t("अगला →", "Next →")}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setLightbox({
                src: activeImg,
                title: t(activeSlide.titleHi, activeSlide.titleEn),
              })
            }
            className="block w-full cursor-pointer"
          >
            <img
              src={activeImg}
              alt={t(activeSlide.titleHi, activeSlide.titleEn)}
              onError={() => markBroken(activeSlide.src)}
              className="w-full h-56 sm:h-[440px] object-cover object-top rounded-xl border border-amber-200"
            />
          </button>

          <div className="space-y-1">
            <h2 className="text-base sm:text-2xl font-extrabold text-[#1f1410]">
              {t(activeSlide.titleHi, activeSlide.titleEn)}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600">
              {t(activeSlide.descHi, activeSlide.descEn)} • मोबाइल पर स्वाइप या फ़ोटो टैप करके बड़ा देखें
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
              onClick={() => {
                setSlideIdx(idx);
                setLightbox({
                  src: getImgSrc(item),
                  title: t(item.titleHi, item.titleEn),
                });
              }}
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