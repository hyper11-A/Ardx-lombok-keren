import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { ToastContainer } from './components/ToastContainer';
import { FloatingControls } from './components/FloatingControls';
import { HomePage } from './pages/HomePage';
import { DestinationsPage } from './pages/DestinationsPage';
import { DestinationDetailPage } from './pages/DestinationDetailPage';
import { ExploreMapPage } from './pages/ExploreMapPage';
import { CulturePage } from './pages/CulturePage';
import { CulinaryPage } from './pages/CulinaryPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

const PageRouter: React.FC = () => {
  const { currentPath } = useApp();

  const renderPage = () => {
    const normalized = currentPath === '/' ? '/' : currentPath.replace(/\/+$/, '');

    if (normalized === '/') return <HomePage />;
    if (normalized === '/destinations') return <DestinationsPage />;
    if (normalized.startsWith('/destinations/')) {
      const slug = normalized.slice('/destinations/'.length);
      return <DestinationDetailPage slug={slug} />;
    }
    if (normalized === '/explore') return <ExploreMapPage />;
    if (normalized === '/culture') return <CulturePage />;
    if (normalized === '/culinary') return <CulinaryPage />;
    if (normalized === '/activities') return <ActivitiesPage />;
    if (normalized === '/gallery') return <GalleryPage />;
    if (normalized === '/about') return <AboutPage />;
    if (normalized === '/contact') return <ContactPage />;

    return <NotFoundPage />;
  };

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={currentPath}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="min-h-screen"
      >
        {renderPage()}
      </motion.main>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col bg-[#FAFAF7] text-[#0D2235] dark:bg-[#07131D] dark:text-[#F4F5F0] transition-colors duration-200">
        <Navbar />
        <div className="flex-1">
          <PageRouter />
        </div>
        <Footer />
        <SearchModal />
        <WishlistDrawer />
        <ToastContainer />
        <FloatingControls />
      </div>
    </AppProvider>
  );
}
