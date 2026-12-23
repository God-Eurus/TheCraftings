import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import WhatsAppButton from "./components/WhatsAppButton";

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
    <div className="min-h-screen bg-[#1c1812]">
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
      
      <main>
        <MotionConfig reducedMotion="user">{renderPage()}</MotionConfig>
      </main>
      
      {/* Placed here so it renders on every page */}
      <WhatsAppButton />
      
      <Footer />
    </div>
  );
}

export default App;