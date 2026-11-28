import React, { useMemo, useState } from 'react';
import { ExternalLink, Flame, MapPin, RotateCcw, Search } from 'lucide-react';
import { useApp, useSeoMeta } from '../context/AppContext';
import { CULINARY_ITEMS } from '../data/culinary';
import { CulinaryCategory, SpiceLevel } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';
import { VisualMedia } from '../components/VisualMedia';

const CATEGORIES: ('Semua' | CulinaryCategory)[] = [
  'Semua',
  'Hidangan Utama',
  'Sate & Bakar',
  'Sambal & Sayur',
  'Kue & Tradisional',
];

export const CulinaryPage: React.FC = () => {
  const { language, t } = useApp();
  useSeoMeta(t.culinary.title, t.culinary.subtitle);

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'Semua' | CulinaryCategory>('Semua');
  const [spiceFilter, setSpiceFilter] = useState<'all' | SpiceLevel>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CULINARY_ITEMS.filter((item) => {
      const catMatch = category === 'Semua' || item.category === category;
      const spiceMatch = spiceFilter === 'all' || item.spiceLevel === spiceFilter;
      const qMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.origin.toLowerCase().includes(q) ||
        item.description[language].toLowerCase().includes(q);
      return catMatch && spiceMatch && qMatch;
    });
  }, [query, category, spiceFilter, language]);

  return (
    <div className="pt-24 pb-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
      <Breadcrumb items={[{ label: t.nav.home, path: '/' }, { label: t.nav.culinary }]} />

      <header className="mt-6 mb-10 max-w-3xl space-y-3">
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#0D2235] dark:text-white leading-tight text-balance">
          {t.culinary.title}
        </h1>
        <p className="text-base text-[#4B6073] dark:text-[#9CB3C6] leading-relaxed">
          {t.culinary.subtitle}
        </p>
      </header>

      {/* Filter Toolbar */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#F2EFE9]/80 dark:bg-[#0D1E2C] border border-[#E5E0D5] dark:border-[#1E3A52] space-y-4 mb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-8 relative">
            <Search className="w-4 h-4 text-[#4B6073] dark:text-[#9CB3C6] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.culinary.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#07131D] border border-[#E5E0D5] dark:border-[#1E3A52] text-sm text-[#0D2235] dark:text-white focus:outline-none focus:border-[#EA580C]"
            />
          </div>

          <div className="md:col-span-4">
            <select
              value={spiceFilter}
              onChange={(e) => {
                const v = e.target.value;
                setSpiceFilter(v === 'all' ? 'all' : (Number(v) as SpiceLevel));
              }}
              aria-label={t.culinary.spiceLabel}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#07131D] border border-[#E5E0D5] dark:border-[#1E3A52] text-sm text-[#0D2235] dark:text-white focus:outline-none focus:border-[#EA580C]"
            >
              <option value="all">{t.culinary.spiceLabel}: {language === 'id' ? 'Semua' : 'All'}</option>
              <option value="1">{t.culinary.spiceLevels[1]}</option>
              <option value="2">{t.culinary.spiceLevels[2]}</option>
              <option value="3">{t.culinary.spiceLevels[3]}</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Culinary categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                category === cat
                  ? 'bg-[#0B3954] dark:bg-[#EA580C] text-white'
                  : 'bg-white dark:bg-[#07131D] text-[#4B6073] dark:text-[#9CB3C6] border border-[#E5E0D5] dark:border-[#1E3A52] hover:text-[#0D2235] dark:hover:text-white'
              }`}
            >
              {cat === 'Semua' ? (language === 'id' ? 'Semua Kategori' : 'All Categories') : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Dish Grid */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center rounded-2xl border border-[#E5E0D5] dark:border-[#1E3A52] bg-white dark:bg-[#0D1E2C] space-y-4">
          <p className="text-base font-semibold text-[#0D2235] dark:text-white">
            {language === 'id' ? 'Kuliner tidak ditemukan' : 'No culinary items match your filter'}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('Semua');
              setSpiceFilter('all');
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B3954] dark:bg-[#EA580C] text-white text-xs font-semibold"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.actions.resetFilters}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filtered.map((dish) => (
            <article
              key={dish.id}
              className="group rounded-2xl overflow-hidden bg-white dark:bg-[#0D1E2C] border border-[#E5E0D5] dark:border-[#1E3A52] flex flex-col sm:flex-row"
            >
              <div className="sm:w-56 md:w-64 aspect-[4/3] sm:aspect-auto shrink-0 overflow-hidden">
                <VisualMedia media={dish.media} alt={dish.name} imgClassName="sm:h-full object-cover" />
              </div>

              <div className="flex-1 p-6 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#4B6073] dark:text-[#9CB3C6]">
                    <span>
                      {dish.category} · {dish.origin}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl font-bold text-[#0D2235] dark:text-white">
                    {dish.name}
                  </h2>

                  <div className="flex items-center gap-2 text-xs font-semibold text-[#EA580C] dark:text-[#F97316]">
                    <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                      {[1, 2, 3].map((lvl) => (
                        <Flame
                          key={lvl}
                          className={`w-3.5 h-3.5 ${
                            lvl <= dish.spiceLevel ? 'fill-[#EA580C] text-[#EA580C]' : 'text-[#E5E0D5] dark:text-[#1E3A52]'
                          }`}
                        />
                      ))}
                    </span>
                    <span>{t.culinary.spiceLevels[dish.spiceLevel]}</span>
                  </div>

                  <p className="text-sm text-[#4B6073] dark:text-[#9CB3C6] leading-relaxed">
                    {dish.description[language]}
                  </p>

                  <p className="text-xs text-[#0F766E] dark:text-[#14B8A6]">
                    <span className="font-semibold">{t.culinary.pairingLabel}: </span>
                    {dish.pairingNote[language]}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E5E0D5] dark:border-[#1E3A52] space-y-2">
                  <p className="text-xs font-semibold text-[#0D2235] dark:text-white">
                    {t.culinary.recommendedLabel}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {dish.recommendedPlaces.map((place) => (
                      <a
                        key={place.name}
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.name + ' Lombok')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-[#0B3954] dark:text-[#38BDF8] hover:underline"
                      >
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          {place.name} ({place.area})
                        </span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
