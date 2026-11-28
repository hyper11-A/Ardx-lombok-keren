import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { useApp, useSeoMeta } from '../context/AppContext';
import { LOMBOK_IMAGES } from '../data/images';
import { Breadcrumb } from '../components/Breadcrumb';
import { VisualMedia } from '../components/VisualMedia';

export const AboutPage: React.FC = () => {
  const { language, t, navigate } = useApp();
  useSeoMeta(t.about.title, t.about.subtitle);

  const pillars = [
    {
      num: '01',
      title: language === 'id' ? 'Kurasi Informasi Lapangan Akurat' : 'Verified Field Guidance',
      desc:
        language === 'id'
          ? 'Setiap destinasi dilengkapi koordinat GPS presisi, catatan waktu kunjungan terbaik, kondisi akses jalan, serta tips lokal yang relevan bagi wisatawan Nusantara maupun mancanegara.'
          : 'Every listing includes verified GPS coordinates, seasonal timing advice, road access details, and practical insights tailored for independent explorers.',
    },
    {
      num: '02',
      title: language === 'id' ? 'Menjembatani Alam & Budaya Sasak' : 'Bridging Landscapes & Living Heritage',
      desc:
        language === 'id'
          ? 'Keindahan Lombok tidak berhenti di pantai dan puncak gunung—kami menempatkan kearifan masyarakat Sasak, tenun Songket, dan kuliner lokal sebagai bagian tak terpisahkan dari pengalaman berwisata.'
          : 'Lombok’s identity extends beyond beaches and peaks; we weave Sasak architecture, handloom weaving, and regional gastronomy directly into every route.',
    },
    {
      num: '03',
      title: language === 'id' ? 'Pariwisata Bertanggung Jawab' : 'Respectful Island Stewardship',
      desc:
        language === 'id'
          ? 'Kami mendorong wisatawan menjaga terumbu karang Gili, menghormati awig-awig desa adat, membawa kembali sampah pendakian Rinjani, dan berbelanja langsung dari perajin setempat.'
          : 'We champion reef-safe snorkeling, leave-no-trace trekking on Mount Rinjani, respectful village etiquette, and direct support for local artisans.',
    },
  ];

  return (
    <div className="pt-24 pb-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
      <Breadcrumb items={[{ label: t.nav.home, path: '/' }, { label: t.nav.about }]} />

      <header className="mt-6 mb-14 max-w-3xl space-y-4">
        <p className="text-xs font-semibold tracking-wider text-[#EA580C] dark:text-[#F97316]">
          {t.tagline}
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#0D2235] dark:text-white leading-tight text-balance">
          {t.about.title}
        </h1>
        <p className="text-base sm:text-lg text-[#4B6073] dark:text-[#9CB3C6] leading-relaxed">
          {t.about.subtitle}
        </p>
      </header>

      {/* Editorial Story Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch mb-20">
        <div className="lg:col-span-6 min-h-[320px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-[#E5E0D5] dark:border-[#1E3A52]">
          <VisualMedia
            media={{ type: 'photo', src: LOMBOK_IMAGES.rinjaniSunrise }}
            alt="Kaldera Gunung Rinjani dan Danau Segara Anak Lombok"
            imgClassName="lg:h-full object-cover"
          />
        </div>

        <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0D2235] dark:text-white leading-snug">
            {language === 'id'
              ? 'Cerita di Balik ARDX LOMBOK KEREN'
              : 'The Story Behind ARDX LOMBOK KEREN'}
          </h2>
          <p className="text-base text-[#0D2235]/85 dark:text-[#F4F5F0]/85 leading-relaxed">
            {language === 'id'
              ? 'ARDX LOMBOK KEREN lahir dari kecintaan mendalam terhadap keragaman lanskap dan kehangatan masyarakat Pulau Lombok, Nusa Tenggara Barat. Terlalu sering wisatawan hanya mengenal Lombok dari satu atau dua nama populer, padahal setiap penjuru pulau ini menyimpan karakter unik.'
              : 'ARDX LOMBOK KEREN began with a clear conviction: Lombok deserves to be explored beyond a rushed weekend checklist. From southern limestone headlands to northern cloud forests, every corner of the island carries a distinct story.'}
          </p>
          <p className="text-base text-[#4B6073] dark:text-[#9CB3C6] leading-relaxed">
            {language === 'id'
              ? 'Melalui platform panduan digital ini, kami merangkum destinasi pesisir, rute pegunungan Rinjani, peta interaktif berbasis koordinat nyata, warisan tradisi Suku Sasak, hingga rekomendasi kuliner khas dalam satu pengalaman eksplorasi yang bersih, modern, dan mudah digunakan.'
              : 'This digital field guide brings together coastal bays, Rinjani trails, an interactive coordinate map, Sasak cultural monographs, and authentic culinary trails inside one calm, functional travel experience.'}
          </p>
        </div>
      </section>

      {/* Mission Pillars */}
      <section className="mb-20">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0D2235] dark:text-white mb-8">
          {language === 'id' ? 'Misi & Pendekatan Kami' : 'Our Mission & Approach'}
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {pillars.map((item) => (
            <div
              key={item.num}
              className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0D1E2C] border border-[#E5E0D5] dark:border-[#1E3A52] space-y-3"
            >
              <span className="font-mono-tabular text-sm font-semibold text-[#EA580C]">
                {item.num}.
              </span>
              <h3 className="font-display text-xl font-bold text-[#0D2235] dark:text-white">
                {item.title}
              </h3>
              <p className="text-sm text-[#4B6073] dark:text-[#9CB3C6] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Island Quick Reference Table */}
      <section className="mb-20 rounded-2xl border border-[#E5E0D5] dark:border-[#1E3A52] bg-white dark:bg-[#0D1E2C] overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-[#E5E0D5] dark:border-[#1E3A52]">
          <h2 className="font-display text-2xl font-bold text-[#0D2235] dark:text-white">
            {language === 'id' ? 'Ringkasan Geografis & Musim Lombok' : 'Lombok At a Glance'}
          </h2>
        </div>
        <div className="divide-y divide-[#E5E0D5] dark:divide-[#1E3A52] text-sm">
          {[
            {
              label: language === 'id' ? 'Provinsi & Zona Waktu' : 'Province & Timezone',
              value: 'Nusa Tenggara Barat · WITA (UTC+8)',
            },
            {
              label: language === 'id' ? 'Gerbang Udara Utama' : 'Primary Air Gateway',
              value: 'Bandara Internasional Zainuddin Abdul Madjid (LOP)',
            },
            {
              label: language === 'id' ? 'Musim Kemarau Ideal' : 'Peak Dry Season',
              value: language === 'id' ? 'April – Oktober (langit cerah & jarak pandang laut optimal)' : 'April – October (clear skies & peak diving visibility)',
            },
            {
              label: language === 'id' ? 'Bahasa Lokal & Nasional' : 'Languages Spoken',
              value: 'Bahasa Indonesia, Sasak, English (kawasan wisata)',
            },
          ].map((row) => (
            <div key={row.label} className="px-6 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="font-medium text-[#4B6073] dark:text-[#9CB3C6]">{row.label}</span>
              <span className="font-mono-tabular font-semibold text-[#0D2235] dark:text-white">{row.value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="p-8 sm:p-12 rounded-3xl bg-[#0B3954] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold">
            {language === 'id' ? 'Mulai Jelajahi Pulau Lombok Hari Ini' : 'Start Exploring Lombok Today'}
          </h2>
          <p className="text-sm text-white/80">
            {language === 'id'
              ? 'Pilih destinasi impian Anda atau telusuri sebaran lokasi wisata pada peta interaktif.'
              : 'Browse curated destinations or chart your route on our interactive island map.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => navigate('/destinations')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors"
          >
            <span>{t.actions.discoverDestinations}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate('/explore')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-semibold transition-colors"
          >
            <MapPin className="w-4 h-4" />
            <span>{t.nav.explore}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
