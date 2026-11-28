import React, { useEffect, useMemo, useState } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import { useApp, useSeoMeta } from '../context/AppContext';
import { DESTINATIONS } from '../data/destinations';
import { DestinationCategory, LombokRegion } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';
import { DestinationCard } from '../components/DestinationCard';

const CATEGORY_LIST: ('Semua' | DestinationCategory)[] = [
  'Semua',
  'Pantai',
  'Gunung',
  'Air Terjun',
  'Gili & Pulau',
  'Budaya',
  'Hidden Gems',
  'Petualangan',
];

const REGION_LIST: ('Semua' | LombokRegion)[] = [
  'Semua',
  'Lombok Tengah',
  'Lombok Utara',
  'Lombok Timur',
  'Lombok Barat',
];

type SortOption = 'featured' | 'alpha' | 'rating' | 'saved';

export const DestinationsPage: React.FC = () => {
  const { t, language, searchParams, favorites, isFavorite } = useApp();

  useSeoMeta(t.destinations.title, t.destinations.subtitle);

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'Semua' | DestinationCategory>('Semua');
  const [region, setRegion] = useState<'Semua' | LombokRegion>('Semua');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  useEffect(() => {
    const paramCat = searchParams.get('category') as DestinationCategory | null;
    const paramReg = searchParams.get('region') as LombokRegion | null;
    if (paramCat && CATEGORY_LIST.includes(paramCat)) setCategory(paramCat);
    if (paramReg && REGION_LIST.includes(paramReg)) setRegion(paramReg);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = DESTINATIONS.filter((dest) => {
      const matchesCat = category === 'Semua' || dest.category === category;
      const matchesReg = region === 'Semua' || dest.region === region;
      const matchesQuery =
        !q ||
        dest.name.toLowerCase().includes(q) ||
        dest.region.toLowerCase().includes(q) ||
        dest.locationLabel[language].toLowerCase().includes(q) ||
        dest.shortDesc[language].toLowerCase().includes(q);
      return matchesCat && matchesReg && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'alpha') return a.name.localeCompare(b.name);
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'saved') {
        const aFav = isFavorite(a.id) ? 1 : 0;
        const bFav = isFavorite(b.id) ? 1 : 0;
        if (bFav !== aFav) return bFav - aFav;
      }
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [query, category, region, sortBy, language, favorites, isFavorite]);

  const resetAll = () => {
    setQuery('');
    setCategory('Semua');
    setRegion('Semua');
    setSortBy('featured');
  };

  return (
    <div className="pt-24 pb-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
      <Breadcrumb items={[{ label: t.nav.home, path: '/' }, { label: t.nav.destinations }]} />

      <header className="mt-6 mb-10 max-w-3xl space-y-3">
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#0D2235] dark:text-white leading-tight text-balance">
          {t.destinations.title}
        </h1>
        <p className="text-base text-[#4B6073] dark:text-[#9CB3C6] leading-relaxed">
          {t.destinations.subtitle}
        </p>
      </header>

      {/* Search, Region, Sort Toolbar */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#F2EFE9]/80 dark:bg-[#0D1E2C] border border-[#E5E0D5] dark:border-[#1E3A52] space-y-4 mb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-[#4B6073] dark:text-[#9CB3C6] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.destinations.searchPlaceholder}
              aria-label={t.destinations.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#07131D] border border-[#E5E0D5] dark:border-[#1E3A52] text-sm text-[#0D2235] dark:text-white focus:outline-none focus:border-[#EA580C]"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value as 'Semua' | LombokRegion)}
              aria-label={t.destinations.allRegions}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#07131D] border border-[#E5E0D5] dark:border-[#1E3A52] text-sm text-[#0D2235] dark:text-white focus:outline-none focus:border-[#EA580C]"
            >
              {REGION_LIST.map((reg) => (
                <option key={reg} value={reg}>
                  {reg === 'Semua' ? t.destinations.allRegions : reg}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort destinations"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#07131D] border border-[#E5E0D5] dark:border-[#1E3A52] text-sm text-[#0D2235] dark:text-white focus:outline-none focus:border-[#EA580C]"
            >
              <option value="featured">{t.destinations.sortPopular}</option>
              <option value="alpha">{t.destinations.sortAlpha}</option>
              <option value="rating">{t.destinations.sortRating}</option>
              <option value="saved">{t.destinations.sortSaved}</option>
            </select>
          </div>
        </div>

        {/* Category segmented buttons */}
        <div className="flex items-center justify-between flex-wrap gap-3 pt-1">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Destination category filter">
            {CATEGORY_LIST.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0B3954] dark:bg-[#EA580C] text-white'
                      : 'bg-white dark:bg-[#07131D] text-[#4B6073] dark:text-[#9CB3C6] border border-[#E5E0D5] dark:border-[#1E3A52] hover:text-[#0D2235] dark:hover:text-white'
                  }`}
                >
                  {cat === 'Semua' ? t.destinations.allCategories : cat}
                </button>
              );
            })}
          </div>

          <p className="font-mono-tabular text-xs text-[#4B6073] dark:text-[#9CB3C6]">
            {filtered.length} {t.destinations.resultsCount}
          </p>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="py-20 text-center rounded-2xl border border-[#E5E0D5] dark:border-[#1E3A52] bg-white dark:bg-[#0D1E2C] space-y-4 px-6">
          <h2 className="font-display text-2xl font-semibold text-[#0D2235] dark:text-white">
            {t.destinations.emptyTitle}
          </h2>
          <p className="text-sm text-[#4B6073] dark:text-[#9CB3C6] max-w-md mx-auto">
            {t.destinations.emptyDesc}
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B3954] dark:bg-[#EA580C] text-white text-sm font-semibold"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t.actions.resetFilters}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filtered.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      )}
    </div>
  );
};
