import { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import IntroAnimation from '@/components/IntroAnimation';
import Navbar from '@/components/Navbar';
import HomePage from '@/pages/HomePage';
import ThoughtsPage from '@/pages/ThoughtsPage';
import BooksPage from '@/pages/BooksPage';
import TravelsPage from '@/pages/TravelsPage';
import HobbiesPage from '@/pages/HobbiesPage';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/thoughts" element={<ThoughtsPage />} />
          <Route path="/books" element={<BooksPage />} />
          <Route path="/travels" element={<TravelsPage />} />
          <Route path="/hobbies" element={<HobbiesPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function AppContent() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      {showIntro && <IntroAnimation onComplete={() => setShowIntro(false)} />}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showIntro ? 0 : 1 }}
        transition={{ duration: 0.6 }}
      >
        <Navbar />
        <AnimatedRoutes />
      </motion.div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
