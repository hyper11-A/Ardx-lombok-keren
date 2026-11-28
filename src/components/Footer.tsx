import React from 'react';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { t, navigate } = useApp();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#07131D] text-[#F4F5F0] border-t border-[#1E3A52]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="font-display text-xl font-bold tracking-tight text-white text-left"
            >
              ARDX LOMBOK KEREN
            </button>
            <p className="text-sm font-medium text-[#F97316]">{t.tagline}</p>
            <p className="text-sm text-[#9CB3C6] leading-relaxed max-w-sm">
              {t.footer.aboutText}
            </p>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-white/90">{t.footer.quickNav}</h3>
            <ul className="space-y-2.5 text-sm text-[#9CB3C6]">
              <li>
                <button type="button" onClick={() => navigate('/destinations')} className="hover:text-white transition-colors">
                  {t.nav.destinations}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/explore')} className="hover:text-white transition-colors">
                  {t.nav.explore}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/culture')} className="hover:text-white transition-colors">
                  {t.nav.culture}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/culinary')} className="hover:text-white transition-colors">
                  {t.nav.culinary}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/activities')} className="hover:text-white transition-colors">
                  {t.nav.activities}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/gallery')} className="hover:text-white transition-colors">
                  {t.nav.gallery}
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-white/90">{t.footer.exploreRegions}</h3>
            <ul className="space-y-2.5 text-sm text-[#9CB3C6]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/destinations?region=Lombok%20Tengah')}
                  className="hover:text-white transition-colors"
                >
                  Lombok Tengah
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/destinations?region=Lombok%20Utara')}
                  className="hover:text-white transition-colors"
                >
                  Lombok Utara & Gili
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/destinations?region=Lombok%20Timur')}
                  className="hover:text-white transition-colors"
                >
                  Lombok Timur
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/about')} className="hover:text-white transition-colors">
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/contact')} className="hover:text-white transition-colors">
                  {t.nav.contact}
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-white/90">{t.footer.connect}</h3>
            <div className="space-y-2.5 text-sm text-[#9CB3C6]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Mataram & Kuta Mandalika, Nusa Tenggara Barat, Indonesia</span>
              </p>
              <a
                href="mailto:hello@ardxlombokkeren.id"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#14B8A6] shrink-0" aria-hidden="true" />
                <span>hello@ardxlombokkeren.id</span>
              </a>
              <a
                href="https://wa.me/6281907001234"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#14B8A6] shrink-0" aria-hidden="true" />
                <span>WhatsApp Concierge (+62 819-0700-1234)</span>
              </a>
            </div>
            <div className="pt-2 flex items-center gap-4 text-xs text-[#9CB3C6]">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline underline-offset-4 transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline underline-offset-4 transition-colors"
              >
                YouTube
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline underline-offset-4 transition-colors"
              >
                TikTok
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#1E3A52] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9CB3C6]">
          <div className="space-y-1">
            <p>
              © {new Date().getFullYear()} ARDX LOMBOK KEREN. {t.footer.rights}
            </p>
            <p className="text-[#9CB3C6]/80">{t.footer.privacyNote}</p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#1E3A52] text-white hover:bg-[#122738] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>{t.actions.backToTop}</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
