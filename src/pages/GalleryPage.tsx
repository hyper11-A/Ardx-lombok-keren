import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Share2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp, useSeoMeta } from '../context/AppContext';
import { GALLERY_ITEMS } from '../data/gallery';
import { GalleryCategory } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';
import { VisualMedia } from '../components/VisualMedia';

const GALLERY_CATEGORIES: ('All' | GalleryCategory)[] = [
  'All',
  'Beaches',
  'Mountains',
  'Culture',
  'Sunset',
  'Adventure',
  'Local Life',
];

export const GalleryPage: React.FC = () => {
  const { language, t, navigate, addToast } = useApp();
  useSeoMeta(t.gallery.title, t.gallery.subtitle);

  const [category, setCategory] = useState<'All' | GalleryCategory>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    return category === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);
  }, [category]);

  const activeItem = activeIndex !== null ? filtered[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      if (e.key === 'ArrowLeft')
        setActiveIndex((prev) => (prev === null ? null : (prev - 1 + filtered.length) % filtered.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, filtered.length]);

  const handleShare = async (title: string) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${title} — ARDX LOMBOK KEREN`,
          url: window.location.href,
        });
        return;
      } catch {
        // fallback
      }
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // ignore
    }
    addToast(t.toasts.linkCopied, 'success');
  };

  return (
    <div className="pt-24 pb-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
      <Breadcrumb items={[{ label: t.nav.home, path: '/' }, { label: t.nav.gallery }]} />

      <header className="mt-6 mb-10 max-w-3xl space-y-3">
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#0D2235] dark:text-white leading-tight text-balance">
          {t.gallery.title}
        </h1>
        <p className="text-base text-[#4B6073] dark:text-[#9CB3C6] leading-relaxed">
          {t.gallery.subtitle}
        </p>
      </header>

      {/* Category Filter Tabs */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Gallery category filter">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setActiveIndex(null);
              }}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                category === cat
                  ? 'bg-[#0B3954] dark:bg-[#EA580C] text-white'
                  : 'bg-white dark:bg-[#0D1E2C] text-[#4B6073] dark:text-[#9CB3C6] border border-[#E5E0D5] dark:border-[#1E3A52] hover:text-[#0D2235] dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <span className="font-mono-tabular text-xs text-[#4B6073] dark:text-[#9CB3C6]">
          {filtered.length} frames
        </span>
      </div>

      {/* Responsive Masonry Layout */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {filtered.map((item, idx) => {
          const aspectClass =
            item.aspect === 'tall'
              ? 'aspect-[3/4]'
              : item.aspect === 'wide'
              ? 'aspect-[16/10]'
              : 'aspect-square';

          return (
            <figure
              key={item.id}
              className="break-inside-avoid group relative rounded-2xl overflow-hidden border border-[#E5E0D5] dark:border-[#1E3A52] bg-white dark:bg-[#0D1E2C]"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`block w-full ${aspectClass} overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-[#EA580C]`}
                aria-label={item.title[language]}
              >
                <VisualMedia media={item.media} alt={item.title[language]} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07131D]/85 via-[#07131D]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
                  <p className="text-[11px] text-white/80">
                    {item.category} · {item.location}
                  </p>
                  <p className="font-display text-lg font-semibold leading-snug mt-1">
                    {item.title[language]}
                  </p>
                  <p className="text-xs text-white/80 mt-1 line-clamp-2">{item.caption[language]}</p>
                </div>
              </button>

              <figcaption className="p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0D2235] dark:text-white truncate">
                    {item.title[language]}
                  </p>
                  <p className="text-xs text-[#4B6073] dark:text-[#9CB3C6] truncate">
                    {item.location}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleShare(item.title[language])}
                  aria-label={t.gallery.shareCaption}
                  className="h-9 w-9 inline-flex items-center justify-center rounded-lg text-[#4B6073] dark:text-[#9CB3C6] hover:bg-[#F2EFE9] dark:hover:bg-[#122738] shrink-0"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {/* Fullscreen Lightbox Viewer */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#050C12]/95 text-white flex flex-col justify-between p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title[language]}
          >
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono-tabular text-xs text-white/70">
                  {activeIndex + 1} / {filtered.length} · {activeItem.photographerNote}
                </p>
                <h2 className="font-display text-lg sm:text-xl font-semibold truncate">
                  {activeItem.title[language]}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleShare(activeItem.title[language])}
                  className="h-10 px-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center gap-2"
                >
                  <Share2 className="w-4 h-4" />
                  <span className="hidden sm:inline">{t.actions.shareDestination}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label={t.actions.close}
                  className="h-10 w-10 rounded-xl bg-white/10 hover:bg-white/20 inline-flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length)}
                aria-label="Previous image"
                className="absolute left-0 sm:left-2 z-10 h-11 w-11 rounded-full bg-black/50 hover:bg-black/80 border border-white/20 inline-flex items-center justify-center"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="w-full max-w-5xl h-full max-h-[70vh] rounded-2xl overflow-hidden border border-white/15">
                <VisualMedia media={activeItem.media} alt={activeItem.title[language]} zoomOnHover={false} />
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % filtered.length)}
                aria-label="Next image"
                className="absolute right-0 sm:right-2 z-10 h-11 w-11 rounded-full bg-black/50 hover:bg-black/80 border border-white/20 inline-flex items-center justify-center"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/15 pt-4">
              <p className="text-sm text-white/85 max-w-2xl">{activeItem.caption[language]}</p>
              {activeItem.destinationSlug && (
                <button
                  type="button"
                  onClick={() => {
                    const slug = activeItem.destinationSlug!;
                    setActiveIndex(null);
                    navigate(`/destinations/${slug}`);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0"
                >
                  <span>{t.actions.exploreDetail}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
