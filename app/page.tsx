"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";
import BookingForm from "@/components/BookingForm";

const WHATSAPP_NUMBER = "919302359022";
const PHONE_DISPLAY = "+91 93023 59022";
const EMAIL_DISPLAY = "sharmapavan8451@gmail.com";
const INSTAGRAM_URL =
  "https://www.instagram.com/pavan_sharma0002?cnvx=Y2p6NTVpa2cxaGN0";
const LIVE_URL = "https://maa-baglamukhi1.vercel.app/";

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

function LocationIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 21s7-6.2 7-11.5a7 7 0 10-14 0C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

function SparkleIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
    </svg>
  );
}

const HIGHLIGHT_ROTATION = [
  "बगलामुखी ब्रह्मास्त्र प्रयोग • दीपक व चौकी साधना",
  "21 / 31 / 108 जड़ी-बूटी द्वारा तांत्रिक हवन",
  "शताक्षरी गायत्री प्रयोग एवं अपराजिता प्रयोग",
  "राजनीति विजय, लक्ष्मी प्राप्ति व पत्नी मनोरमा हवन",
];

const SANKALP_CHIPS = [
  {
    label: "शत्रु बाधा निवारण",
    note: "संकल्प उद्देश्य: शत्रु बाधा निवारण व आत्मबल हेतु परामर्श/अनुष्ठान।",
  },
  {
    label: "कोर्ट-केस व विवाद",
    note: "संकल्प उद्देश्य: कानूनी अड़चन व विवाद समाधान हेतु अनुष्ठान।",
  },
  {
    label: "व्यापार व राजनीति",
    note: "संकल्प उद्देश्य: व्यापार समृद्धि / राजनीति विजय हेतु विशेष हवन।",
  },
  {
    label: "परिवार व सुरक्षा चक्र",
    note: "संकल्प उद्देश्य: परिवार व घर की सुरक्षा व शांति हेतु संकल्प।",
  },
];

