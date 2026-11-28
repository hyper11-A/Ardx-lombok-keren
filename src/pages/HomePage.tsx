import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight, Compass, MapPin } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { useApp, useSeoMeta } from '../context/AppContext';
import { DESTINATIONS } from '../data/destinations';
import { GALLERY_ITEMS } from '../data/gallery';
import { LOMBOK_IMAGES } from '../data/images';
import { DestinationCategory } from '../types';
import { DestinationCard } from '../components/DestinationCard';
import { VisualMedia } from '../components/VisualMedia';

const HERO_SLIDES = [
  {
    src: LOMBOK_IMAGES.mandalikaHero,
    alt: 'Panorama senja Bukit Merese dan Teluk Tanjung Aan di Lombok Selatan',
    labelId: 'Bukit Merese & Tanjung Aan · Lombok Tengah',
    labelEn: 'Bukit Merese & Tanjung Aan · Central Lombok',
    slug: 'bukit-merese',
  },
  {
    src: LOMBOK_IMAGES.rinjaniSunrise,
    alt: 'Matahari terbit di Kaldera Gunung Rinjani dan Danau Segara Anak',
    labelId: 'Gunung Rinjani & Segara Anak · Lombok Utara',
    labelEn: 'Mount Rinjani & Segara Anak · North Lombok',
    slug: 'gunung-rinjani',
  },
  {
    src: LOMBOK_IMAGES.giliTurquoise,
    alt: 'Laguna pirus dan perahu tradisional jukung di Kepulauan Gili Lombok',
    labelId: 'Gugusan Kepulauan Gili · Lombok Utara',
    labelEn: 'Gili Islands Lagoon · North Lombok',
    slug: 'gili-trawangan',
  },
  {
    src: LOMBOK_IMAGES.pinkBeachTangsi,
    alt: 'Pasir merah muda alami Pantai Tangsi Pink Beach Lombok Timur',
    labelId: 'Pink Beach (Pantai Tangsi) · Lombok Timur',
    labelEn: 'Pink Beach (Pantai Tangsi) · East Lombok',
    slug: 'pink-beach-lombok',
  },
  {
    src: LOMBOK_IMAGES.sasakSade,
    alt: 'Desa Adat Sade dan tenun tradisional Suku Sasak Lombok',
    labelId: 'Desa Adat Sade · Warisan Suku Sasak',
    labelEn: 'Sade Traditional Village · Sasak Heritage',
    slug: 'desa-sade',
  },
];

const CATEGORIES: { key: DestinationCategory; labelId: string; labelEn: string; descId: string; descEn: string }[] = [
  { key: 'Pantai', labelId: 'Pantai', labelEn: 'Beaches', descId: 'Teluk berpasir merica & ombak biru', descEn: 'Pepper-sand coves & turquoise surf' },
  { key: 'Gunung', labelId: 'Gunung', labelEn: 'Mountains', descId: 'Puncak vulkanik & danau kaldera', descEn: 'Volcanic ridges & crater lakes' },
  { key: 'Air Terjun', labelId: 'Air Terjun', labelEn: 'Waterfalls', descId: 'Rimba tropis kaki Rinjani', descEn: 'Rainforest canyon cascades' },
  { key: 'Gili & Pulau', labelId: 'Gili & Pulau', labelEn: 'Gili & Islands', descId: 'Atol karang bebas kendaraan', descEn: 'Car-free coral atolls & turtles' },
  { key: 'Budaya', labelId: 'Budaya', labelEn: 'Culture', descId: 'Desa adat Sasak & tenun tangan', descEn: 'Sasak villages & Songket looms' },
  { key: 'Hidden Gems', labelId: 'Hidden Gems', labelEn: 'Hidden Gems', descId: 'Pasir pink & bukit senja sunyi', descEn: 'Rose sands & quiet headlands' },
  { key: 'Petualangan', labelId: 'Petualangan', labelEn: 'Adventure', descId: 'Sabana Sembalun & jelajah tebing', descEn: 'Highland treks & ridge trails' },
];

