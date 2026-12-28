import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { MotionConfig } from 'framer-motion';
import Navigation from './components/Navigation';
import Entrance from './components/Entrance';
import Footer from './components/Footer';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import WhatsAppButton from "./components/WhatsAppButton";
import { Snow } from './components/Christmas';
import { isChristmas } from './christmas';

// Routes live in the URL hash: #Services, #Portfolio/2
const getRoute = () => window.location.hash.slice(1) || 'Home';

function App() {
  const [route, setRoute] = useState(getRoute);
  const [currentPage, projectId] = route.split('/');
  // The opening scene plays when a visit starts on Home. Links straight to another page go straight there
  const [entering, setEntering] = useState(
    () => getRoute() === 'Home' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  // The site loads behind the closed doors; the Home banner waits for the visitor before it animates
  const [arrived, setArrived] = useState(!entering);
  const arrive = useCallback(() => setArrived(true), []);
  const finish = useCallback(() => {
    setArrived(true);
    setEntering(false);
  }, []);

  useEffect(() => {
    const show = () => {
      flushSync(() => setRoute(getRoute()));
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    // The browser opens the new page through an arch, over a picture of the old one (see index.css).
    // Skipped where it isn't supported, for reduced motion, and when a back swipe has already animated the change
    const handlePopState = (e: PopStateEvent) => {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (getRoute() === route || calm || e.hasUAVisualTransition || !document.startViewTransition) return show();
      document.startViewTransition(show);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [route]);

  const handleNavigate = (page: string) => {
    if (page === getRoute()) window.scrollTo(0, 0);
    else window.location.hash = page;
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'Home':
        return <Home onNavigate={handleNavigate} arrived={arrived} />;
      case 'Portfolio':
        return <Portfolio projectId={projectId} />;
      case 'Services':
        return <Services />;
      case 'About':
        return <About />;
      case 'Contact':
        return <Contact />;
      default:
        return <Home onNavigate={handleNavigate} arrived={arrived} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
    {entering && <Entrance onArrive={arrive} onDone={finish} />}
    <div className="min-h-screen bg-[#1c1812]">
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
      
      {/* Opaque and above the footer, which waits behind it until the end of the page */}
      <main className="relative z-10 bg-[#1c1812]">
        <div key={route}>{renderPage()}</div>
      </main>
      
      {/* Placed here so it renders on every page */}
      <WhatsAppButton />
      
      <Footer />
      {isChristmas && <Snow />}
    </div>
    </MotionConfig>
  );
}

export default App;