const HAVAN_CARDS = [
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

const PUJA_LIST = [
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

const GALLERY_SLIDES = [
  {
    src: "/images/baglamukhi-maa-1.jpeg",
    fallback: "/images/temple.webp",
    title: "श्री माँ बगलामुखी पीताम्बरा देवी — दिव्य दर्शन",
    caption: "जय माँ बगलामुखी • माँ बगलामुखी नलखेड़ा",
  },
  {
    src: "/images/baglamukhi-maa-2.jpeg",
    fallback: "/images/temple.webp",
    title: "माँ बगलामुखी महाविद्या — पावन स्वरूप",
    caption: "विप्र वाणी वैदिक गुरुकुल उज्जैन • माँ बगलामुखी नलखेड़ा",
  },
  {
    src: "/images/deepak-puja.jpeg",
    fallback: "/images/temple.webp",
    title: "यह बगलामुखी ब्रह्मास्त्र प्रयोग है — दीपक एवं चौकी साधना",
    caption: "प्रज्वलित दीपकों व संकल्पित चौकी के साथ बगलामुखी ब्रह्मास्त्र प्रयोग",
  },
  {
    src: "/images/pavan-3.jpeg",
    fallback: "/images/temple.webp",
    title: "पंडित पवन शर्मा — पीतांबरी वस्त्र",
    caption: "विप्र वाणी वैदिक गुरुकुल उज्जैन • अनुभव: 2 वर्ष",
  },
  {
    src: "/images/pavan-2.jpeg",
    fallback: "/images/temple.webp",
    title: "पूजन आसन व आशीर्वाद",
    caption: "माँ बगलामुखी नलखेड़ा व उज्जैन साधना परंपरा",
  },
];

const REVIEWS = [
  {
    name: "राहुल शर्मा",
    city: "उज्जैन",
    puja: "21 प्रकार की जड़ी बूटी द्वारा तांत्रिक हवन",
    comment:
      "पंडित पवन शर्मा जी ने 1 घंटे का तांत्रिक हवन स्पष्ट विधि से संपन्न कराया। मार्गदर्शन अत्यंत सरल रहा।",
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
    puja: "विशेष हवन (31 जड़ी-बूटी)",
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

const FAQS = [
  {
    q: "बुकिंग के लिए क्या जानकारी भेजनी होती है?",
    a: "अपना पूरा नाम, गोत्र, मोबाइल/WhatsApp नंबर, संभावित तिथि, और चयनित पूजा/प्रयोग/हवन का विवरण भरकर सीधे WhatsApp पर भेज सकते हैं।",
  },
  {
    q: "हवन के समय व दक्षिणा का विवरण क्या है?",
    a: "सामान्य हवन (शुल्क हवन ₹500 • 21 जड़ी बूटी तांत्रिक हवन • दक्षिणा 3100 • समय 1 घंटा), विशेष हवन (शुल्क 750 • 31 जड़ी बूटी • समय 2 घंटा • दक्षिणा 5100), और महाविशेष हवन (शुल्क 1150 • 108 जड़ी बूटी • समय 3 घंटा • दक्षिणा 11000)।",
  },
  {
    q: "सीधा परामर्श कैसे ले सकते हैं?",
    a: "आप सीधे मोबाइल/WhatsApp (+91 93023 59022), ईमेल (sharmapavan8451@gmail.com), या Instagram (@pavan_sharma0002) के माध्यम से संपर्क कर सकते हैं।",
  },
];

export default function HomePage() {
  const { t } = useLang();
  const [selectedService, setSelectedService] = useState(
    HAVAN_CARDS[0].bookingLabel
  );
  const [quickNote, setQuickNote] = useState("");
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroBroken, setHeroBroken] = useState(false);
  const [templeBroken, setTempleBroken] = useState(false);
  const [activeFilter, setActiveFilter] = useState<
    "all" | "prayog" | "havan" | "puja"
  >("all");
  const [slideIdx, setSlideIdx] = useState(0);
  const [isSliderPaused, setIsSliderPaused] = useState(false);
  const [slideBroken, setSlideBroken] = useState<Record<string, boolean>>({});
  const [reviewIdx, setReviewIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [lightboxImg, setLightboxImg] = useState<{
    src: string;
    title: string;
  } | null>(null);
  const [videoSrc, setVideoSrc] = useState("/videos/havan-video.mp4");
  const [videoHidden, setVideoHidden] = useState(false);

  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const heroTimer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HIGHLIGHT_ROTATION.length);
    }, 3000);
    return () => clearInterval(heroTimer);
  }, []);

  useEffect(() => {
    if (isSliderPaused || lightboxImg) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % GALLERY_SLIDES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isSliderPaused, lightboxImg]);

  useEffect(() => {
    const revTimer = setInterval(() => {
      setReviewIdx((prev) => (prev + 1) % REVIEWS.length);
    }, 4500);
    return () => clearInterval(revTimer);
  }, []);

  const filteredPujas =
    activeFilter === "all"
      ? PUJA_LIST
      : PUJA_LIST.filter((item) => item.category === activeFilter);

  const currentSlide = GALLERY_SLIDES[slideIdx];
  const currentSlideImg = slideBroken[currentSlide.src]
    ? currentSlide.fallback
    : currentSlide.src;
  const templeImgSrc = templeBroken ? "/images/logo.webp" : "/images/temple.webp";
  const progressPercent = ((slideIdx + 1) / GALLERY_SLIDES.length) * 100;

  const goPrevSlide = () => {
    setSlideIdx((prev) => (prev === 0 ? GALLERY_SLIDES.length - 1 : prev - 1));
  };

  const goNextSlide = () => {
    setSlideIdx((prev) => (prev === GALLERY_SLIDES.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goNextSlide();
      else goPrevSlide();
    }
    touchStartX.current = null;
  };

  const selectAndScroll = (label: string) => {
    setSelectedService(label);
    document
      .getElementById("booking-form")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const applyChipAndScroll = (noteText: string) => {
    setQuickNote(noteText);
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

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(LIVE_URL);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(false);
    }
  };

  const handleVideoError = () => {
    if (videoSrc === "/videos/havan-video.mp4") {
      setVideoSrc("/images/havan-video.mp4");
    } else {
      setVideoHidden(true);
    }
  };

  return (
    <div className="space-y-4 overflow-x-hidden pb-16 md:pb-0">
      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#1b0c09] border border-amber-400/60 rounded-2xl max-w-3xl w-full p-3 sm:p-4 space-y-3 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-2 text-white">
              <p className="text-xs sm:text-sm font-extrabold text-amber-200 truncate">
                {lightboxImg.title}
              </p>
              <button
                type="button"
                onClick={() => setLightboxImg(null)}
                className="min-h-[36px] px-3 py-1 rounded-lg bg-[#6b0f1a] hover:bg-[#8f1624] text-white text-xs font-bold cursor-pointer shrink-0"
              >
                ✕ बंद करें
              </button>
            </div>
            <img
              src={lightboxImg.src}
              alt={lightboxImg.title}
              className="w-full max-h-[75vh] object-contain rounded-xl bg-black"
            />
          </div>
        </div>
      )}

      {/* 1. HERO */}
      <section className="relative bg-gradient-to-br from-[#240307] via-[#5c0b14] to-[#1a0204] text-white border-b-4 border-amber-500/80">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-9 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4 min-w-0">
            <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold text-amber-300 bg-black/40 border border-amber-400/50 px-3.5 py-1.5 rounded-full shadow-sm">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span>
                {t(
                  "माँ बगलामुखी नलखेड़ा • विप्र वाणी वैदिक गुरुकुल उज्जैन • अनुभव: 2 वर्ष",
                  "MAA BAGLAMUKHI NALKHEDA • VIPRA VANI VEDIC GURUKUL UJJAIN • 2 YRS EXP"
                )}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight">
              {t(
                "पंडित पवन शर्मा — माँ बगलामुखी नलखेड़ा एवं पूजा सेवाएँ",
                "Pandit Pavan Sharma — Maa Baglamukhi Nalkheda & Puja Services"
              )}
            </h1>

            <div className="bg-white/10 border border-amber-300/35 rounded-2xl px-4 py-2.5 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-200 truncate">
                <SparkleIcon className="w-4 h-4 text-amber-300 shrink-0" />
                <span className="truncate">{HIGHLIGHT_ROTATION[heroIdx]}</span>
              </span>
              <span className="text-[10px] font-bold text-amber-300 shrink-0">
                {heroIdx + 1}/{HIGHLIGHT_ROTATION.length}
              </span>
            </div>

            <p className="text-xs sm:text-base text-amber-50/90 leading-relaxed max-w-2xl">
              {t(
                "बगलामुखी पूजा, बगलामुखी ब्रह्मास्त्र प्रयोग, बगलामुखी शताक्षरी गायत्री प्रयोग, अपराजिता प्रयोग, बगला अष्टक हवन, बीज मंत्र जाप, महाविशेष हवन, राजनीति विजय प्राप्ति हवन, लक्ष्मी प्राप्ति हवन, पत्नी मनोरमा हवन एवं जड़ी-बूटी तांत्रिक हवन सेवाएँ।",
                "Baglamukhi Puja, Brahmastra Prayog, Shatakshari Gayatri Prayog, Aparajita Prayog, Bagla Ashtak Havan, Beej Mantra Jaap, Mahavishesh Havan, Rajniti Vijay Havan, Lakshmi Prapti Havan, Patni Manorama Havan, and herbal tantric havans."
              )}
            </p>

            <div className="space-y-1.5 pt-0.5">
              <p className="text-[11px] font-bold text-amber-200/90">
                {t(
                  "उद्देश्य अनुसार त्वरित संकल्प चुनें:",
                  "Quick select by sankalp purpose:"
                )}
              </p>
              <div className="flex flex-wrap gap-2">
                {SANKALP_CHIPS.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => applyChipAndScroll(chip.note)}
                    className="min-h-[36px] bg-white/10 hover:bg-amber-400 active:scale-95 hover:text-[#1f1410] border border-amber-300/35 text-amber-100 px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold transition cursor-pointer"
                  >
                    + {chip.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href="#havan-shulk"
                className="min-h-[42px] inline-flex items-center bg-gradient-to-r from-[#7c111d] to-[#a11727] hover:from-[#941524] hover:to-[#bd1b2e] border border-amber-300/60 text-white font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm shadow-lg hover:-translate-y-0.5 active:scale-[0.98] transition duration-200"
              >
                {t("हवन व दक्षिणा देखें >", "View Havans & Dakshina >")}
              </a>
              <a
                href="#booking-form"
                className="min-h-[42px] inline-flex items-center bg-white hover:bg-amber-50 text-[#1f1410] font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm shadow-lg hover:-translate-y-0.5 active:scale-[0.98] transition duration-200"
              >
                {t("सीधी WhatsApp बुकिंग", "Direct WhatsApp Booking")}
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] inline-flex items-center gap-1.5 bg-black/40 hover:bg-black/65 border border-amber-300/40 text-amber-200 font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm hover:-translate-y-0.5 active:scale-[0.98] transition duration-200"
              >
                <InstagramIcon className="w-4 h-4 text-amber-300" />
                <span>Instagram</span>
              </a>
              <button
                type="button"
                onClick={handleCopyLink}
                className="min-h-[42px] inline-flex items-center bg-black/40 hover:bg-black/65 border border-amber-300/40 text-amber-200 font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm hover:-translate-y-0.5 active:scale-[0.98] transition duration-200 cursor-pointer"
              >
                {copiedLink ? "✓ लिंक कॉपी हो गया" : "लिंक कॉपी करें"}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="group bg-gradient-to-b from-[#fffdf9] to-[#f7ecda] text-[#1f1410] border-2 border-amber-400 rounded-3xl p-4 max-w-sm w-full text-center shadow-2xl hover:shadow-[0_24px_60px_rgba(245,158,11,0.28)] hover:-translate-y-1 transition duration-300">
              <button
                type="button"
                onClick={() =>
                  setLightboxImg({
                    src: heroBroken ? "/images/temple.webp" : "/images/pavan-3.jpeg",
                    title: "पंडित पवन शर्मा — पीले वस्त्र",
                  })
                }
                className="block w-full overflow-hidden rounded-2xl border border-amber-300 relative cursor-pointer"
              >
                <img
                  src={heroBroken ? "/images/temple.webp" : "/images/pavan-3.jpeg"}
                  alt="पंडित पवन शर्मा — पीले वस्त्र"
                  onError={() => setHeroBroken(true)}
                  className="w-full h-56 sm:h-80 object-cover object-top group-hover:scale-105 transition duration-500"
                />
                <span className="absolute bottom-2.5 left-2.5 right-2.5 bg-black/65 backdrop-blur-sm text-amber-200 text-[11px] font-bold py-1 px-2.5 rounded-lg">
                  विप्र वाणी वैदिक गुरुकुल • उज्जैन (बड़ा देखें)
                </span>
              </button>
              <p className="mt-3 text-base sm:text-lg font-extrabold text-[#6b0f1a]">
                {t("पंडित पवन शर्मा", "Pandit Pavan Sharma")}
              </p>
              <p className="text-xs font-semibold text-stone-700">
                {t(
                  "अनुभव: 2 वर्ष • माँ बगलामुखी नलखेड़ा",
                  "2 Years Exp • Maa Baglamukhi Nalkheda"
                )}
              </p>
              <p className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-amber-800 mt-1">
                <PhoneIcon className="w-3.5 h-3.5 text-[#6b0f1a]" />
                <span>{PHONE_DISPLAY}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Visual Booking Strip */}
      <section className="max-w-7xl mx-auto px-3 sm:px-4 pt-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              step: "STEP 01",
              title: "पूजा / हवन चुनें",
              desc: "अपनी आवश्यकता अनुसार हवन, प्रयोग या पूजा कार्ड चुनें।",
            },
            {
              step: "STEP 02",
              title: "नाम व गोत्र भरें",
              desc: "संकल्प के लिए पूरा नाम, गोत्र व संभावित तिथि लिखें।",
            },
            {
              step: "STEP 03",
              title: "WhatsApp संकल्प भेजें",
              desc: "सीधे पंडित पवन शर्मा जी को बुकिंग विवरण भेजें।",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="bg-white border border-amber-200 hover:border-amber-400 rounded-2xl p-3.5 sm:p-4 shadow-sm hover:shadow-md transition"
            >
              <span className="text-[10px] font-extrabold text-[#6b0f1a] bg-amber-100 px-2.5 py-0.5 rounded-full">
                {item.step}
              </span>
              <p className="text-sm font-extrabold text-[#1f1410] mt-1.5">
                {item.title}
              </p>
              <p className="text-xs text-stone-600 mt-0.5">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Live Selected Sankalp Summary Bar */}
      <section className="max-w-7xl mx-auto px-3 sm:px-4 pt-2">
        <div className="bg-white border-2 border-amber-300 rounded-2xl p-3.5 sm:p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0 space-y-0.5">
            <p className="text-[11px] font-bold text-amber-800">
              • वर्तमान चयनित संकल्प •
            </p>
            <p className="text-xs sm:text-sm font-extrabold text-[#1f1410] truncate">
              {selectedService}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <a
              href="#booking-form"
              className="bg-[#6b0f1a] hover:bg-[#520912] text-white font-bold px-3.5 py-2 rounded-xl text-xs transition"
            >
              फ़ॉर्म भरें ↓
            </a>
            <button
              type="button"
              onClick={() => askWhatsApp(selectedService)}
              className="bg-[#16a34a] hover:bg-[#15803d] text-white font-bold px-3.5 py-2 rounded-xl text-xs cursor-pointer transition"
            >
              WhatsApp पर पूछें
            </button>
          </div>
        </div>
      </section>

      {/* 2. हवन शुल्क, दक्षिणा व समय */}
      <section
        id="havan-shulk"
        className="max-w-7xl mx-auto px-3 sm:px-4 py-8 sm:py-10 space-y-6"
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold text-amber-800">
              {t(
                "• हवन शुल्क, जड़ी-बूटी, समय व दक्षिणा •",
                "• HAVAN FEE, HERBS, TIME & DAKSHINA •"
              )}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1f1410]">
              {t("हवन विवरण एवं दक्षिणा", "Havan Details & Dakshina")}
            </h2>
          </div>
          <Link
            href="/puja"
            className="text-xs sm:text-sm font-bold text-[#6b0f1a] hover:text-amber-800 underline underline-offset-4 transition"
          >
            {t("पूजा पेज खोलें →", "Open Puja Page →")}
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {HAVAN_CARDS.map((card) => {
            const isSelected = selectedService === card.bookingLabel;
            return (
              <div
                key={card.bookingLabel}
                onClick={() => setSelectedService(card.bookingLabel)}
                className={`group bg-white rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition duration-300 space-y-4 cursor-pointer active:scale-[0.99] border ${
                  isSelected
                    ? "border-[#6b0f1a] ring-2 ring-amber-400/60 shadow-xl -translate-y-1"
                    : "border-amber-300/90 hover:border-[#6b0f1a] shadow-sm hover:shadow-xl hover:-translate-y-1.5"
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-block text-[11px] font-bold bg-amber-100 group-hover:bg-[#6b0f1a] group-hover:text-white text-amber-900 px-3 py-0.5 rounded-full transition duration-300">
                      {t(card.badgeHi, card.badgeEn)}
                    </span>
                    {isSelected && (
                      <span className="text-[11px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                        चयनित ✓
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#1f1410]">
                    {t(card.titleHi, card.titleEn)}
                  </h3>
                  <div className="bg-[#fbf7f0] border border-amber-200 rounded-xl p-3.5 space-y-1 text-xs sm:text-sm">
                    <p className="font-extrabold text-[#6b0f1a] text-sm sm:text-base">
                      {card.feeLine}
                    </p>
                    <p className="font-bold text-stone-800">
                      {card.dakshinaLine}
                    </p>
                    <p className="font-bold text-amber-900">{card.timeLine}</p>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {t(card.descHi, card.descEn)}
                  </p>
                </div>

                <div
                  className="space-y-2 pt-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => selectAndScroll(card.bookingLabel)}
                    className="w-full min-h-[42px] bg-[#6b0f1a] hover:bg-[#520912] text-white font-bold py-2.5 rounded-xl text-xs sm:text-sm shadow-sm hover:shadow-md cursor-pointer transition duration-200"
                  >
                    {t("बुकिंग चुनें", "Select for Booking")}
                  </button>
                  <button
                    type="button"
                    onClick={() => askWhatsApp(card.bookingLabel)}
                    className="w-full min-h-[40px] border border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-bold py-2 rounded-xl text-xs cursor-pointer transition duration-200"
                  >
                    {t("WhatsApp परामर्श", "Ask on WhatsApp")}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg sm:text-xl font-extrabold text-[#1f1410]">
              {t(
                "पूजा, प्रयोग एवं विशेष हवन सूची",
                "Puja, Prayog & Special Havan List"
              )}
            </h3>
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
                    setActiveFilter(
                      tab.key as "all" | "prayog" | "havan" | "puja"
                    )
                  }
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg cursor-pointer transition duration-200 ${
                    activeFilter === tab.key
                      ? "bg-[#6b0f1a] text-white shadow-sm"
                      : "text-stone-700 hover:text-[#6b0f1a]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {filteredPujas.map((item) => (
              <div
                key={item.title}
                className="group bg-white border border-amber-300/80 hover:border-[#6b0f1a] rounded-2xl p-4 shadow-sm hover:shadow-lg hover:-translate-y-1 active:scale-[0.99] transition duration-300 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-1.5">
                  <span className="inline-block text-[10px] font-bold bg-amber-100 group-hover:bg-amber-200 text-amber-900 px-2.5 py-0.5 rounded-full transition">
                    {item.tag}
                  </span>
                  <h4 className="text-base font-extrabold text-[#1f1410]">
                    {item.title}
                  </h4>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => selectAndScroll(item.title)}
                  className="w-full min-h-[38px] bg-[#6b0f1a] hover:bg-[#520912] text-white font-bold py-2 rounded-xl text-xs cursor-pointer transition duration-200"
                >
                  {t("बुक करें", "Book Now")}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. मंदिर परिचय व पंडित परिचय + अनुभव */}
      <section className="bg-white/85 border-y border-amber-200 py-10 px-3 sm:px-4 space-y-8">
        <div className="max-w-7xl mx-auto bg-white border border-amber-300 rounded-3xl p-4 sm:p-8 shadow-sm hover:shadow-xl transition duration-300 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 group overflow-hidden rounded-2xl border border-amber-300">
            <button
              type="button"
              onClick={() =>
                setLightboxImg({
                  src: templeImgSrc,
                  title: "श्री बगलामुखी मंदिर — नलखेड़ा धाम",
                })
              }
              className="block w-full cursor-pointer"
            >
              <img
                src={templeImgSrc}
                alt="श्री बगलामुखी मंदिर नलखेड़ा"
                onError={() => setTempleBroken(true)}
                className="w-full h-56 sm:h-72 object-cover group-hover:scale-105 transition duration-500"
              />
            </button>
          </div>
          <div className="lg:col-span-7 space-y-3 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800">
                <LocationIcon className="w-4 h-4 text-[#6b0f1a]" />
                <span>{t("मंदिर परिचय", "MANDIR OVERVIEW")}</span>
              </span>
              <Link
                href="/mandir"
                className="text-xs font-bold text-[#6b0f1a] hover:text-amber-800 underline"
              >
                {t("पूरा मंदिर पेज खोलें →", "Open Full Mandir Page →")}
              </Link>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1f1410]">
              {t(
                "शासकीय माँ बगलामुखी सिद्धपीठ — नलखेड़ा धाम (आगर-मालवा, म.प्र.)",
                "Shaskiya Maa Baglamukhi Siddhapeeth — Nalkheda Dham (Agar-Malwa, M.P.)"
              )}
            </h2>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
              {t(
                "माँ बगलामुखी माता का यह दिव्य सिद्धपीठ मध्य प्रदेश के आगर-मालवा जिले के नलखेड़ा में पावन लखुन्दर नदी के तट पर स्थित है। पंडित पवन शर्मा जी (विप्र वाणी वैदिक गुरुकुल उज्जैन • अनुभव: 2 वर्ष) के मार्गदर्शन में बगलामुखी पूजा, ब्रह्मास्त्र प्रयोग, शताक्षरी गायत्री प्रयोग, अपराजिता प्रयोग एवं जड़ी-बूटी तांत्रिक हवन संपन्न किए जाते हैं।",
                "This sacred Siddhapeeth of Maa Baglamukhi is situated on the banks of Lakhundar River in Nalkheda, Agar-Malwa (M.P.). Under Pandit Pavan Sharma (Vipra Vani Vedic Gurukul Ujjain • 2 Years Exp), Baglamukhi Puja, Brahmastra Prayog, and herbal havans are performed."
              )}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs pt-1">
              <div className="bg-[#fbf7f0] border border-amber-200 rounded-xl p-3">
                <p className="text-stone-500">मंगला आरती</p>
                <p className="font-extrabold text-[#6b0f1a]">प्रातः 06:00 बजे</p>
              </div>
              <div className="bg-[#fbf7f0] border border-amber-200 rounded-xl p-3">
                <p className="text-stone-500">संध्या महाआरती</p>
                <p className="font-extrabold text-[#6b0f1a]">सायं 07:30 बजे</p>
              </div>
              <div className="bg-[#fbf7f0] border border-amber-200 rounded-xl p-3">
                <p className="text-stone-500">मंदिर स्थान</p>
                <p className="font-extrabold text-[#6b0f1a]">
                  नलखेड़ा (आगर-मालवा)
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto space-y-6">
          <div className="bg-white border border-amber-300 rounded-3xl p-5 sm:p-7 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-amber-800">
                  {t("• पंडित परिचय •", "• PANDIT PROFILE •")}
                </span>
                <span className="text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-300 px-2.5 py-0.5 rounded-full">
                  {t("अनुभव: 2 वर्ष", "Experience: 2 Years")}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#1f1410]">
                {t(
                  "पंडित पवन शर्मा — विप्र वाणी वैदिक गुरुकुल, उज्जैन",
                  "Pandit Pavan Sharma — Vipra Vani Vedic Gurukul, Ujjain"
                )}
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed max-w-3xl">
                {t(
                  "अनुभव: 2 वर्ष • माँ बगलामुखी नलखेड़ा व उज्जैन गुरुकुल परंपरा के अनुसार बगलामुखी पूजा, ब्रह्मास्त्र प्रयोग, शताक्षरी गायत्री प्रयोग, अपराजिता प्रयोग एवं जड़ी-बूटी तांत्रिक हवन सेवाएँ।",
                  "2 Years Experience • Baglamukhi Puja, Brahmastra Prayog, Shatakshari Gayatri Prayog, Aparajita Prayog, and herbal tantric havans."
                )}
              </p>
            </div>
            <Link
              href="/about"
              className="shrink-0 bg-[#6b0f1a] hover:bg-[#520912] text-white font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm transition"
            >
              {t("पंडित परिचय पेज →", "Open Pandit Profile →")}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {REVIEWS.map((rev, idx) => (
              <div
                key={rev.name}
                onClick={() => setReviewIdx(idx)}
                className={`cursor-pointer bg-white rounded-2xl p-5 transition duration-300 space-y-2.5 border ${
                  reviewIdx === idx
                    ? "border-[#6b0f1a] ring-2 ring-amber-400/50 shadow-lg -translate-y-1"
                    : "border-amber-200 hover:border-amber-400 shadow-sm hover:shadow-md"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold bg-amber-50 border border-amber-200 text-amber-900 px-2.5 py-0.5 rounded-full">
                    {rev.puja}
                  </span>
                  <span className="text-amber-500 text-xs shrink-0">★★★★★</span>
                </div>
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                  “{rev.comment}”
                </p>
                <p className="text-xs font-bold text-[#1f1410] pt-1">
                  {rev.name} • {rev.city}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TOUCH-SWIPE + AUTO-PLAY GALLERY SLIDER + VIDEO */}
      <section className="max-w-7xl mx-auto px-3 sm:px-4 py-10 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold text-amber-800">
              {t(
                "• स्वाइप व ऑटो स्लाइडर गैलरी •",
                "• SWIPE & AUTO SLIDER GALLERY •"
              )}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1f1410]">
              {t(
                "दीपक साधना व अनुष्ठान गैलरी",
                "Deepak Sadhana & Anushthan Gallery"
              )}
            </h2>
          </div>
          <Link
            href="/gallery"
            className="text-xs sm:text-sm font-bold text-[#6b0f1a] hover:text-amber-800 underline underline-offset-4 transition"
          >
            {t("पूरी गैलरी खोलें →", "Open Full Gallery →")}
          </Link>
        </div>

        <div
          onMouseEnter={() => setIsSliderPaused(true)}
          onMouseLeave={() => setIsSliderPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-white border border-amber-300 rounded-3xl p-4 sm:p-6 shadow-sm hover:shadow-xl transition duration-300"
        >
          <div className="lg:col-span-7 space-y-3 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold bg-amber-100 text-amber-900 px-3 py-1 rounded-full">
                  स्लाइडर ({slideIdx + 1} / {GALLERY_SLIDES.length})
                </span>
                <button
                  type="button"
                  onClick={() => setIsSliderPaused((prev) => !prev)}
                  className="min-h-[34px] text-[11px] font-bold bg-[#fbf7f0] border border-amber-300 text-stone-700 px-2.5 py-1 rounded-full cursor-pointer"
                >
                  {isSliderPaused ? "▶ चलाएँ" : "⏸ रोकें"}
                </button>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={goPrevSlide}
                  className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#6b0f1a] hover:bg-[#520912] text-white font-bold text-xs cursor-pointer transition"
                >
                  ← पिछला
                </button>
                <button
                  type="button"
                  onClick={goNextSlide}
                  className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#6b0f1a] hover:bg-[#520912] text-white font-bold text-xs cursor-pointer transition"
                >
                  अगला →
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setLightboxImg({
                  src: currentSlideImg,
                  title: currentSlide.title,
                })
              }
              className="block w-full overflow-hidden rounded-2xl border border-amber-200 group cursor-pointer"
            >
              <img
                src={currentSlideImg}
                alt={currentSlide.title}
                onError={() =>
                  setSlideBroken((prev) => ({ ...prev, [currentSlide.src]: true }))
                }
                className="w-full h-56 sm:h-96 object-cover object-top group-hover:scale-105 transition duration-500"
              />
            </button>

            <div className="w-full h-1.5 bg-amber-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#6b0f1a] to-amber-500 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-[#1f1410]">
                  {currentSlide.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600">
                  {currentSlide.caption} • मोबाइल पर स्वाइप भी कर सकते हैं
                </p>
              </div>
              <div className="flex gap-1.5">
                {GALLERY_SLIDES.map((s, idx) => (
                  <button
                    key={s.src}
                    type="button"
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => setSlideIdx(idx)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === slideIdx ? "w-6 bg-[#6b0f1a]" : "w-2.5 bg-amber-300"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3 min-w-0">
            <h3 className="text-base font-extrabold text-[#1f1410]">
              {t("अनुष्ठान वीडियो झलक", "Anushthan Video")}
            </h3>
            {!videoHidden ? (
              <video
                src={videoSrc}
                controls
                playsInline
                preload="metadata"
                onError={handleVideoError}
                className="w-full h-56 sm:h-96 rounded-2xl bg-black object-cover"
              />
            ) : (
              <div className="h-56 rounded-2xl bg-[#fbf7f0] border border-amber-200 flex items-center justify-center text-xs text-stone-600 p-4 text-center">
                वीडियो फ़ाइल जोड़ने पर यहाँ चलेगी।
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. FAQ + संपर्क */}
      <section className="max-w-7xl mx-auto px-3 sm:px-4 space-y-6 pb-4">
        <div className="bg-white border border-amber-300 rounded-3xl p-5 sm:p-7 shadow-sm space-y-3">
          <p className="text-xs font-bold text-amber-800">• सामान्य प्रश्न •</p>
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#1f1410]">
            अक्सर पूछे जाने वाले प्रश्न
          </h3>
          <div className="divide-y divide-amber-200">
            {FAQS.map((faq, idx) => (
              <div key={faq.q} className="py-3">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full min-h-[42px] flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-extrabold text-[#1f1410] cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <span className="text-[#6b0f1a] text-base shrink-0">
                    {openFaq === idx ? "−" : "+"}
                  </span>
                </button>
                {openFaq === idx && (
                  <p className="mt-2 text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-amber-300 rounded-3xl p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-2 text-xs sm:text-sm text-stone-800 min-w-0">
            <p className="text-xs font-bold text-amber-800">• संपर्क विवरण •</p>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#1f1410]">
              पंडित पवन शर्मा — माँ बगलामुखी नलखेड़ा • विप्र वाणी वैदिक गुरुकुल उज्जैन
            </h3>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-stone-700 font-semibold">
              <span className="inline-flex items-center gap-1.5">
                <PhoneIcon className="w-3.5 h-3.5 text-[#6b0f1a]" />
                <span>{PHONE_DISPLAY}</span>
              </span>
              <a
                href={`mailto:${EMAIL_DISPLAY}`}
                className="inline-flex items-center gap-1.5 hover:text-[#6b0f1a] break-all transition"
              >
                <GmailIcon className="w-4 h-4 text-rose-700 shrink-0" />
                <span>{EMAIL_DISPLAY}</span>
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#6b0f1a] hover:underline font-bold"
              >
                <InstagramIcon className="w-4 h-4 text-pink-600 shrink-0" />
                <span>@pavan_sharma0002</span>
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 bg-[#6b0f1a] hover:bg-[#520912] text-white font-bold px-4 py-2 rounded-xl text-xs sm:text-sm transition"
            >
              <span>संपर्क पेज खोलें →</span>
            </Link>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-amber-300 hover:bg-amber-50 text-[#1f1410] font-bold px-4 py-2 rounded-xl text-xs sm:text-sm transition"
            >
              <InstagramIcon className="w-4 h-4 text-pink-600" />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </section>

      {/* 6. WhatsApp Booking Form */}
      <BookingForm
        selectedService={selectedService}
        quickNote={quickNote}
      />
    </div>
  );
}