import { useState } from "react";
import { MapPin, Phone, Clock, Instagram, Facebook, Star, X, MessageCircle, Home, Scissors, Images, PhoneCall } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import logoImg from "@/imports/461173882_122102240858545580_5720409246500691547_n.jpg";
import studioSignImg from "@/imports/469181280_122124757424545580_5321062926447600392_n.jpg";
import studioBannerImg from "@/imports/629316157_122188068830545580_3264832841783876114_n.jpg";

const WHATSAPP_NUMBER = "962777779403";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
const WHATSAPP_BOOK_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("مرحباً، أود حجز موعد في استوديو جودي 💅")}`;
const WHATSAPP_BOOK_EN_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello! I'd like to book an appointment at Joudy's Studio 💅")}`;

const galleryPhotos = [
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGixeSvk3T_cllzZr7dgAsfzYkTkkq71yXXyhzGSupYs4vIxcMmhU-P969qmIhLppy_2zzy-MpPxNabeVtC08hPNCD5qQznDDUwMn5GnHrwWzueuOV5ITEJSLgpdfGHWzwZWcKB8fcyN8Og=w600-h800-k-no",
    label_ar: "أعمالنا",
    label_en: "Our Work",
  },
  {
    url: "https://images.unsplash.com/photo-1690749138086-7422f71dc159?w=600&h=750&fit=crop&auto=format",
    label_ar: "مانيكير",
    label_en: "Manicure",
  },
  {
    url: "https://images.unsplash.com/photo-1659391542239-9648f307c0b1?w=600&h=750&fit=crop&auto=format",
    label_ar: "أظافر جيل",
    label_en: "Gel Nails",
  },
  {
    url: "https://images.unsplash.com/photo-1571290274554-6a2eaa771e5f?w=600&h=750&fit=crop&auto=format",
    label_ar: "تصميم أظافر",
    label_en: "Nail Art",
  },
  {
    url: "https://images.unsplash.com/photo-1674049406467-824ea37c7184?w=600&h=750&fit=crop&auto=format",
    label_ar: "رموش",
    label_en: "Lashes",
  },
  {
    url: "https://images.unsplash.com/photo-1770999086860-143f54adf01b?w=600&h=750&fit=crop&auto=format",
    label_ar: "تمديد رموش",
    label_en: "Lash Extensions",
  },
  {
    url: "https://images.unsplash.com/photo-1610992015762-45dca7fa3a85?w=600&h=750&fit=crop&auto=format",
    label_ar: "باديكير",
    label_en: "Pedicure",
  },
  {
    url: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=600&h=750&fit=crop&auto=format",
    label_ar: "عناية بالأظافر",
    label_en: "Nail Care",
  },
  {
    url: "https://images.unsplash.com/photo-1599206676335-193c82b13c9e?w=600&h=750&fit=crop&auto=format",
    label_ar: "إبداع",
    label_en: "Creative",
  },
];

