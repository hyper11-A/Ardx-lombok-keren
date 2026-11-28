import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Language, Theme } from '../types';
import { TRANSLATIONS } from '../data/translations';

export interface ToastItem {
  id: string;
  message: string;
  tone?: 'info' | 'success';
}

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (typeof TRANSLATIONS)['id'];
  theme: Theme;
  toggleTheme: () => void;
  currentPath: string;
  searchParams: URLSearchParams;
  navigate: (to: string) => void;
  favorites: string[];
  toggleFavorite: (id: string, name?: string) => void;
  isFavorite: (id: string) => boolean;
  toasts: ToastItem[];
  addToast: (message: string, tone?: 'info' | 'success') => void;
  dismissToast: (id: string) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const FAVORITES_KEY = 'ardx_lombok_favorites_v1';
const THEME_KEY = 'ardx_lombok_theme_v1';
const LANG_KEY = 'ardx_lombok_lang_v1';

function parseLocation() {
  const path = window.location.pathname || '/';
  const params = new URLSearchParams(window.location.search);
  return { path, params };
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === 'en' ? 'en' : 'id';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const [loc, setLoc] = useState(parseLocation);
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  const t = TRANSLATIONS[language];

  const addToast = useCallback((message: string, tone: 'info' | 'success' = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem(LANG_KEY, language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    const handlePopState = () => {
      setLoc(parseLocation());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.origin);
    const nextPath = url.pathname;
    const nextSearch = url.search;
    if (window.location.pathname === nextPath && window.location.search === nextSearch) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', `${nextPath}${nextSearch}`);
    setLoc({ path: nextPath, params: new URLSearchParams(nextSearch) });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const setLanguage = useCallback(
    (lang: Language) => {
      setLanguageState(lang);
      addToast(TRANSLATIONS[lang].toasts.langChanged, 'info');
    },
    [addToast]
  );

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'id' ? 'en' : 'id');
  }, [language, setLanguage]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const toggleFavorite = useCallback(
    (id: string, name?: string) => {
      setFavorites((prev) => {
        const exists = prev.includes(id);
        const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
        const msg = exists
          ? `${name ? `${name} — ` : ''}${TRANSLATIONS[language].toasts.removedFavorite}`
          : `${name ? `${name} — ` : ''}${TRANSLATIONS[language].toasts.addedFavorite}`;
        addToast(msg, exists ? 'info' : 'success');
        return next;
      });
    },
    [addToast, language]
  );

  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites]);

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t: t as (typeof TRANSLATIONS)['id'],
        theme,
        toggleTheme,
        currentPath: loc.path,
        searchParams: loc.params,
        navigate,
        favorites,
        toggleFavorite,
        isFavorite,
        toasts,
        addToast,
        dismissToast,
        isSearchOpen,
        setIsSearchOpen,
        isWishlistOpen,
        setIsWishlistOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

export function useSeoMeta(title: string, description: string) {
  useEffect(() => {
    const fullTitle = title.includes('ARDX LOMBOK KEREN') ? title : `${title} — ARDX LOMBOK KEREN`;
    document.title = fullTitle;
    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', fullTitle);
    setMeta('meta[property="og:description"]', description);
  }, [title, description]);
}
