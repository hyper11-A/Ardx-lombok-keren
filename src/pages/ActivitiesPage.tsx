import React, { useMemo, useState } from 'react';
import { ArrowRight, Calendar, Clock, MapPin, RotateCcw, Search } from 'lucide-react';
import { useApp, useSeoMeta } from '../context/AppContext';
import { ACTIVITIES } from '../data/activities';
import { ActivityDifficulty } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';
import { VisualMedia } from '../components/VisualMedia';

const DIFFICULTIES: ('Semua' | ActivityDifficulty)[] = ['Semua', 'Santai', 'Menengah', 'Menantang'];

export const ActivitiesPage: React.FC = () => {
  const { language, t, navigate } = useApp();
  useSeoMeta(t.activities.title, t.activities.subtitle);

  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState<'Semua' | ActivityDifficulty>('Semua');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ACTIVITIES.filter((act) => {
      const diffMatch = difficulty === 'Semua' || act.difficulty === difficulty;
      const qMatch =
        !q ||
        act.title[language].toLowerCase().includes(q) ||
        act.locations.some((loc) => loc.toLowerCase().includes(q)) ||
        act.description[language].toLowerCase().includes(q);
      return diffMatch && qMatch;
    });
  }, [query, difficulty, language]);

  return (
    <div className="pt-24 pb-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
      <Breadcrumb items={[{ label: t.nav.home, path: '/' }, { label: t.nav.activities }]} />

      <header className="mt-6 mb-10 max-w-3xl space-y-3">
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#0D2235] dark:text-white leading-tight text-balance">
          {t.activities.title}
        </h1>
        <p className="text-base text-[#4B6073] dark:text-[#9CB3C6] leading-relaxed">
          {t.activities.subtitle}
        </p>
      </header>

      {/* Search & Difficulty Controls */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#F2EFE9]/80 dark:bg-[#0D1E2C] border border-[#E5E0D5] dark:border-[#1E3A52] flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#4B6073] dark:text-[#9CB3C6] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.activities.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#07131D] border border-[#E5E0D5] dark:border-[#1E3A52] text-sm text-[#0D2235] dark:text-white focus:outline-none focus:border-[#EA580C]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Difficulty filter">
          {DIFFICULTIES.map((diff) => (
            <button
              key={diff}
              type="button"
              onClick={() => setDifficulty(diff)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                difficulty === diff
                  ? 'bg-[#0B3954] dark:bg-[#EA580C] text-white'
                  : 'bg-white dark:bg-[#07131D] text-[#4B6073] dark:text-[#9CB3C6] border border-[#E5E0D5] dark:border-[#1E3A52] hover:text-[#0D2235] dark:hover:text-white'
              }`}
            >
              {diff === 'Semua' ? (language === 'id' ? 'Semua Tingkat' : 'All Levels') : diff}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-16 text-center rounded-2xl border border-[#E5E0D5] dark:border-[#1E3A52] bg-white dark:bg-[#0D1E2C] space-y-4">
          <p className="text-base font-semibold text-[#0D2235] dark:text-white">
            {language === 'id' ? 'Aktivitas tidak ditemukan' : 'No matching activities'}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setDifficulty('Semua');
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B3954] dark:bg-[#EA580C] text-white text-xs font-semibold"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.actions.resetFilters}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((act) => (
            <article
              key={act.id}
              className="group rounded-2xl overflow-hidden bg-white dark:bg-[#0D1E2C] border border-[#E5E0D5] dark:border-[#1E3A52] flex flex-col"
            >
              <div className="aspect-[16/9] overflow-hidden">
                <VisualMedia media={act.media} alt={act.title[language]} />
              </div>

              <div className="flex-1 p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <p className="text-xs text-[#4B6073] dark:text-[#9CB3C6]">
                    <span className="font-semibold text-[#EA580C] dark:text-[#F97316]">
                      {t.activities.difficultyLabel}: {act.difficulty}
                    </span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{act.locations.join(' / ')}</span>
                  </p>

                  <h2 className="font-display text-2xl font-bold text-[#0D2235] dark:text-white">
                    {act.title[language]}
                  </h2>

                  <p className="text-sm text-[#4B6073] dark:text-[#9CB3C6] leading-relaxed">
                    {act.description[language]}
                  </p>

                  <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-[#0D2235] dark:text-[#F4F5F0]">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#14B8A6] shrink-0" />
                      <span>{act.duration[language]}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[#EA580C] shrink-0" />
                      <span>{act.bestSeason[language]}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#E5E0D5]/70 dark:border-[#1E3A52]/70 space-y-1.5">
                    <p className="text-xs font-semibold text-[#0D2235] dark:text-white">
                      {t.activities.tipsLabel}
                    </p>
                    <ul className="space-y-1">
                      {act.tips.map((tip, idx) => (
                        <li key={idx} className="text-xs text-[#4B6073] dark:text-[#9CB3C6] leading-relaxed">
                          · {tip[language]}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E5E0D5] dark:border-[#1E3A52] flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#4B6073] dark:text-[#9CB3C6]">
                    <MapPin className="w-3.5 h-3.5 text-[#EA580C]" />
                    <span>{act.locations[0]}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate(`/destinations/${act.relatedDestinationSlug}`)}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0B3954] dark:text-[#F97316] hover:underline"
                  >
                    <span>{t.activities.viewSpot}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
