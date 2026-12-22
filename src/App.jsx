import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import TopNav from './components/TopNav.jsx';
import Projects from './sections/Projects.jsx';
import About from './sections/About.jsx';
import Contact from './sections/Contact.jsx';
import Footer from './components/Footer.jsx';
import Skills from './sections/Skills.jsx';
import Certifications from './sections/Certifications.jsx';
import HeroSection from './sections/HeroSection.jsx';
import StarsCanvas from './components/canvas/Stars.jsx';
import PhotographyPage from './pages/PhotographyPage.jsx';
import './styles/global.css.ts';

function normalizeRoute(pathname) {
  if (!pathname) return '/';
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  return cleaned === '/photography' ? '/photography' : '/';
}

export default function App() {
  const [route, setRoute] = useState(() => {
    if (typeof window === 'undefined') return '/';
    return normalizeRoute(window.location.pathname);
  });
  const pendingSectionRef = useRef(null);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = route === '/photography' ? 'M.R. // Photography' : 'M.R.';
  }, [route]);

  const navigate = useCallback(
    (targetPath, sectionId = null) => {
      const normalized = normalizeRoute(targetPath);
      pendingSectionRef.current = sectionId;

      if (normalized !== route) {
        window.history.pushState({}, '', normalized);
        setRoute(normalized);
        if (normalized === '/photography') {
          window.scrollTo({ top: 0, behavior: 'instant' });
        }
      } else if (sectionId) {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        pendingSectionRef.current = null;
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [route]
  );

  // Scroll to pending section after returning from /photography to /
  useEffect(() => {
    if (route !== '/' || !pendingSectionRef.current) return undefined;
    const sectionId = pendingSectionRef.current;
    const timer = window.setTimeout(() => {
      if (sectionId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      pendingSectionRef.current = null;
    }, 280);
    return () => window.clearTimeout(timer);
  }, [route]);

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <StarsCanvas />
      <TopNav currentRoute={route} onNavigate={navigate} />

      <AnimatePresence mode="wait">
        {route === '/photography' ? (
          <Motion.div
            key="photography-view"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <PhotographyPage onNavigateHome={() => navigate('/', 'hero')} />
          </Motion.div>
        ) : (
          <Motion.div
            key="portfolio-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
          >
            <HeroSection />
            <Projects onNavigate={navigate} />
            <Skills />
            <Certifications />
            <About />
            <Contact />
            <Footer onNavigate={navigate} />
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
