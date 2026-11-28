import React, { useEffect, useState } from 'react';
import { Globe, Heart, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/AppContext';

export const Navbar: React.FC = () => {
  const {
    t,
    language,
    toggleLanguage,
    theme,
    toggleTheme,
    currentPath,
    navigate,
    favorites,
    setIsSearchOpen,
    setIsWishlistOpen,
  } = useApp();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHomeHero = currentPath === '/' && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: t.nav.home, path: '/' },
    { label: t.nav.destinations, path: '/destinations' },
    { label: t.nav.explore, path: '/explore' },
    { label: t.nav.culture, path: '/culture' },
    { label: t.nav.culinary, path: '/culinary' },
    { label: t.nav.activities, path: '/activities' },
    { label: t.nav.gallery, path: '/gallery' },
    { label: t.nav.about, path: '/about' },
    { label: t.nav.contact, path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };

  const handleLinkClick = (path: string) => {
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isHomeHero
            ? 'bg-gradient-to-b from-[#07131D]/65 to-transparent text-white border-b border-transparent'
            : 'bg-[#FAFAF7]/90 dark:bg-[#07131D]/90 backdrop-blur-md text-[#0D2235] dark:text-[#F4F5F0] border-b border-[#E5E0D5] dark:border-[#1E3A52]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Clean single-line brand wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('/')}
            className="text-left font-display text-base sm:text-lg font-bold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C]"
          >
            ARDX LOMBOK KEREN
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-5">
            {navItems.map((item) => {
              const active = isActive(item.path);
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleLinkClick(item.path)}
                  className={`relative py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C] ${
                    active
                      ? isHomeHero
                        ? 'text-white'
                        : 'text-[#EA580C] dark:text-[#F97316]'
                      : isHomeHero
                      ? 'text-white/85 hover:text-white'
                      : 'text-[#4B6073] dark:text-[#9CB3C6] hover:text-[#0D2235] dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-[2px] ${
                        isHomeHero ? 'bg-[#F97316]' : 'bg-[#EA580C] dark:bg-[#F97316]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Interactive utility controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label={t.actions.searchPlaceholder}
              title="Search (Ctrl+K)"
              className={`h-10 w-10 inline-flex items-center justify-center rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#EA580C] ${
                isHomeHero
                  ? 'text-white hover:bg-white/15'
                  : 'text-[#0D2235] dark:text-[#F4F5F0] hover:bg-[#F2EFE9] dark:hover:bg-[#122738]'
              }`}
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              aria-label={t.wishlist.title}
              className={`h-10 px-2.5 inline-flex items-center gap-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#EA580C] ${
                isHomeHero
                  ? 'text-white hover:bg-white/15'
                  : 'text-[#0D2235] dark:text-[#F4F5F0] hover:bg-[#F2EFE9] dark:hover:bg-[#122738]'
              }`}
            >
              <Heart className={`w-4 h-4 ${favorites.length > 0 ? 'fill-[#EA580C] text-[#EA580C]' : ''}`} />
              <span className="font-mono-tabular text-xs">{favorites.length}</span>
            </button>

            <button
              type="button"
              onClick={toggleLanguage}
              aria-label="Toggle language"
              className={`h-10 px-2.5 inline-flex items-center gap-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#EA580C] ${
                isHomeHero
                  ? 'text-white hover:bg-white/15'
                  : 'text-[#0D2235] dark:text-[#F4F5F0] hover:bg-[#F2EFE9] dark:hover:bg-[#122738]'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{language.toUpperCase()}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className={`h-10 w-10 inline-flex items-center justify-center rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#EA580C] ${
                isHomeHero
                  ? 'text-white hover:bg-white/15'
                  : 'text-[#0D2235] dark:text-[#F4F5F0] hover:bg-[#F2EFE9] dark:hover:bg-[#122738]'
              }`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className={`xl:hidden h-10 w-10 inline-flex items-center justify-center rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#EA580C] ${
                isHomeHero
                  ? 'text-white hover:bg-white/15'
                  : 'text-[#0D2235] dark:text-[#F4F5F0] hover:bg-[#F2EFE9] dark:hover:bg-[#122738]'
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Slide-in Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 xl:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 right-0 w-full max-w-xs bg-[#FAFAF7] dark:bg-[#07131D] text-[#0D2235] dark:text-[#F4F5F0] border-l border-[#E5E0D5] dark:border-[#1E3A52] p-6 flex flex-col justify-between shadow-2xl overflow-y-auto"
              aria-label="Mobile navigation"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#E5E0D5] dark:border-[#1E3A52]">
                  <span className="font-display text-base font-bold">ARDX LOMBOK KEREN</span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label={t.actions.close}
                    className="h-11 w-11 inline-flex items-center justify-center rounded-lg hover:bg-[#F2EFE9] dark:hover:bg-[#122738]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-5 flex flex-col gap-1">
                  {navItems.map((item) => {
                    const active = isActive(item.path);
                    return (
                      <button
                        key={item.path}
                        type="button"
                        onClick={() => handleLinkClick(item.path)}
                        className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${
                          active
                            ? 'bg-[#0B3954] text-white dark:bg-[#EA580C]'
                            : 'text-[#0D2235] dark:text-[#F4F5F0] hover:bg-[#F2EFE9] dark:hover:bg-[#122738]'
                        }`}
                      >
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-6 border-t border-[#E5E0D5] dark:border-[#1E3A52] space-y-3">
                <p className="text-xs text-[#4B6073] dark:text-[#9CB3C6]">{t.tagline}</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={toggleLanguage}
                    className="flex-1 py-2.5 px-3 rounded-lg border border-[#E5E0D5] dark:border-[#1E3A52] text-xs font-semibold"
                  >
                    {language === 'id' ? 'Indonesia (ID)' : 'English (EN)'}
                  </button>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="flex-1 py-2.5 px-3 rounded-lg border border-[#E5E0D5] dark:border-[#1E3A52] text-xs font-semibold"
                  >
                    {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                  </button>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