export const HomePage: React.FC = () => {
  const { t, language, navigate } = useApp();
  const heroRef = useRef<HTMLDivElement>(null);
  const [heroIndex, setHeroIndex] = useState(0);
  const [featuredIndex, setFeaturedIndex] = useState(0);

  useSeoMeta(
    'ARDX LOMBOK KEREN — Discover Lombok, Experience the Extraordinary',
    t.home.heroSubtitle
  );

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  useEffect(() => {
    const heroTimer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(heroTimer);
  }, []);

  const popularDestinations = DESTINATIONS.slice(0, 6);
  const featuredList = [
    DESTINATIONS.find((d) => d.id === 'gunung-rinjani')!,
    DESTINATIONS.find((d) => d.id === 'gili-trawangan')!,
    DESTINATIONS.find((d) => d.id === 'pink-beach')!,
  ];

  useEffect(() => {
    const featTimer = window.setInterval(() => {
      setFeaturedIndex((prev) => (prev + 1) % featuredList.length);
    }, 6000);
    return () => window.clearInterval(featTimer);
  }, [featuredList.length]);

  const featuredCurrent = featuredList[featuredIndex];
  const currentSlide = HERO_SLIDES[heroIndex];
  const previewGallery = GALLERY_ITEMS.slice(0, 5);

  const reasons = [
    {
      num: '01',
      title: language === 'id' ? 'Kontras Geografis dalam Jarak Dekat' : 'Dramatic Landscape Contrast',
      body:
        language === 'id'
          ? 'Dalam 2–3 jam perjalanan, Anda berpindah dari terumbu karang Gili ke sabana 1.150 mdpl di Sembalun hingga tebing karst Mandalika.'
          : 'Within 2–3 hours overland, shift from Gili coral reefs to Sembalun’s 1,150m highlands and Mandalika’s southern cliffs.',
    },
    {
      num: '02',
      title: language === 'id' ? 'Ketenangan Pantai yang Masih Terjaga' : 'Uncrowded Virgin Coastlines',
      body:
        language === 'id'
          ? 'Dari Pink Beach Jerowaru hingga Selong Belanak, pesisir Lombok menawarkan ruang bernapas yang luas tanpa kepadatan berlebih.'
          : 'From East Lombok’s Pink Beach to Selong Belanak’s sweeping bay, enjoy wide tropical shores free from heavy crowds.',
    },
    {
      num: '03',
      title: language === 'id' ? 'Tradisi Sasak yang Hidup Otentik' : 'Living Sasak Heritage',
      body:
        language === 'id'
          ? 'Desa Sade, Sukarara, dan tradisi Bau Nyale menghadirkan perjumpaan budaya tulus yang diwariskan lebih dari lima belas generasi.'
          : 'Sade Village, Sukarara looms, and the Bau Nyale sea festival preserve customs passed down across fifteen generations.',
    },
    {
      num: '04',
      title: language === 'id' ? 'Kuliner Rempah Berkarakter Kuat' : 'Unapologetically Bold Cuisine',
      body:
        language === 'id'
          ? 'Ayam Taliwang, Plecing Kangkung, dan Sate Rembiga memadukan cabai lokal, terasi bakar, dan rempah segar Nusantara.'
          : 'Ayam Taliwang, crisp Plecing Kangkung, and smoky Sate Rembiga showcase Lombok’s fearless chili-and-spice palate.',
    },
  ];

  const testimonials = [
    {
      name: 'Nadia Kusumawardhani',
      role: language === 'id' ? 'Fotografer Dokumenter · Jakarta' : 'Documentary Photographer · Jakarta',
      quote:
        language === 'id'
          ? 'Sebelum memakai panduan rute ARDX Lombok Keren, kami sempat bingung membagi waktu antara Sembalun dan Mandalika. Setelah mengikuti urutan perjalanan 5 hari di peta ini, kami berhasil memotret fajar Segara Anak dan senja Bukit Merese tanpa terburu-buru.'
          : 'Before using ARDX Lombok Keren, splitting time between Sembalun and Mandalika felt overwhelming. Following the map routes let us capture sunrise over Segara Anak and dusk on Bukit Merese effortlessly.',
    },
    {
      name: 'Daniel Lindqvist',
      role: language === 'id' ? 'Arsitek & Peselancar · Stockholm' : 'Architect & Surfer · Stockholm',
      quote:
        language === 'id'
          ? 'Tanjung Aan dan Selong Belanak jauh melampaui ekspektasi saya. Panduan waktu pasang surut dan akses desa adat Sade sangat akurat—membuat kunjungan pertama kami ke Lombok terasa seperti dipandu sahabat lokal.'
          : 'Tanjung Aan and Selong Belanak exceeded every expectation. The tide guidance and Sade Village cultural notes made our first week in Lombok feel guided by a knowledgeable local friend.',
    },
    {
      name: 'Raka Pratama Putra',
      role: language === 'id' ? 'Pendaki & Penulis Perjalanan · Bandung' : 'Mountain Trekker & Travel Writer · Bandung',
      quote:
        language === 'id'
          ? 'Informasi ketinggian, musim terbaik, serta daftar kuliner autentik di Mataram dan Puyung sangat membantu tim ekspedisi kami. Sate Rembiga dan Nasi Balap Puyung menjadi penyelamat energi setelah turun dari Rinjani.'
          : 'Accurate seasonal notes and Mataram culinary picks anchored our Rinjani expedition. Stopping for Nasi Balap Puyung and Sate Rembiga right after the descent was unforgettable.',
    },
  ];

  return (
    <div className="w-full">
      {/* 1. Full-screen Cinematic Hero Slideshow */}
      <section ref={heroRef} className="relative min-h-[92vh] lg:min-h-screen flex items-end pb-14 sm:pb-20 pt-28 overflow-hidden bg-[#07131D]">
        <motion.div style={{ y: heroImageY }} className="absolute inset-0">
          <AnimatePresence mode="sync">
            <motion.img
              key={currentSlide.src}
              src={currentSlide.src}
              alt={currentSlide.alt}
              referrerPolicy="no-referrer"
              initial={{ opacity: 0, scale: 1.09 }}
              animate={{ opacity: 1, scale: 1.03 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.1, ease: 'easeInOut' },
                scale: { duration: 6.5, ease: 'easeOut' },
              }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-[#07131D] via-[#07131D]/45 to-[#07131D]/30 pointer-events-none" />
        </motion.div>

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-6"
          >
            <p className="text-xs sm:text-sm font-medium tracking-wider text-[#FDBA74]">
              {t.home.heroKicker}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.08] tracking-tight text-balance">
              {t.home.heroTitle}
            </h1>

            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
              {t.home.heroSubtitle}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => navigate('/destinations')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.actions.exploreLombok}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => navigate('/explore')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-sm text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Compass className="w-4 h-4" />
                <span>{t.actions.discoverDestinations}</span>
              </button>
            </div>
          </motion.div>

          {/* Bottom Hero Strip: Slide Selector + Scroll Indicator */}
          <div className="mt-10 sm:mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/15 pt-5 text-xs text-white/80">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Hero slideshow">
                {HERO_SLIDES.map((slide, idx) => {
                  const active = idx === heroIndex;
                  return (
                    <button
                      key={slide.slug}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={language === 'id' ? slide.labelId : slide.labelEn}
                      onClick={() => setHeroIndex(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        active ? 'w-8 bg-[#EA580C]' : 'w-3 bg-white/35 hover:bg-white/65'
                      }`}
                    />
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => navigate(`/destinations/${currentSlide.slug}`)}
                className="text-left hover:text-white transition-colors"
              >
                <span className="font-mono-tabular text-[#FDBA74] mr-2">0{heroIndex + 1}.</span>
                <span>{language === 'id' ? currentSlide.labelId : currentSlide.labelEn}</span>
              </button>
            </div>

            <a
              href="#featured-lombok"
              className="inline-flex items-center gap-2 hover:text-white transition-colors shrink-0"
            >
              <span>{t.home.scrollLabel}</span>
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. Featured Destination Split + 4-column Key Island Metrics Strip */}
      <section id="featured-lombok" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-10 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-wider text-[#0F766E] dark:text-[#14B8A6]">
                {t.home.featuredLabel}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0D2235] dark:text-white leading-tight text-balance">
                {t.home.featuredTitle}
              </h2>
              <p className="text-base text-[#4B6073] dark:text-[#9CB3C6] leading-relaxed">
                {t.home.featuredDesc}
              </p>
            </div>

            <div className="pt-4 border-t border-[#E5E0D5] dark:border-[#1E3A52] space-y-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={featuredCurrent.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-xs text-[#4B6073] dark:text-[#9CB3C6]">
                    {featuredCurrent.category} · {featuredCurrent.locationLabel[language]}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#0D2235] dark:text-white mt-1">
                    {featuredCurrent.name}
                  </h3>
                  <p className="text-sm text-[#4B6073] dark:text-[#9CB3C6] mt-2 leading-relaxed">
                    {featuredCurrent.shortDesc[language]}
                  </p>
                </motion.div>
              </AnimatePresence>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => navigate(`/destinations/${featuredCurrent.slug}`)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B3954] dark:bg-[#EA580C] text-white text-sm font-semibold hover:opacity-90 transition-opacity"
                  >
                    <span>{t.actions.exploreDetail}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/explore')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#E5E0D5] dark:border-[#1E3A52] text-[#0D2235] dark:text-white text-sm font-medium hover:bg-[#F2EFE9] dark:hover:bg-[#122738] transition-colors"
                  >
                    <MapPin className="w-4 h-4 text-[#EA580C]" />
                    <span>{t.nav.explore}</span>
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous spotlight"
                    onClick={() => setFeaturedIndex((prev) => (prev - 1 + featuredList.length) % featuredList.length)}
                    className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-[#E5E0D5] dark:border-[#1E3A52] hover:border-[#EA580C] text-[#0D2235] dark:text-white transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next spotlight"
                    onClick={() => setFeaturedIndex((prev) => (prev + 1) % featuredList.length)}
                    className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-[#E5E0D5] dark:border-[#1E3A52] hover:border-[#EA580C] text-[#0D2235] dark:text-white transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 relative min-h-[340px] lg:min-h-[480px] rounded-2xl overflow-hidden border border-[#E5E0D5] dark:border-[#1E3A52]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={featuredCurrent.id}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full min-h-[340px] lg:min-h-[480px]"
              >
                <VisualMedia
                  media={featuredCurrent.coverMedia}
                  alt={featuredCurrent.name}
                  imgClassName="lg:h-full object-cover"
                  priority
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Full-width 4-column island geography strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-[#E5E0D5] dark:border-[#1E3A52] rounded-2xl bg-[#F2EFE9]/60 dark:bg-[#0D1E2C] divide-y sm:divide-y-0 sm:divide-x divide-[#E5E0D5] dark:divide-[#1E3A52]">
          <div className="p-6">
            <p className="font-mono-tabular text-2xl sm:text-3xl font-semibold text-[#0D2235] dark:text-white">3.726 m</p>
            <p className="text-xs sm:text-sm text-[#4B6073] dark:text-[#9CB3C6] mt-1">
              {language === 'id' ? 'Puncak Gunung Rinjani (DPL)' : 'Mount Rinjani Summit Elevation'}
            </p>
          </div>
          <div className="p-6">
            <p className="font-mono-tabular text-2xl sm:text-3xl font-semibold text-[#0D2235] dark:text-white">12</p>
            <p className="text-xs sm:text-sm text-[#4B6073] dark:text-[#9CB3C6] mt-1">
              {language === 'id' ? 'Destinasi Ikonik Terkurasi' : 'Curated Signature Destinations'}
            </p>
          </div>
          <div className="p-6">
            <p className="font-mono-tabular text-2xl sm:text-3xl font-semibold text-[#0D2235] dark:text-white">4.725 km²</p>
            <p className="text-xs sm:text-sm text-[#4B6073] dark:text-[#9CB3C6] mt-1">
              {language === 'id' ? 'Luas Geografis Pulau Lombok' : 'Total Lombok Island Area'}
            </p>
          </div>
          <div className="p-6">
            <p className="font-mono-tabular text-2xl sm:text-3xl font-semibold text-[#0D2235] dark:text-white">25 Min</p>
            <p className="text-xs sm:text-sm text-[#4B6073] dark:text-[#9CB3C6] mt-1">
              {language === 'id' ? 'Bandara LOP ke Pesisir Mandalika' : 'Airport LOP to Mandalika Coast'}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Destinasi Populer */}
      <section className="py-16 lg:py-24 bg-[#F2EFE9]/70 dark:bg-[#0A1824] border-y border-[#E5E0D5] dark:border-[#1E3A52]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#EA580C] dark:text-[#F97316]">
                {t.home.popularLabel}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0D2235] dark:text-white text-balance">
                {t.home.popularTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#4B6073] dark:text-[#9CB3C6]">
                {t.home.popularSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/destinations')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B3954] dark:text-white hover:text-[#EA580C] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.actions.viewAll} (12)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {popularDestinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Kategori Wisata */}
      <section className="py-20 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="space-y-2 mb-10">
          <p className="text-xs font-semibold tracking-wider text-[#0F766E] dark:text-[#14B8A6]">
            {t.home.categoriesLabel}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0D2235] dark:text-white">
            {t.home.categoriesTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((cat, idx) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => navigate(`/destinations?category=${encodeURIComponent(cat.key)}`)}
              className={`group text-left p-6 rounded-2xl border border-[#E5E0D5] dark:border-[#1E3A52] bg-white dark:bg-[#0D1E2C] hover:border-[#EA580C] dark:hover:border-[#F97316] transition-colors flex flex-col justify-between gap-6 ${
                idx === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tabular text-xs text-[#4B6073] dark:text-[#9CB3C6]">
                  0{idx + 1}.
                </span>
                <ArrowRight className="w-4 h-4 text-[#4B6073] group-hover:text-[#EA580C] group-hover:translate-x-1 transition-all" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-[#0D2235] dark:text-white">
                  {language === 'id' ? cat.labelId : cat.labelEn}
                </h3>
                <p className="text-sm text-[#4B6073] dark:text-[#9CB3C6] mt-1">
                  {language === 'id' ? cat.descId : cat.descEn}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 5. Preview Budaya Lombok */}
      <section className="py-16 lg:py-24 bg-[#0B3954] text-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 min-h-[320px] lg:min-h-[440px] rounded-2xl overflow-hidden">
            <VisualMedia
              media={{ type: 'photo', src: LOMBOK_IMAGES.sasakSade }}
              alt="Desa Adat Sade dan penenun Songket Suku Sasak Lombok"
              imgClassName="lg:h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs font-semibold tracking-wider text-[#FDBA74]">
              {t.home.cultureLabel}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-balance">
              {t.home.cultureTitle}
            </h2>
            <p className="text-base text-white/85 leading-relaxed">
              {t.home.cultureDesc}
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/15 text-sm">
              <div>
                <p className="font-semibold text-white">Bale Tani & Lumbung</p>
                <p className="text-white/75 text-xs mt-1">
                  {language === 'id' ? 'Arsitektur bambu & alang-alang' : 'Vernacular bamboo & thatch'}
                </p>
              </div>
              <div>
                <p className="font-semibold text-white">Bau Nyale & Peresean</p>
                <p className="text-white/75 text-xs mt-1">
                  {language === 'id' ? 'Ritual pesisir & seni ksatria' : 'Coastal ritual & warrior art'}
                </p>
              </div>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('/culture')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors"
              >
                <span>{t.home.exploreCultureBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Galeri Foto Preview */}
      <section className="py-20 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#EA580C] dark:text-[#F97316]">
              {t.home.galleryLabel}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0D2235] dark:text-white">
              {t.home.galleryTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('/gallery')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B3954] dark:text-white hover:text-[#EA580C] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{t.nav.gallery}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {previewGallery.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate('/gallery')}
              className={`group relative overflow-hidden rounded-2xl border border-[#E5E0D5] dark:border-[#1E3A52] text-left ${
                idx === 0 ? 'md:col-span-2 md:row-span-2 min-h-[280px] md:min-h-[420px]' : 'aspect-[4/3]'
              }`}
            >
              <VisualMedia media={item.media} alt={item.title[language]} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-[11px] text-white/80">
                  {item.category} · {item.location}
                </p>
                <p className="font-display text-base sm:text-lg font-semibold leading-snug mt-0.5">
                  {item.title[language]}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 7. Reasons & Adjacent Traveler Testimonials */}
      <section className="py-20 lg:py-24 bg-[#F2EFE9]/70 dark:bg-[#0A1824] border-y border-[#E5E0D5] dark:border-[#1E3A52]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-16">
          <div>
            <div className="space-y-2 max-w-2xl mb-10">
              <p className="text-xs font-semibold tracking-wider text-[#0F766E] dark:text-[#14B8A6]">
                {t.home.reasonsLabel}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0D2235] dark:text-white text-balance">
                {t.home.reasonsTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {reasons.map((item) => (
                <div
                  key={item.num}
                  className="p-6 rounded-2xl bg-white dark:bg-[#0D1E2C] border border-[#E5E0D5] dark:border-[#1E3A52] space-y-3"
                >
                  <span className="font-mono-tabular text-sm font-semibold text-[#EA580C] dark:text-[#F97316]">
                    {item.num}.
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#0D2235] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4B6073] dark:text-[#9CB3C6] leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-10 border-t border-[#E5E0D5] dark:border-[#1E3A52]">
            <div className="space-y-2 max-w-2xl mb-10">
              <p className="text-xs font-semibold tracking-wider text-[#EA580C] dark:text-[#F97316]">
                {t.home.testimonialsLabel}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0D2235] dark:text-white">
                {t.home.testimonialsTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {testimonials.map((item) => (
                <blockquote
                  key={item.name}
                  className="p-6 rounded-2xl bg-white dark:bg-[#0D1E2C] border border-[#E5E0D5] dark:border-[#1E3A52] flex flex-col justify-between gap-6"
                >
                  <p className="text-sm text-[#0D2235] dark:text-[#F4F5F0] leading-relaxed">
                    “{item.quote}”
                  </p>
                  <footer className="pt-4 border-t border-[#E5E0D5]/70 dark:border-[#1E3A52]/70">
                    <p className="text-sm font-semibold text-[#0D2235] dark:text-white">{item.name}</p>
                    <p className="text-xs text-[#4B6073] dark:text-[#9CB3C6] mt-0.5">{item.role}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Final Conversion / Exploration CTA */}
      <section className="py-20 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="rounded-3xl bg-[#07131D] text-white p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 border border-[#1E3A52]">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-balance">
              {t.home.ctaTitle}
            </h2>
            <p className="text-base text-[#9CB3C6] leading-relaxed">
              {t.home.ctaDesc}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/explore')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <MapPin className="w-4 h-4" />
              <span>{t.home.ctaPrimary}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/destinations')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <span>{t.home.ctaSecondary}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
