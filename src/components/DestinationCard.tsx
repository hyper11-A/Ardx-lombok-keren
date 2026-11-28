import React from 'react';
import { ArrowRight, Heart } from 'lucide-react';
import { Destination } from '../types';
import { useApp } from '../context/AppContext';
import { VisualMedia } from './VisualMedia';

interface DestinationCardProps {
  destination: Destination;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({ destination }) => {
  const { language, t, navigate, isFavorite, toggleFavorite } = useApp();
  const saved = isFavorite(destination.id);

  return (
    <article className="group flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-[#0D1E2C] border border-[#E5E0D5] dark:border-[#1E3A52] transition-colors hover:border-[#0B3954]/40 dark:hover:border-[#38BDF8]/40">
      <div className="relative aspect-[4/3] overflow-hidden">
        <button
          type="button"
          onClick={() => navigate(`/destinations/${destination.slug}`)}
          className="block w-full h-full text-left focus-visible:outline-2 focus-visible:outline-[#EA580C]"
          aria-label={destination.name}
        >
          <VisualMedia media={destination.coverMedia} alt={destination.name} />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(destination.id, destination.name);
          }}
          aria-label={saved ? t.actions.savedFavorite : t.actions.saveFavorite}
          className="absolute top-3 right-3 h-10 w-10 inline-flex items-center justify-center rounded-xl bg-[#07131D]/55 hover:bg-[#07131D]/80 text-white backdrop-blur-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#EA580C]"
        >
          <Heart className={`w-4 h-4 ${saved ? 'fill-[#F97316] text-[#F97316]' : 'text-white'}`} />
        </button>
      </div>

      <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          {/* Quiet unboxed metadata line with typographic separators */}
          <p className="text-xs text-[#4B6073] dark:text-[#9CB3C6]">
            <span>{destination.category}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{destination.locationLabel[language]}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span className="font-mono-tabular">{destination.rating.toFixed(1)}</span>
          </p>

          <h3 className="font-display text-xl font-semibold text-[#0D2235] dark:text-white leading-snug">
            <button
              type="button"
              onClick={() => navigate(`/destinations/${destination.slug}`)}
              className="text-left hover:text-[#EA580C] dark:hover:text-[#F97316] transition-colors"
            >
              {destination.name}
            </button>
          </h3>

          <p className="text-sm text-[#4B6073] dark:text-[#9CB3C6] leading-relaxed line-clamp-2">
            {destination.shortDesc[language]}
          </p>
        </div>

        <div className="pt-3 border-t border-[#E5E0D5]/70 dark:border-[#1E3A52]/70 flex items-center justify-between gap-3">
          <span className="font-mono-tabular text-xs text-[#4B6073] dark:text-[#9CB3C6]">
            {destination.duration[language]}
          </span>
          <button
            type="button"
            onClick={() => navigate(`/destinations/${destination.slug}`)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B3954] dark:text-[#F97316] hover:text-[#EA580C] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{t.actions.exploreDetail}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
};
