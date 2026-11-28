import React, { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const FloatingControls: React.FC = () => {
  const { language } = useApp();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 flex items-center gap-2">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="h-11 w-11 inline-flex items-center justify-center rounded-xl bg-white/95 dark:bg-[#0D1E2C]/95 text-[#0D2235] dark:text-white border border-[#E5E0D5] dark:border-[#1E3A52] shadow-md hover:border-[#EA580C] transition-colors backdrop-blur-sm"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
      <a
        href="https://wa.me/6281907001234?text=Halo%20ARDX%20LOMBOK%20KEREN%2C%20saya%20ingin%20bertanya%20tentang%20wisata%20Lombok."
        target="_blank"
        rel="noopener noreferrer"
        aria-label={language === 'id' ? 'Chat WhatsApp Tim Lombok' : 'Chat on WhatsApp'}
        className="h-11 px-3.5 inline-flex items-center gap-2 rounded-xl bg-[#0F766E] hover:bg-[#0D635C] text-white text-xs font-semibold shadow-md transition-colors whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
};