const translations = {
  ar: {
    dir: "rtl" as const,
    lang: "ar",
    fontFamily: "'Tajawal', sans-serif",
    headingFont: "'Tajawal', sans-serif",
    nav: {
      home: "الرئيسية",
      services: "خدماتنا",
      gallery: "معرض الأعمال",
      contact: "تواصلي معنا",
      bookNow: "احجزي موعدك",
    },
    hero: {
      tagline: "جمالك، شغفنا",
      desc: "متخصصون في الأظافر الفنية وتمديد الرموش في عمّان — جودة تتحدث عن نفسها",
      cta: "احجزي عبر واتساب",
      explore: "اكتشفي أعمالنا",
    },
    services: {
      title: "خدماتنا",
      subtitle: "كل ما تحتاجينه من أناقة في مكان واحد",
      list: [
        { name: "أظافر جيل", desc: "تركيب وتصميم أظافر جيل بأشكال وألوان متنوعة", icon: "💅" },
        { name: "أظافر أكريليك", desc: "إضافة طول وتشكيل احترافي للأظافر الطبيعية", icon: "✨" },
        { name: "نقش وتصميم", desc: "رسومات فنية إبداعية على الأظافر بأدق التفاصيل", icon: "🎨" },
        { name: "رموش كلاسيك", desc: "تمديد رموش طبيعي المظهر بتقنية شعرة بشعرة", icon: "👁️" },
        { name: "رموش روسية", desc: "حجم كثيف ودرامي للرموش بتقنية الحجم الروسي", icon: "🌟" },
        { name: "مانيكير وباديكير", desc: "عناية متكاملة بالأظافر والقدمين للإطلالة المثالية", icon: "🌸" },
      ],
    },
    gallery: {
      title: "معرض أعمالنا",
      subtitle: "نتائج حقيقية من استوديو جودي",
      cta: "احجزي موعدك",
    },
    about: {
      title: "استوديو جودي",
      p1: "استوديو جودي للأظافر والرموش — وجهتك المثالية للجمال الراقي في عمّان.",
      p2: "نؤمن أن كل تفصيلة تهم. من اختيار اللون إلى آخر لمسة، نحن هنا لنجعلكِ تتألقين.",
      stat1: "٥٠٠+",
      stat1Label: "عميلة سعيدة",
      stat2: "١٠٠+",
      stat2Label: "تصميم مختلف",
      stat3: "٣+",
      stat3Label: "سنوات خبرة",
    },
    reviews: {
      title: "آراء عميلاتنا",
      list: [
        { name: "رهف خالد", text: "استوديو رائع! الدقة في التصميم ونظافة المكان مميزة جداً. سأعود دائماً.", stars: 5 },
        { name: "تالا محمود", text: "أفضل مكان للرموش في عمّان. جودي محترفة وتعاملها رائع ♥️", stars: 5 },
        { name: "سلمى أحمد", text: "أظافري ما كانت أحلى! الشغل دقيق ومرتب والأسعار منطقية.", stars: 5 },
      ],
    },
    contact: {
      title: "تواصلي معنا",
      address: "الخالدية، عمّان",
      phone: "0777779403",
      hours: "ساعات العمل",
      hoursVal: "السبت – الخميس: ١٠ص – ٩م",
      map: "موقعنا على الخريطة",
      book: "تواصلي معنا عبر واتساب لحجز موعدك أو الاستفسار",
      whatsappBtn: "احجزي عبر واتساب",
    },
    footer: {
      rights: "جميع الحقوق محفوظة © ٢٠٢٤ استوديو جودي",
      follow: "تابعينا",
    },
    whatsapp: {
      tooltip: "تواصلي معنا",
    },
    langToggle: "English",
  },
  en: {
    dir: "ltr" as const,
    lang: "en",
    fontFamily: "'Jost', sans-serif",
    headingFont: "'Playfair Display', serif",
    nav: {
      home: "Home",
      services: "Services",
      gallery: "Gallery",
      contact: "Contact",
      bookNow: "Book Now",
    },
    hero: {
      tagline: "Your Beauty, Our Passion",
      desc: "Amman's specialist studio for nail art and lash extensions — quality that speaks for itself",
      cta: "Book via WhatsApp",
      explore: "View Our Work",
    },
    services: {
      title: "Services",
      subtitle: "Everything you need, beautifully done",
      list: [
        { name: "Gel Nails", desc: "Gel nail application and design in various shapes and colours", icon: "💅" },
        { name: "Acrylic Nails", desc: "Professional length extension and shaping for natural nails", icon: "✨" },
        { name: "Nail Art", desc: "Creative designs with finest detail and craftsmanship", icon: "🎨" },
        { name: "Classic Lashes", desc: "Natural-look lash extensions, one lash at a time", icon: "👁️" },
        { name: "Russian Volume", desc: "Dramatic, full-volume lashes using Russian technique", icon: "🌟" },
        { name: "Mani & Pedi", desc: "Complete nail and foot care for a perfect finish", icon: "🌸" },
      ],
    },
    gallery: {
      title: "Our Work",
      subtitle: "Real results from Joudy's Studio",
      cta: "Book an Appointment",
    },
    about: {
      title: "Joudy's Studio",
      p1: "Joudy's Studio nails & lashes — your premier beauty destination in Amman.",
      p2: "We believe every detail matters. From colour selection to the final touch, we are here to make you shine.",
      stat1: "500+",
      stat1Label: "Happy Clients",
      stat2: "100+",
      stat2Label: "Unique Designs",
      stat3: "3+",
      stat3Label: "Years Experience",
    },
    reviews: {
      title: "Client Reviews",
      list: [
        { name: "Rahaf Khalid", text: "Amazing studio! The precision and cleanliness are outstanding. Will always come back.", stars: 5 },
        { name: "Tala Mahmoud", text: "Best lash place in Amman. Joudy is so professional and warm ♥️", stars: 5 },
        { name: "Salma Ahmad", text: "My nails have never looked better! Detailed work, tidy finish and fair prices.", stars: 5 },
      ],
    },
    contact: {
      title: "Contact Us",
      address: "Khalda, Amman",
      phone: "0777779403",
      hours: "Opening Hours",
      hoursVal: "Sat – Thu: 10am – 9pm",
      map: "Find Us on Map",
      book: "Message us on WhatsApp to book or enquire",
      whatsappBtn: "Book via WhatsApp",
    },
    footer: {
      rights: "All Rights Reserved © 2024 Joudy's Studio",
      follow: "Follow Us",
    },
    whatsapp: {
      tooltip: "Chat with us",
    },
    langToggle: "عربي",
  },
};

