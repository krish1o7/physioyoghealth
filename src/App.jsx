import React, { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import MobileTabBar from './components/MobileTabBar.jsx';
import BookingModal from './components/BookingModal.jsx';
import HomePlanModal from './components/HomePlanModal.jsx';
import BreatheOverlay from './components/BreatheOverlay.jsx';
import HomePage from './pages/HomePage.jsx';
import SessionsPage from './pages/SessionsPage.jsx';
import PricingPage from './pages/PricingPage.jsx';
import BlogPage from './pages/BlogPage.jsx';
import BlogPostPage from './pages/BlogPostPage.jsx';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('pyh-theme') || 'sage';
    } catch {
      return 'sage';
    }
  });

  const [bookingState, setBookingState] = useState({
    open: false,
    service: '',
    specialist: '',
  });
  const [breatheOpen, setBreatheOpen] = useState(false);
  const [homePlanRoutine, setHomePlanRoutine] = useState(null);

  const location = useLocation();

  // Apply theme to <html> and persist
  useEffect(() => {
    if (theme === 'sage') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', theme);
    }
    try {
      localStorage.setItem('pyh-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  // Handle smooth scroll on route change or hash navigation
  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.replace('#', ''));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 60);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname, location.hash]);

  // Observe .reveal elements on each route
  useEffect(() => {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in-view'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [location.pathname]);

  function openBooking({ service = '', specialist = '' } = {}) {
    setBookingState({ open: true, service, specialist });
  }

  return (
    <>
      <div className="grain" aria-hidden="true" />

      <Header
        theme={theme}
        onThemeChange={setTheme}
        onOpenBreathe={() => setBreatheOpen(true)}
        onOpenBooking={openBooking}
      />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              onOpenBooking={openBooking}
              onOpenHomePlan={(routine) => setHomePlanRoutine(routine)}
            />
          }
        />
        <Route
          path="/sessions"
          element={<SessionsPage onOpenBooking={openBooking} />}
        />
        <Route
          path="/pricing"
          element={<PricingPage onOpenBooking={openBooking} />}
        />
        <Route
          path="/blog"
          element={<BlogPage onOpenBooking={openBooking} />}
        />
        <Route
          path="/blog/:slug"
          element={<BlogPostPage onOpenBooking={openBooking} />}
        />
      </Routes>

      <Footer />
      <MobileTabBar onOpenBooking={openBooking} />

      <BookingModal
        isOpen={bookingState.open}
        initialService={bookingState.service}
        initialSpecialist={bookingState.specialist}
        onClose={() => setBookingState({ open: false, service: '', specialist: '' })}
      />

      <HomePlanModal
        routine={homePlanRoutine}
        onClose={() => setHomePlanRoutine(null)}
      />

      <BreatheOverlay
        isOpen={breatheOpen}
        onClose={() => setBreatheOpen(false)}
      />
    </>
  );
}
