import React from 'react';
import { Calendar, Check, Clock, Copy, ExternalLink, Heart, MapPin, Navigation, Share2 } from 'lucide-react';
import { useApp, useSeoMeta } from '../context/AppContext';
import { getDestinationBySlug, getNearbyDestinations } from '../data/destinations';
import { Breadcrumb } from '../components/Breadcrumb';
import { VisualMedia } from '../components/VisualMedia';
import { DestinationCard } from '../components/DestinationCard';
import { NotFoundPage } from './NotFoundPage';

export const DestinationDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { language, t, navigate, isFavorite, toggleFavorite, addToast } = useApp();
  const destination = getDestinationBySlug(slug);

  useSeoMeta(
    destination ? destination.name : 'Not Found',
    destination ? destination.shortDesc[language] : t.notFound.desc
  );

  if (!destination) {
    return <NotFoundPage />;
  }

  const saved = isFavorite(destination.id);
  const nearby = getNearbyDestinations(destination, 3);
  const [lat, lng] = destination.coordinates;
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      addToast(t.toasts.linkCopied, 'success');
    } catch {
      addToast(t.toasts.linkCopied, 'success');
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${destination.name} — ARDX LOMBOK KEREN`,
          text: destination.shortDesc[language],
          url: window.location.href,
        });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    handleCopyLink();
  };

  return (
    <div className="pt-24 pb-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
      <Breadcrumb
        items={[
          { label: t.nav.home, path: '/' },
          { label: t.nav.destinations, path: '/destinations' },
          { label: destination.name },
        ]}
      />

      {/* Title & Action Bar */}
      <header className="mt-6 mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-3xl">
          <p className="text-xs font-medium text-[#0F766E] dark:text-[#14B8A6]">
            {destination.category} · {destination.locationLabel[language]} · ★ {destination.rating.toFixed(1)}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#0D2235] dark:text-white leading-tight text-balance">
            {destination.name}
          </h1>
          <p className="text-base sm:text-lg text-[#4B6073] dark:text-[#9CB3C6]">
            {destination.shortDesc[language]}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => toggleFavorite(destination.id, destination.name)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
              saved
                ? 'bg-[#EA580C]/10 border-[#EA580C] text-[#EA580C]'
                : 'bg-white dark:bg-[#0D1E2C] border-[#E5E0D5] dark:border-[#1E3A52] text-[#0D2235] dark:text-white hover:border-[#EA580C]'
            }`}
          >
            <Heart className={`w-4 h-4 ${saved ? 'fill-[#EA580C]' : ''}`} />
            <span>{saved ? t.actions.savedFavorite : t.actions.saveFavorite}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#0D1E2C] border border-[#E5E0D5] dark:border-[#1E3A52] text-sm font-medium text-[#0D2235] dark:text-white hover:border-[#0B3954] transition-colors"
          >
            <Copy className="w-4 h-4" />
            <span>{t.actions.copyLink}</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#0D1E2C] border border-[#E5E0D5] dark:border-[#1E3A52] text-sm font-medium text-[#0D2235] dark:text-white hover:border-[#0B3954] transition-colors"
          >
            <Share2 className="w-4 h-4" />
            <span>{t.actions.shareDestination}</span>
          </button>

          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B3954] dark:bg-[#EA580C] text-white text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            <ExternalLink className="w-4 h-4" />
            <span>{t.actions.openGoogleMaps}</span>
          </a>
        </div>
      </header>

      {/* Cover Photo */}
      <div className="aspect-[16/9] max-h-[560px] w-full rounded-3xl overflow-hidden border border-[#E5E0D5] dark:border-[#1E3A52] mb-12">
        <VisualMedia media={destination.coverMedia} alt={destination.name} priority zoomOnHover={false} />
      </div>

      {/* Main Content + Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-8 space-y-10">
          <section className="space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0D2235] dark:text-white">
              {language === 'id' ? 'Tentang Destinasi' : 'Overview'}
            </h2>
            <p className="text-base text-[#0D2235]/85 dark:text-[#F4F5F0]/85 leading-relaxed">
              {destination.fullDesc[language]}
            </p>
          </section>

          <section className="pt-8 border-t border-[#E5E0D5] dark:border-[#1E3A52] space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#0D2235] dark:text-white">
              {t.detail.uniqueness}
            </h2>
            <ul className="space-y-3">
              {destination.uniqueness.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#4B6073] dark:text-[#9CB3C6]">
                  <Check className="w-4 h-4 text-[#0F766E] dark:text-[#14B8A6] shrink-0 mt-1" />
                  <span>{item[language]}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="pt-8 border-t border-[#E5E0D5] dark:border-[#1E3A52] space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#0D2235] dark:text-white">
              {t.detail.activities}
            </h2>
            <ul className="space-y-3">
              {destination.activities.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#4B6073] dark:text-[#9CB3C6]">
                  <span className="font-mono-tabular text-xs font-semibold text-[#EA580C] mt-1">
                    0{idx + 1}.
                  </span>
                  <span>{item[language]}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="pt-8 border-t border-[#E5E0D5] dark:border-[#1E3A52] space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#0D2235] dark:text-white">
              {t.detail.tips}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {destination.tips.map((tip, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-[#F2EFE9]/70 dark:bg-[#0D1E2C] border border-[#E5E0D5] dark:border-[#1E3A52] text-sm text-[#0D2235] dark:text-[#F4F5F0] leading-relaxed"
                >
                  {tip[language]}
                </div>
              ))}
            </div>
          </section>

          {destination.galleryMedia.length > 0 && (
            <section className="pt-8 border-t border-[#E5E0D5] dark:border-[#1E3A52] space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#0D2235] dark:text-white">
                {t.detail.galleryTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {destination.galleryMedia.map((g, idx) => (
                  <figure
                    key={idx}
                    className="rounded-2xl overflow-hidden border border-[#E5E0D5] dark:border-[#1E3A52] bg-white dark:bg-[#0D1E2C]"
                  >
                    <div className="aspect-[4/3]">
                      <VisualMedia media={g.media} alt={g.caption[language]} zoomOnHover={false} />
                    </div>
                    <figcaption className="p-3.5 text-xs text-[#4B6073] dark:text-[#9CB3C6]">
                      {g.caption[language]}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Practical Travel Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#0D1E2C] border border-[#E5E0D5] dark:border-[#1E3A52] space-y-5 sticky top-24">
            <h2 className="font-display text-xl font-bold text-[#0D2235] dark:text-white">
              {language === 'id' ? 'Informasi Kunjungan' : 'Practical Field Guide'}
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-[#EA580C] shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-semibold text-[#4B6073] dark:text-[#9CB3C6]">{t.detail.bestTime}</p>
                  <p className="text-[#0D2235] dark:text-white mt-0.5">{destination.bestTime[language]}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#0F766E] dark:text-[#14B8A6] shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-semibold text-[#4B6073] dark:text-[#9CB3C6]">{t.detail.duration}</p>
                  <p className="font-mono-tabular text-[#0D2235] dark:text-white mt-0.5">{destination.duration[language]}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Navigation className="w-4 h-4 text-[#0B3954] dark:text-[#38BDF8] shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-semibold text-[#4B6073] dark:text-[#9CB3C6]">{t.detail.access}</p>
                  <p className="text-[#0D2235] dark:text-white mt-0.5 leading-relaxed">{destination.accessInfo[language]}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#EA580C] shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-semibold text-[#4B6073] dark:text-[#9CB3C6]">{t.detail.coordinates}</p>
                  <p className="font-mono-tabular text-xs text-[#0D2235] dark:text-white mt-0.5">
                    {lat.toFixed(4)}° S, {lng.toFixed(4)}° E
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E5E0D5] dark:border-[#1E3A52] space-y-2.5">
              <button
                type="button"
                onClick={() => navigate(`/explore?focus=${destination.slug}`)}
                className="w-full py-3 px-4 rounded-xl bg-[#0B3954] dark:bg-[#EA580C] text-white text-sm font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                <MapPin className="w-4 h-4" />
                <span>{language === 'id' ? 'Lihat Titik di Peta Lombok' : 'Locate on Lombok Map'}</span>
              </button>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl border border-[#E5E0D5] dark:border-[#1E3A52] text-[#0D2235] dark:text-white text-sm font-medium hover:bg-[#F2EFE9] dark:hover:bg-[#122738] transition-colors flex items-center justify-center gap-2"
              >
                <ExternalLink className="w-4 h-4" />
                <span>{t.actions.openGoogleMaps}</span>
              </a>
            </div>
          </div>
        </aside>
      </div>

      {/* Nearby Destinations */}
      <section className="mt-20 pt-14 border-t border-[#E5E0D5] dark:border-[#1E3A52]">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0D2235] dark:text-white mb-8">
          {t.detail.nearbyTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {nearby.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      </section>
    </div>
  );
};
