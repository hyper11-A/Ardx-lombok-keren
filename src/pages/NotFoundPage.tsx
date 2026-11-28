import React from 'react';
import { ArrowLeft, Compass } from 'lucide-react';
import { useApp, useSeoMeta } from '../context/AppContext';

export const NotFoundPage: React.FC = () => {
  const { t, navigate } = useApp();
  useSeoMeta('404 — Page Not Found', t.notFound.desc);

  return (
    <div className="min-h-[75vh] pt-28 pb-20 flex items-center justify-center px-4 sm:px-6">
      <div className="max-w-lg text-center space-y-6">
        <p className="font-mono-tabular text-sm font-semibold text-[#EA580C]">404</p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#0D2235] dark:text-white text-balance">
          {t.notFound.title}
        </h1>
        <p className="text-base text-[#4B6073] dark:text-[#9CB3C6] leading-relaxed">
          {t.notFound.desc}
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0B3954] dark:bg-[#EA580C] text-white text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.notFound.backHome}</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/explore')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#E5E0D5] dark:border-[#1E3A52] text-[#0D2235] dark:text-white text-sm font-medium hover:bg-[#F2EFE9] dark:hover:bg-[#122738] transition-colors"
          >
            <Compass className="w-4 h-4 text-[#0F766E] dark:text-[#14B8A6]" />
            <span>{t.notFound.openMap}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
