import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, MapPin, Search, Utensils, Compass, Landmark, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { DESTINATIONS } from '../data/destinations';
import { CULINARY_ITEMS } from '../data/culinary';
import { ACTIVITIES } from '../data/activities';
import { CULTURE_TOPICS } from '../data/culture';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, language, t, navigate } = useApp();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) setIsSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen, setIsSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        destinations: DESTINATIONS.slice(0, 4),
        culinary: CULINARY_ITEMS.slice(0, 2),
        activities: ACTIVITIES.slice(0, 2),
        culture: CULTURE_TOPICS.slice(0, 2),
      };
    }
    return {
      destinations: DESTINATIONS.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.region.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q) ||
          d.shortDesc[language].toLowerCase().includes(q)
      ).slice(0, 5),
      culinary: CULINARY_ITEMS.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.origin.toLowerCase().includes(q) ||
          c.description[language].toLowerCase().includes(q)
      ).slice(0, 3),
      activities: ACTIVITIES.filter(
        (a) =>
          a.title[language].toLowerCase().includes(q) ||
          a.locations.some((loc) => loc.toLowerCase().includes(q)) ||
          a.description[language].toLowerCase().includes(q)
      ).slice(0, 3),
      culture: CULTURE_TOPICS.filter(
        (cu) =>
          cu.title[language].toLowerCase().includes(q) ||
          cu.summary[language].toLowerCase().includes(q)
      ).slice(0, 3),
    };
  }, [query, language]);

  const handleGo = (path: string) => {
    setIsSearchOpen(false);
    navigate(path);
  };

  const totalCount =
    results.destinations.length +
    results.culinary.length +
    results.activities.length +
    results.culture.length;

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSearchOpen(false)}
            className="fixed inset-0 bg-[#07131D]/65 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Global search"
            className="relative w-full max-w-2xl bg-[#FAFAF7] dark:bg-[#0D1E2C] border border-[#E5E0D5] dark:border-[#1E3A52] rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E5E0D5] dark:border-[#1E3A52]">
              <Search className="w-5 h-5 text-[#4B6073] dark:text-[#9CB3C6] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.actions.searchPlaceholder}
                className="w-full bg-transparent text-sm sm:text-base text-[#0D2235] dark:text-white placeholder:text-[#4B6073]/70 dark:placeholder:text-[#9CB3C6]/60 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                aria-label={t.actions.close}
                className="h-9 w-9 inline-flex items-center justify-center rounded-lg text-[#4B6073] dark:text-[#9CB3C6] hover:bg-[#F2EFE9] dark:hover:bg-[#122738]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto p-5 space-y-6">
              {totalCount === 0 && (
                <p className="text-sm text-center text-[#4B6073] dark:text-[#9CB3C6] py-8">
                  {language === 'id'
                    ? `Tidak ada hasil untuk "${query}". Coba kata kunci seperti Rinjani, Mandalika, Gili, atau Taliwang.`
                    : `No results found for "${query}". Try Rinjani, Mandalika, Gili, or Taliwang.`}
                </p>
              )}

              {results.destinations.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-[#4B6073] dark:text-[#9CB3C6] mb-2">
                    {t.nav.destinations}
                  </p>
                  <div className="space-y-1">
                    {results.destinations.map((dest) => (
                      <button
                        key={dest.id}
                        type="button"
                        onClick={() => handleGo(`/destinations/${dest.slug}`)}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-[#F2EFE9] dark:hover:bg-[#122738] transition-colors group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <MapPin className="w-4 h-4 text-[#EA580C] shrink-0" />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#0D2235] dark:text-white truncate">
                              {dest.name}
                            </p>
                            <p className="text-xs text-[#4B6073] dark:text-[#9CB3C6] truncate">
                              {dest.category} · {dest.region}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#4B6073] group-hover:translate-x-0.5 transition-transform shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.culinary.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-[#4B6073] dark:text-[#9CB3C6] mb-2">
                    {t.nav.culinary}
                  </p>
                  <div className="space-y-1">
                    {results.culinary.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleGo('/culinary')}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-[#F2EFE9] dark:hover:bg-[#122738] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <Utensils className="w-4 h-4 text-[#0F766E] dark:text-[#14B8A6] shrink-0" />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#0D2235] dark:text-white truncate">
                              {item.name}
                            </p>
                            <p className="text-xs text-[#4B6073] dark:text-[#9CB3C6] truncate">
                              {item.category} · {item.origin}
                            </p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.activities.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-[#4B6073] dark:text-[#9CB3C6] mb-2">
                    {t.nav.activities}
                  </p>
                  <div className="space-y-1">
                    {results.activities.map((act) => (
                      <button
                        key={act.id}
                        type="button"
                        onClick={() => handleGo('/activities')}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-[#F2EFE9] dark:hover:bg-[#122738] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <Compass className="w-4 h-4 text-[#0B3954] dark:text-[#38BDF8] shrink-0" />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#0D2235] dark:text-white truncate">
                              {act.title[language]}
                            </p>
                            <p className="text-xs text-[#4B6073] dark:text-[#9CB3C6] truncate">
                              {act.difficulty} · {act.locations[0]}
                            </p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.culture.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-[#4B6073] dark:text-[#9CB3C6] mb-2">
                    {t.nav.culture}
                  </p>
                  <div className="space-y-1">
                    {results.culture.map((cu) => (
                      <button
                        key={cu.id}
                        type="button"
                        onClick={() => handleGo('/culture')}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-[#F2EFE9] dark:hover:bg-[#122738] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <Landmark className="w-4 h-4 text-[#EA580C] shrink-0" />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#0D2235] dark:text-white truncate">
                              {cu.title[language]}
                            </p>
                            <p className="text-xs text-[#4B6073] dark:text-[#9CB3C6] truncate">
                              {cu.location}
                            </p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
