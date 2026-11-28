import React from 'react';
import { ArrowRight, Heart, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { DESTINATIONS } from '../data/destinations';
import { VisualMedia } from './VisualMedia';

export const WishlistDrawer: React.FC = () => {
  const { isWishlistOpen, setIsWishlistOpen, favorites, toggleFavorite, navigate, t, language } = useApp();

  const savedDestinations = DESTINATIONS.filter((d) => favorites.includes(d.id));

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsWishlistOpen(false)}
            className="fixed inset-0 bg-[#07131D]/55 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label={t.wishlist.title}
            className="fixed inset-y-0 right-0 w-full max-w-md bg-[#FAFAF7] dark:bg-[#07131D] text-[#0D2235] dark:text-[#F4F5F0] border-l border-[#E5E0D5] dark:border-[#1E3A52] shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#E5E0D5] dark:border-[#1E3A52]">
              <div className="flex items-center gap-2.5">
                <Heart className="w-5 h-5 text-[#EA580C] fill-[#EA580C]" />
                <h2 className="font-display text-lg font-semibold">{t.wishlist.title}</h2>
                <span className="font-mono-tabular text-xs text-[#4B6073] dark:text-[#9CB3C6]">
                  ({savedDestinations.length})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsWishlistOpen(false)}
                aria-label={t.actions.close}
                className="h-10 w-10 inline-flex items-center justify-center rounded-lg hover:bg-[#F2EFE9] dark:hover:bg-[#122738]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {savedDestinations.length === 0 ? (
                <div className="py-16 text-center space-y-4">
                  <Heart className="w-10 h-10 mx-auto text-[#4B6073]/40 dark:text-[#9CB3C6]/40" />
                  <p className="text-sm text-[#4B6073] dark:text-[#9CB3C6] leading-relaxed max-w-xs mx-auto">
                    {t.wishlist.empty}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsWishlistOpen(false);
                      navigate('/destinations');
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B3954] dark:bg-[#EA580C] text-white text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    <span>{t.actions.discoverDestinations}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                savedDestinations.map((dest) => (
                  <div
                    key={dest.id}
                    className="flex gap-4 p-3 rounded-xl border border-[#E5E0D5] dark:border-[#1E3A52] bg-white dark:bg-[#0D1E2C]"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setIsWishlistOpen(false);
                        navigate(`/destinations/${dest.slug}`);
                      }}
                      className="w-24 h-20 rounded-lg overflow-hidden shrink-0"
                    >
                      <VisualMedia media={dest.coverMedia} alt={dest.name} zoomOnHover={false} />
                    </button>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <p className="text-[11px] text-[#4B6073] dark:text-[#9CB3C6]">
                          {dest.category} · {dest.region}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setIsWishlistOpen(false);
                            navigate(`/destinations/${dest.slug}`);
                          }}
                          className="text-sm font-semibold text-[#0D2235] dark:text-white hover:text-[#EA580C] transition-colors text-left truncate block w-full"
                        >
                          {dest.name}
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setIsWishlistOpen(false);
                            navigate(`/destinations/${dest.slug}`);
                          }}
                          className="text-xs font-medium text-[#0F766E] dark:text-[#14B8A6] hover:underline"
                        >
                          {t.actions.exploreDetail}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleFavorite(dest.id, dest.name)}
                          aria-label={`Remove ${dest.name}`}
                          className="p-1.5 rounded-md text-[#4B6073] hover:text-red-600 dark:text-[#9CB3C6] dark:hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {savedDestinations.length > 0 && (
              <div className="p-5 border-t border-[#E5E0D5] dark:border-[#1E3A52]">
                <button
                  type="button"
                  onClick={() => {
                    setIsWishlistOpen(false);
                    navigate('/explore');
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-[#0B3954] dark:bg-[#EA580C] text-white text-sm font-semibold hover:opacity-95 transition-opacity flex items-center justify-center gap-2"
                >
                  <span>{language === 'id' ? 'Lihat Semua di Peta Interaktif' : 'View All on Interactive Map'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
