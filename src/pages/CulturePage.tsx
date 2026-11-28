import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useApp, useSeoMeta } from '../context/AppContext';
import { CULTURE_TOPICS } from '../data/culture';
import { Breadcrumb } from '../components/Breadcrumb';
import { VisualMedia } from '../components/VisualMedia';

export const CulturePage: React.FC = () => {
  const { language, t, navigate } = useApp();
  useSeoMeta(t.culture.title, t.culture.subtitle);

  const etiquetteItems = [
    {
      title: language === 'id' ? 'Berbusana Sopan di Desa Adat' : 'Modest Attire in Traditional Villages',
      desc:
        language === 'id'
          ? 'Kenakan pakaian yang menutup bahu dan lutut saat memasuki kawasan Desa Sade, Ende, maupun situs Masjid Kuno Bayan.'
          : 'Wear clothing covering shoulders and knees when entering Sade, Ende, or the historic Bayan Beleq mosque compound.',
    },
    {
      title: language === 'id' ? 'Izin Sebelum Memotret Warga' : 'Ask Before Photographing Residents',
      desc:
        language === 'id'
          ? 'Masyarakat Sasak sangat ramah, namun selalu sapa dengan senyum dan minta izin sebelum mengambil potret jarak dekat.'
          : 'Sasak elders and weavers are welcoming; a warm greeting and polite request before close-up portraits is deeply appreciated.',
    },
    {
      title: language === 'id' ? 'Dukung Pengrajin Lokal Secara Langsung' : 'Support Artisans Directly',
      desc:
        language === 'id'
          ? 'Membeli tenun Songket atau gerabah Banyumulek langsung dari pembuatnya membantu menjaga keberlanjutan ekonomi adat.'
          : 'Purchasing handwoven Songket or clay pottery directly from village artisans sustains generational craft guilds.',
    },
  ];

  return (
    <div className="pt-24 pb-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
      <Breadcrumb items={[{ label: t.nav.home, path: '/' }, { label: t.nav.culture }]} />

      <header className="mt-6 mb-12 max-w-3xl space-y-4">
        <p className="text-xs font-semibold tracking-wider text-[#EA580C] dark:text-[#F97316]">
          {language === 'id' ? 'Warisan Budaya Lombok' : 'Sasak Cultural Monograph'}
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#0D2235] dark:text-white leading-tight text-balance">
          {t.culture.title}
        </h1>
        <p className="text-base sm:text-lg text-[#4B6073] dark:text-[#9CB3C6] leading-relaxed">
          {t.culture.subtitle}
        </p>
      </header>

      {/* Quick Chapter Index */}
      <div className="mb-14 pb-6 border-b border-[#E5E0D5] dark:border-[#1E3A52] flex flex-wrap gap-2">
        {CULTURE_TOPICS.map((topic) => (
          <a
            key={topic.id}
            href={`#${topic.id}`}
            className="px-3.5 py-2 rounded-lg bg-[#F2EFE9]/80 dark:bg-[#0D1E2C] border border-[#E5E0D5] dark:border-[#1E3A52] text-xs font-medium text-[#0D2235] dark:text-[#F4F5F0] hover:border-[#EA580C] transition-colors"
          >
            <span className="font-mono-tabular text-[#EA580C] mr-1.5">{topic.number}.</span>
            {topic.title[language].split('—')[0].trim()}
          </a>
        ))}
      </div>

      {/* Editorial Cultural Chapters */}
      <div className="space-y-20">
        {CULTURE_TOPICS.map((topic, idx) => {
          const isEven = idx % 2 === 1;
          return (
            <article
              key={topic.id}
              id={topic.id}
              className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
            >
              <div
                className={`lg:col-span-6 min-h-[300px] lg:min-h-[380px] rounded-2xl overflow-hidden border border-[#E5E0D5] dark:border-[#1E3A52] ${
                  isEven ? 'lg:order-2' : ''
                }`}
              >
                <VisualMedia media={topic.media} alt={topic.title[language]} imgClassName="lg:h-full object-cover" />
              </div>

              <div className={`lg:col-span-6 flex flex-col justify-center space-y-5 ${isEven ? 'lg:order-1' : ''}`}>
                <div className="space-y-2">
                  <p className="text-xs text-[#0F766E] dark:text-[#14B8A6] font-medium">
                    <span className="font-mono-tabular mr-2">{topic.number}.</span>
                    <span>{topic.location}</span>
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0D2235] dark:text-white leading-snug text-balance">
                    {topic.title[language]}
                  </h2>
                  <p className="text-sm font-medium text-[#EA580C] dark:text-[#F97316]">
                    {topic.subtitle[language]}
                  </p>
                </div>

                <p className="text-base text-[#0D2235]/90 dark:text-[#F4F5F0]/90 leading-relaxed">
                  {topic.summary[language]}
                </p>

                <div className="space-y-3 text-sm text-[#4B6073] dark:text-[#9CB3C6] leading-relaxed">
                  {topic.story.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph[language]}</p>
                  ))}
                </div>

                <ul className="pt-4 border-t border-[#E5E0D5] dark:border-[#1E3A52] space-y-2">
                  {topic.highlights.map((hl, hIdx) => (
                    <li key={hIdx} className="text-xs sm:text-sm text-[#0D2235] dark:text-white flex items-start gap-2">
                      <span className="text-[#EA580C] font-bold">·</span>
                      <span>{hl[language]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>

      {/* Visitor Etiquette Section + CTA to Desa Sade & Culinary */}
      <section className="mt-24 p-8 sm:p-10 rounded-3xl bg-[#F2EFE9]/80 dark:bg-[#0D1E2C] border border-[#E5E0D5] dark:border-[#1E3A52] space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0D2235] dark:text-white">
            {t.culture.etiquetteTitle}
          </h2>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate('/destinations/desa-sade')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B3954] dark:bg-[#EA580C] text-white text-xs sm:text-sm font-semibold"
            >
              <span>{language === 'id' ? 'Kunjungi Profil Desa Sade' : 'View Desa Sade Profile'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/culinary')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E5E0D5] dark:border-[#1E3A52] bg-white dark:bg-[#07131D] text-xs sm:text-sm font-semibold text-[#0D2235] dark:text-white"
            >
              <span>{t.nav.culinary}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {etiquetteItems.map((item, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-white dark:bg-[#07131D] border border-[#E5E0D5] dark:border-[#1E3A52] space-y-2">
              <span className="font-mono-tabular text-xs font-semibold text-[#EA580C]">0{idx + 1}.</span>
              <h3 className="font-display text-lg font-semibold text-[#0D2235] dark:text-white">{item.title}</h3>
              <p className="text-sm text-[#4B6073] dark:text-[#9CB3C6] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
