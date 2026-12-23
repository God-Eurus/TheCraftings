import { useEffect, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import Navigation from './components/Navigation';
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

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(getRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: string) => {
    window.location.hash = page;
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'Home':
        return <Home onNavigate={handleNavigate} />;
      case 'Portfolio':
        return <Portfolio projectId={projectId} />;
      case 'Services':
        return <Services />;
      case 'About':
        return <About />;
      case 'Contact':
        return <Contact />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-[#1c1812]">
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
      
      <main>
        {/* Each page fades in. Opacity only: moving this wrapper would shift the cards that stick inside it */}
        <motion.div key={currentPage} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          {renderPage()}
        </motion.div>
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