export default function App() {
  const [lang, setLang] = useState<"ar" | "en">("ar");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [showWaTooltip, setShowWaTooltip] = useState(false);
  const t = translations[lang];

  const bookUrl = lang === "ar" ? WHATSAPP_BOOK_URL : WHATSAPP_BOOK_EN_URL;

  const [activeTab, setActiveTab] = useState("hero");

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveTab(id);
  };

  return (
    <div
      dir={t.dir}
      lang={t.lang}
      style={{ fontFamily: t.fontFamily }}
      className="min-h-screen bg-background text-foreground"
    >
      {/* ── WHATSAPP FLOATING BUTTON ── */}
      <div className="fixed bottom-24 md:bottom-6 left-6 z-50 flex flex-col items-start gap-2">
        {showWaTooltip && (
          <div className="bg-card border border-border text-foreground/80 text-xs px-3 py-1.5 rounded-sm shadow-lg whitespace-nowrap">
            {t.whatsapp.tooltip}
          </div>
        )}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setShowWaTooltip(true)}
          onMouseLeave={() => setShowWaTooltip(false)}
          className="w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-transform duration-300 hover:scale-110"
          style={{ backgroundColor: "#25D366" }}
          aria-label="WhatsApp"
        >
          {/* WhatsApp SVG icon */}
          <svg viewBox="0 0 32 32" width="28" height="28" fill="white">
            <path d="M16 2C8.268 2 2 8.268 2 16c0 2.47.668 4.785 1.832 6.77L2 30l7.437-1.795A13.93 13.93 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.5a11.44 11.44 0 0 1-5.838-1.597l-.418-.248-4.413 1.066 1.1-4.3-.272-.44A11.43 11.43 0 0 1 4.5 16C4.5 9.649 9.649 4.5 16 4.5S27.5 9.649 27.5 16 22.351 27.5 16 27.5zm6.29-8.56c-.345-.172-2.04-1.006-2.355-1.12-.315-.115-.545-.172-.774.172-.23.345-.888 1.12-1.09 1.35-.2.23-.4.258-.746.086-.345-.172-1.458-.537-2.776-1.713-1.026-.916-1.718-2.047-1.92-2.392-.2-.345-.021-.532.151-.703.155-.154.345-.4.517-.603.172-.2.23-.345.345-.574.115-.23.057-.43-.029-.603-.086-.172-.774-1.867-1.061-2.557-.28-.672-.564-.58-.774-.59l-.66-.011c-.23 0-.603.086-.918.43-.315.345-1.203 1.175-1.203 2.866s1.232 3.325 1.403 3.554c.172.23 2.424 3.701 5.872 5.19.82.354 1.461.565 1.96.723.824.261 1.573.224 2.165.136.66-.099 2.04-.834 2.327-1.638.287-.804.287-1.493.2-1.638-.086-.143-.315-.23-.66-.4z" />
          </svg>
        </a>
      </div>

      {/* ── LIGHTBOX ── */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-background/95 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 text-foreground/60 hover:text-primary transition-colors"
            onClick={() => setLightbox(null)}
          >
            <X size={28} />
          </button>
          <img
            src={galleryPhotos[lightbox].url.replace("w=600&h=750", "w=1200&h=1500")}
            alt={lang === "ar" ? galleryPhotos[lightbox].label_ar : galleryPhotos[lightbox].label_en}
            className="max-h-[90vh] max-w-full object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute bottom-6 text-foreground/40 text-xs tracking-widest uppercase">
            {lang === "ar" ? galleryPhotos[lightbox].label_ar : galleryPhotos[lightbox].label_en}
          </div>
        </div>
      )}

      {/* ── NAV ── */}
      <nav className="fixed top-0 inset-x-0 z-40 flex items-center justify-between px-6 md:px-12 py-4 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 md:w-12 md:h-12 flex-shrink-0 overflow-hidden rounded-full">
            <ImageWithFallback
              src={logoImg}
              alt="Joudy's Studio Logo"
              className="w-full h-full object-cover"
              style={{ mixBlendMode: "screen", filter: "brightness(1.15) contrast(1.05)" }}
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span
              className="text-foreground font-semibold text-sm md:text-base"
              style={{ fontFamily: t.headingFont }}
            >
              {lang === "ar" ? "استوديو جودي" : "Joudy's Studio"}
            </span>
            <span className="text-primary text-[10px] tracking-widest uppercase opacity-80">
              {lang === "ar" ? "أظافر ورموش" : "nails & lashes"}
            </span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-7">
          {[
            { label: t.nav.home, id: "hero" },
            { label: t.nav.services, id: "services" },
            { label: t.nav.gallery, id: "gallery" },
            { label: t.nav.contact, id: "contact" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-sm text-foreground/50 hover:text-primary transition-colors duration-300 tracking-wide"
            >
              {item.label}
            </button>
          ))}
          <a
            href={bookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm px-5 py-2 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 tracking-widest"
            style={{ letterSpacing: "0.1em" }}
          >
            {t.nav.bookNow}
          </a>
          <button
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
            className="text-sm text-foreground/30 hover:text-primary transition-colors"
          >
            {t.langToggle}
          </button>
        </div>

        <div className="flex md:hidden items-center">
          <button
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
            className="text-xs text-foreground/30 hover:text-primary px-2 py-1 border border-border rounded-sm"
          >
            {t.langToggle}
          </button>
        </div>
      </nav>

      {/* ── MOBILE BOTTOM TAB BAR ── */}
      <nav className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-card/95 backdrop-blur-xl border-t border-border safe-area-pb">
        <div className="grid grid-cols-4 h-16">
          {[
            { id: "hero",     icon: Home,      label_ar: "الرئيسية", label_en: "Home" },
            { id: "services", icon: Scissors,  label_ar: "خدماتنا",  label_en: "Services" },
            { id: "gallery",  icon: Images,    label_ar: "أعمالنا",  label_en: "Gallery" },
            { id: "contact",  icon: PhoneCall, label_ar: "تواصلي",   label_en: "Contact" },
          ].map(({ id, icon: Icon, label_ar, label_en }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="flex flex-col items-center justify-center gap-0.5 transition-colors duration-200"
              >
                <Icon
                  size={20}
                  className={`transition-all duration-200 ${isActive ? "text-primary scale-110" : "text-foreground/30"}`}
                  strokeWidth={isActive ? 2 : 1.5}
                />
                <span
                  className={`text-[10px] transition-colors duration-200 ${isActive ? "text-primary font-medium" : "text-foreground/30"}`}
                >
                  {lang === "ar" ? label_ar : label_en}
                </span>
                {isActive && (
                  <span className="absolute bottom-0 w-8 h-0.5 bg-primary rounded-full" style={{ position: "static", display: "block", marginTop: "2px" }} />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Bottom padding so content isn't hidden behind tab bar on mobile */}
      <div className="h-16 md:hidden" />

      {/* ── HERO ── */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1659391542239-9648f307c0b1?w=1800&h=1200&fit=crop&auto=format)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/60 to-background" />

        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto pt-20">
          <div className="flex items-center justify-center gap-3 mb-7">
            <div className="h-px w-10 bg-primary/60" />
            <span className="text-primary text-xs tracking-[0.35em] uppercase font-medium">
              {lang === "ar" ? "الخالدية، عمّان" : "Khalda, Amman"}
            </span>
            <div className="h-px w-10 bg-primary/60" />
          </div>

          <h1
            className="text-5xl md:text-7xl font-light text-foreground mb-3 leading-tight"
            style={{ fontFamily: t.headingFont }}
          >
            {lang === "ar" ? "استوديو جودي" : "Joudy's Studio"}
          </h1>
          <p
            className="text-primary text-lg md:text-xl mb-2 italic"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {lang === "ar" ? "أظافر ورموش" : "nails & lashes"}
          </p>
          <p className="text-foreground/50 text-sm md:text-base max-w-lg mx-auto leading-relaxed mb-10 mt-4">
            {t.hero.desc}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href={bookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground text-sm tracking-widest uppercase hover:bg-primary/90 transition-all duration-300"
              style={{ letterSpacing: "0.15em" }}
            >
              <svg viewBox="0 0 32 32" width="16" height="16" fill="currentColor">
                <path d="M16 2C8.268 2 2 8.268 2 16c0 2.47.668 4.785 1.832 6.77L2 30l7.437-1.795A13.93 13.93 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm6.29 18.94c-.345-.172-2.04-1.006-2.355-1.12-.315-.115-.545-.172-.774.172-.23.345-.888 1.12-1.09 1.35-.2.23-.4.258-.746.086-.345-.172-1.458-.537-2.776-1.713-1.026-.916-1.718-2.047-1.92-2.392-.2-.345-.021-.532.151-.703.155-.154.345-.4.517-.603.172-.2.23-.345.345-.574.115-.23.057-.43-.029-.603-.086-.172-.774-1.867-1.061-2.557-.28-.672-.564-.58-.774-.59l-.66-.011c-.23 0-.603.086-.918.43-.315.345-1.203 1.175-1.203 2.866s1.232 3.325 1.403 3.554c.172.23 2.424 3.701 5.872 5.19.82.354 1.461.565 1.96.723.824.261 1.573.224 2.165.136.66-.099 2.04-.834 2.327-1.638.287-.804.287-1.493.2-1.638-.086-.143-.315-.23-.66-.4z" />
              </svg>
              {t.hero.cta}
            </a>
            <button
              onClick={() => scrollTo("gallery")}
              className="px-8 py-3.5 border border-foreground/20 text-foreground/50 text-sm tracking-widest uppercase hover:border-primary hover:text-primary transition-all duration-300"
              style={{ letterSpacing: "0.15em" }}
            >
              {t.hero.explore}
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 inset-x-0 flex justify-center">
          <div className="w-px h-10 bg-foreground/20 animate-pulse" />
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-primary/50" />
            <span className="text-primary text-xs tracking-[0.3em] uppercase">
              {lang === "ar" ? "تخصصنا" : "Specialities"}
            </span>
            <div className="h-px w-8 bg-primary/50" />
          </div>
          <h2
            className="text-3xl md:text-5xl font-light text-foreground mb-2"
            style={{ fontFamily: t.headingFont }}
          >
            {t.services.title}
          </h2>
          <p className="text-foreground/35 text-sm">{t.services.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {t.services.list.map((s) => (
            <div
              key={s.name}
              className="bg-card p-8 hover:bg-secondary transition-colors duration-500 group cursor-default"
            >
              <div className="text-3xl mb-5">{s.icon}</div>
              <h3
                className="text-base text-foreground mb-2 group-hover:text-primary transition-colors duration-300"
                style={{ fontFamily: t.headingFont }}
              >
                {s.name}
              </h3>
              <p className="text-foreground/40 text-sm leading-relaxed">{s.desc}</p>
              <div className="mt-5 w-6 h-px bg-primary/0 group-hover:bg-primary/50 transition-all duration-500 group-hover:w-12" />
            </div>
          ))}
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" className="py-24 bg-secondary">
        <div className="px-6 md:px-12 max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-primary/50" />
              <span className="text-primary text-xs tracking-[0.3em] uppercase">
                {lang === "ar" ? "أعمال حقيقية" : "Real Work"}
              </span>
              <div className="h-px w-8 bg-primary/50" />
            </div>
            <h2
              className="text-3xl md:text-5xl font-light text-foreground mb-2"
              style={{ fontFamily: t.headingFont }}
            >
              {t.gallery.title}
            </h2>
            <p className="text-foreground/35 text-sm">{t.gallery.subtitle}</p>
          </div>

          {/* Masonry-style grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-1">
            {galleryPhotos.map((photo, i) => (
              <div
                key={i}
                className={`relative overflow-hidden bg-muted cursor-pointer group ${
                  i === 0 ? "col-span-2 md:col-span-1 row-span-2" : ""
                }`}
                style={{ aspectRatio: i === 0 ? "3/4" : "4/5" }}
                onClick={() => setLightbox(i)}
              >
                <img
                  src={photo.url}
                  alt={lang === "ar" ? photo.label_ar : photo.label_en}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-colors duration-400" />
                <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-foreground/90 text-xs tracking-widest uppercase">
                    {lang === "ar" ? photo.label_ar : photo.label_en}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href={bookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-10 py-3.5 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 text-sm tracking-widest uppercase"
              style={{ letterSpacing: "0.15em" }}
            >
              {t.gallery.cta}
            </a>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative h-72 lg:h-[500px] bg-muted overflow-hidden order-2 lg:order-1">
            <ImageWithFallback
              src={studioSignImg}
              alt={lang === "ar" ? "لافتة استوديو جودي" : "Joudy's Studio Sign"}
              className="absolute inset-0 w-full h-full object-cover object-center opacity-90 hover:opacity-100 transition-opacity duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
          </div>

          <div className="order-1 lg:order-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-8 bg-primary/50" />
              <span className="text-primary text-xs tracking-[0.3em] uppercase">
                {lang === "ar" ? "من نحن" : "About"}
              </span>
            </div>
            <h2
              className="text-3xl md:text-4xl font-light text-foreground mb-5 leading-tight"
              style={{ fontFamily: t.headingFont }}
            >
              {t.about.title}
            </h2>
            <p className="text-foreground/60 leading-relaxed mb-3">{t.about.p1}</p>
            <p className="text-foreground/40 text-sm leading-relaxed">{t.about.p2}</p>

            <div className="grid grid-cols-3 gap-6 mt-10 pt-8 border-t border-border">
              {[
                { val: t.about.stat1, label: t.about.stat1Label },
                { val: t.about.stat2, label: t.about.stat2Label },
                { val: t.about.stat3, label: t.about.stat3Label },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-2xl md:text-3xl text-primary font-light mb-1" style={{ fontFamily: t.headingFont }}>
                    {s.val}
                  </div>
                  <div className="text-foreground/35 text-xs tracking-wide leading-tight">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section className="py-24 bg-secondary">
        <div className="px-6 md:px-12 max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-primary/50" />
              <span className="text-primary text-xs tracking-[0.3em] uppercase">
                {lang === "ar" ? "تقييمات" : "Reviews"}
              </span>
              <div className="h-px w-8 bg-primary/50" />
            </div>
            <h2
              className="text-3xl md:text-4xl font-light text-foreground"
              style={{ fontFamily: t.headingFont }}
            >
              {t.reviews.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
            {t.reviews.list.map((r) => (
              <div key={r.name} className="bg-card p-8">
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: r.stars }).map((_, i) => (
                    <Star key={i} size={13} className="fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground/55 text-sm leading-relaxed mb-6 italic">
                  &ldquo;{r.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-px bg-primary/40" />
                  <span className="text-foreground/35 text-xs tracking-widest uppercase">{r.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-primary/50" />
            <span className="text-primary text-xs tracking-[0.3em] uppercase">
              {lang === "ar" ? "زورينا" : "Visit Us"}
            </span>
            <div className="h-px w-8 bg-primary/50" />
          </div>
          <h2
            className="text-3xl md:text-4xl font-light text-foreground mb-3"
            style={{ fontFamily: t.headingFont }}
          >
            {t.contact.title}
          </h2>
          <p className="text-foreground/35 text-sm max-w-sm mx-auto">{t.contact.book}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border mb-6">
          <div className="bg-card p-8 flex flex-col items-center text-center border-0 hover:bg-secondary transition-colors duration-300">
            <MapPin className="text-primary mb-4" size={20} />
            <h3 className="text-foreground/60 text-xs tracking-widest uppercase mb-2">
              {lang === "ar" ? "العنوان" : "Address"}
            </h3>
            <p className="text-foreground/40 text-sm">{t.contact.address}</p>
          </div>
          <div className="bg-card p-8 flex flex-col items-center text-center hover:bg-secondary transition-colors duration-300">
            <Phone className="text-primary mb-4" size={20} />
            <h3 className="text-foreground/60 text-xs tracking-widest uppercase mb-2">
              {lang === "ar" ? "الهاتف" : "Phone"}
            </h3>
            <a
              href="tel:+962777779403"
              className="text-foreground/40 text-sm hover:text-primary transition-colors"
              dir="ltr"
            >
              {t.contact.phone}
            </a>
          </div>
          <div className="bg-card p-8 flex flex-col items-center text-center hover:bg-secondary transition-colors duration-300">
            <Clock className="text-primary mb-4" size={20} />
            <h3 className="text-foreground/60 text-xs tracking-widest uppercase mb-2">
              {t.contact.hours}
            </h3>
            <p className="text-foreground/40 text-sm">{t.contact.hoursVal}</p>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-6 py-6 border-b border-border mb-6">
          <span className="text-foreground/30 text-xs tracking-widest uppercase">
            {lang === "ar" ? "تابعينا" : "Follow Us"}
          </span>
          <a
            href="https://www.instagram.com/joudysstudionails"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-foreground/40 hover:text-primary transition-colors text-sm"
          >
            <Instagram size={16} />
            <span className="text-xs">joudysstudionails</span>
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=61566367417142"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-foreground/40 hover:text-primary transition-colors text-sm"
          >
            <Facebook size={16} />
            <span className="text-xs">Joudy's Studio</span>
          </a>
        </div>

        {/* WhatsApp CTA */}
        <div className="bg-card border border-primary/20 p-8 flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div>
            <p className="text-foreground/70 text-sm font-medium mb-1">
              {lang === "ar" ? "احجزي موعدك الآن عبر واتساب" : "Book your appointment on WhatsApp now"}
            </p>
            <p className="text-foreground/35 text-xs" dir="ltr">+962 777 779 403</p>
          </div>
          <a
            href={bookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-3 text-sm tracking-widest uppercase transition-all duration-300 text-primary-foreground"
            style={{ backgroundColor: "#25D366", letterSpacing: "0.12em" }}
          >
            <svg viewBox="0 0 32 32" width="16" height="16" fill="currentColor">
              <path d="M16 2C8.268 2 2 8.268 2 16c0 2.47.668 4.785 1.832 6.77L2 30l7.437-1.795A13.93 13.93 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm6.29 18.94c-.345-.172-2.04-1.006-2.355-1.12-.315-.115-.545-.172-.774.172-.23.345-.888 1.12-1.09 1.35-.2.23-.4.258-.746.086-.345-.172-1.458-.537-2.776-1.713-1.026-.916-1.718-2.047-1.92-2.392-.2-.345-.021-.532.151-.703.155-.154.345-.4.517-.603.172-.2.23-.345.345-.574.115-.23.057-.43-.029-.603-.086-.172-.774-1.867-1.061-2.557-.28-.672-.564-.58-.774-.59l-.66-.011c-.23 0-.603.086-.918.43-.315.345-1.203 1.175-1.203 2.866s1.232 3.325 1.403 3.554c.172.23 2.424 3.701 5.872 5.19.82.354 1.461.565 1.96.723.824.261 1.573.224 2.165.136.66-.099 2.04-.834 2.327-1.638.287-.804.287-1.493.2-1.638-.086-.143-.315-.23-.66-.4z" />
            </svg>
            {t.contact.whatsappBtn}
          </a>
        </div>

        {/* Map */}
        <div className="w-full h-72 bg-muted overflow-hidden border border-border">
          <iframe
            title={t.contact.map}
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d300!2d35.862898!3d31.9859005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151ca19b22ff74f7%3A0xb2de4cde62898216!2sJoudy's%20Studio%20nails%20%26%20lashes!5e0!3m2!1sar!2sjo!4v1700000000000"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="text-center mt-6">
          <a
            href="https://www.google.com/maps/place/Joudy's+Studio+nails+%26+lashes/@31.9859004,35.8628928"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary text-xs tracking-widest uppercase hover:gap-4 transition-all duration-300"
          >
            <MapPin size={12} />
            {lang === "ar" ? "افتح في خرائط جوجل" : "Open in Google Maps"}
          </a>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-10 px-6 md:px-12 border-t border-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-2">
            <span className="text-primary">✦</span>
            <span className="text-foreground/30 text-xs tracking-widest">{t.footer.rights}</span>
          </div>
          <div className="flex items-center gap-5">
            <span className="text-foreground/25 text-xs tracking-widest uppercase">{t.footer.follow}</span>
            <a href="https://www.instagram.com/joudysstudionails" target="_blank" rel="noopener noreferrer" className="text-foreground/30 hover:text-primary transition-colors" aria-label="Instagram">
              <Instagram size={15} />
            </a>
            <a href="https://www.facebook.com/profile.php?id=61566367417142" target="_blank" rel="noopener noreferrer" className="text-foreground/30 hover:text-primary transition-colors" aria-label="Facebook">
              <Facebook size={15} />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/30 hover:text-[#25D366] transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle size={15} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
