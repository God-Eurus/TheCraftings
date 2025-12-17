import { useState, useRef, useEffect, memo } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// -------------------- TYPES --------------------
interface Project {
  id: string;
  title: string;
  category: string;
  mainVideo: string;
  galleryImages: string[];
  year: string;
  location: string;
  description: React.ReactNode;
}

interface PortfolioProps {
  onNavigate?: (page: string) => void;
}

// -------------------- DATA --------------------
const projects: Project[] = [
  {
    id: '1',
    title: "The Mathur's Apartment",
    category: 'Residential',
    year: '2024',
    location: 'Narayan Vihar, Jaipur',
    mainVideo: '/videos/pv1.mov',
    galleryImages: [
      "/images/IMG_3730.jpg", "/images/IMG_3732.jpg", "/images/IMG_3733.jpg",
      "/images/IMG_3735.jpg", "/images/IMG_3727.jpg", "/images/IMG_3728.jpg",
      "/images/IMG_3731.jpg"
    ],
    description: (
      <div className="space-y-6">
        <p className="font-body text-[#CBD2A4]/80 leading-relaxed text-base md:text-lg text-justify">
          Welcome to <span className="text-white font-medium">The Mathur's Apartment</span>, a 3BHK where we ditched the "standard" look for 100% custom design.
        </p>
        <div className="space-y-4 border-l-2 border-[#829056] pl-4 md:pl-6 my-6 md:my-8">
            <div className='font-body text-[#CBD2A4]/70 text-sm md:text-base'>
                <strong className="text-[#829056] block mb-1">The Vibe</strong>
                Earthy and textured, featuring different limestone finishes on the walls and one-of-a-kind furniture.
            </div>
            <div className='font-body text-[#CBD2A4]/70 text-sm md:text-base'>
                <strong className="text-[#829056] block mb-1">The Connector</strong>
                The path connecting the rooms sets a nostalgic tone with tinted mirrors and beautiful hanging lights.
            </div>
            <div className='font-body text-[#CBD2A4]/70 text-sm md:text-base'>
                <strong className="text-[#829056] block mb-1">The Request</strong>
                A special demand for the daughter’s room—we delivered a vibrant, pink-themed haven designed just for her.
            </div>
            <div className='font-body text-[#CBD2A4]/70 text-sm md:text-base'>
                <strong className="text-[#829056] block mb-1">The Escape</strong>
                The balcony features a custom open bar blending rustic stone walls with eco-friendly bamboo and cane furniture.
            </div>
        </div>
      </div>
    ),
  },
  {
    id: '2',
    title: 'The 17:17 Store',
    category: 'Commercial',
    year: '2025',
    location: 'C-Scheme, Jaipur',
    mainVideo: '/videos/pv2.mov',
    galleryImages: [
      "/images/IMG_3744.jpg", "/images/IMG_8669.jpg", "/images/IMG_3742.jpg","/images/IMG_3743.jpg", "/images/IMG_3741.jpg", "/images/IMG_3745.jpg", "/images/IMG_3736.jpg","/images/IMG_3737.jpg", "/images/IMG_3738.jpg","/images/IMG_3739.jpg", "/images/IMG_3740.jpg","/images/IMG_3740.jpg"
    ],
    description: (
      <div className="space-y-6">
        <p className="font-body text-[#CBD2A4]/80 leading-relaxed text-base md:text-lg">
          We reimagined a completely empty shell into a curated multidesigner boutique. A defining feature was the integration of the store's own exquisite fabrics into the interior styling.
        </p>
        <ul className="list-disc list-inside space-y-2 text-[#CBD2A4]/60 font-body mt-4 text-sm md:text-base">
            <li>Started with core civil upgrades to prepare the blank canvas.</li>
            <li>Explored multiple moodboards to dial in the specific aesthetic.</li>
            <li>Renovated flooring and walls, utilizing grand curtains to create an illusion of height.</li>
            <li>Result: A spacious, texture-rich environment with a distinct vintage touch.</li>
        </ul>
      </div>
    ),
  },
  {
    id: '3',
    title: 'Scientific Agencies',
    category: 'Renovation',
    year: '2025',
    location: 'New Aatish Market, Jaipur',
    mainVideo: '/videos/pv3.mov',
    galleryImages: ["/images/IMG_3794.jpg", "/images/IMG_3795.jpg", "/images/IMG_3797.jpg", "/images/IMG_3799.jpg",
      "/images/IMG_3798.jpg", "/images/IMG_3800.jpg","/images/IMG_3803.jpg",
      "/images/IMG_3804.jpg","/images/IMG_3802.jpg","/images/IMG_3806.jpg"
    ],
    description: (
      <p className="font-body text-[#CBD2A4]/80 leading-relaxed text-base md:text-lg">
        A complete structural renovation focusing on modernizing the workspace flow while retaining the integrity of the original architecture.
      </p>
    ),
  },
];

const categories = ['All', 'Residential', 'Commercial', 'Renovation', 'Styling'];

// -------------------- ANIMATION VARIANTS --------------------
const pageVariants = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -50, transition: { duration: 0.4 } }
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } }
};

const fadeUp = {
  initial: { opacity: 0, y: 30, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
};

// -------------------- SUB-COMPONENTS --------------------

// 1. PROJECT CARD
const ProjectCard = memo(({ project, onSelect }: { project: Project; onSelect: (p: Project) => void }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      if (isHovered) {
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {});
        }
      } else {
        videoRef.current.pause();
      }
    }
  }, [isHovered]);

  return (
    <motion.div 
      layoutId={`card-container-${project.id}`}
      className="group cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -50px 0px" }}
      onClick={() => onSelect(project)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div 
        layoutId={`media-wrapper-${project.id}`}
        className="aspect-[3/4] overflow-hidden bg-white/5 mb-6 relative rounded-sm"
      >
        <motion.video
          ref={videoRef}
          src={project.mainVideo}
          muted
          playsInline
          loop
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100 will-change-transform"
        />
        {/* Mobile: Show icon always if not playing. Desktop: Show on hover logic handled by CSS/JS */}
        {!isHovered && (
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <div className="bg-black/30 backdrop-blur-sm p-3 rounded-full opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                    <ArrowRight className="text-white" size={20} />
                 </div>
             </div>
        )}
      </motion.div>

      <motion.div>
        <span className="text-[#829056] text-xs tracking-widest uppercase font-body font-semibold">
            {project.category}
        </span>
        <h3 className="font-heading text-2xl md:text-3xl text-white mt-2 mb-3 group-hover:text-[#829056] transition-colors">
            {project.title}
        </h3>
        <div className="text-xs uppercase tracking-wider text-[#CBD2A4]/60">
            {project.location} · {project.year}
        </div>
      </motion.div>
    </motion.div>
  );
});
ProjectCard.displayName = 'ProjectCard';


// 2. PROJECT DETAIL VIEW
const ProjectDetail = ({ project, onBack }: { project: Project; onBack: () => void }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div 
      className="min-h-screen w-full bg-[#1c1812] pb-24"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
    >
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 px-4 md:px-6 py-4 md:py-6 flex justify-between items-center bg-[#1c1812]/90 backdrop-blur-md border-b border-[#CBD2A4]/10">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 md:gap-3 text-[#CBD2A4] hover:text-[#829056] transition-colors group p-2 -ml-2"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="uppercase tracking-widest text-xs font-semibold">Back</span>
        </button>
        <span className="hidden md:block text-[#CBD2A4]/40 text-xs tracking-widest uppercase truncate max-w-[200px]">
          {project.title}
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12 pt-6 md:pt-8">
        
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24 mb-16 md:mb-24">
            
            {/* Video */}
            <motion.div 
              layoutId={`media-wrapper-${project.id}`}
              className="relative aspect-[3/4] md:aspect-[4/5] lg:aspect-square overflow-hidden rounded-lg bg-black/20"
            >
               <video src={project.mainVideo} autoPlay loop muted playsInline className="w-full h-full object-cover" />
            </motion.div>

            {/* Info */}
            <motion.div 
              className="flex flex-col justify-center"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
                <motion.span variants={fadeUp} className="text-[#829056] text-xs md:text-sm uppercase tracking-[0.2em] font-body font-semibold mb-3 md:mb-4">
                  {project.category} · {project.year}
                </motion.span>
                <motion.h1 variants={fadeUp} className="font-heading text-4xl md:text-5xl lg:text-7xl text-white mb-6 md:mb-8 leading-[1.1] md:leading-[0.9]">
                  {project.title}
                </motion.h1>
                <motion.div variants={fadeUp} className="mb-8 md:mb-12">
                   {project.description}
                </motion.div>
                
                <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4 md:gap-8 border-t border-[#CBD2A4]/20 pt-6 md:pt-8">
                    <div>
                        <span className="block text-[10px] md:text-xs uppercase tracking-widest text-[#CBD2A4]/40 mb-2">Location</span>
                        <span className="font-body text-sm md:text-base text-[#CBD2A4]">{project.location}</span>
                    </div>
                    <div>
                        <span className="block text-[10px] md:text-xs uppercase tracking-widest text-[#CBD2A4]/40 mb-2">Services</span>
                        <span className="font-body text-sm md:text-base text-[#CBD2A4]">Interior Design, Styling, Civil</span>
                    </div>
                </motion.div>
            </motion.div>
        </div>

        {/* Gallery Section - UPDATED TO FIX EMPTY SPACES */}
        <div className="space-y-6 md:space-y-8">
            <h3 className="font-heading text-2xl md:text-3xl text-white mb-4 md:mb-8">Visual Journey</h3>
            
            {/* Switched to GRID instead of COLUMNS to force alignment */}
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "100px" }} 
            >
                {project.galleryImages.map((img, idx) => (
                    <motion.div 
                        key={idx} 
                        variants={fadeUp}
                        // aspect-[3/4] forces uniform height for all cells
                        className="relative group overflow-hidden bg-white/5 rounded-sm aspect-[3/4]"
                    >
                        <img 
                            src={img} 
                            alt={`Detail ${idx}`} 
                            loading="lazy"
                            decoding="async"
                            // h-full w-full object-cover ensures image fills the box perfectly
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 will-change-transform block"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 hidden md:block" />
                    </motion.div>
                ))}
            </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

// -------------------- MAIN COMPONENT --------------------
export default function Portfolio({ onNavigate }: PortfolioProps) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <div className="w-full bg-[#1c1812] text-[#CBD2A4] min-h-screen">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Montserrat:wght@300;400;500;600&display=swap');
        .font-heading { font-family: 'Cormorant Garamond', serif; }
        .font-body { font-family: 'Montserrat', sans-serif; }
      `}</style>

      <AnimatePresence mode="wait">
        {selectedProject ? (
          <ProjectDetail 
            key="detail" 
            project={selectedProject} 
            onBack={() => setSelectedProject(null)} 
          />
        ) : (
          <motion.div 
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="w-full pt-16 md:pt-24 pb-24"
          >
            <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-24">
              <div className="text-center mb-12 md:mb-20">
                <span className="text-[#829056] text-xs uppercase tracking-[0.25em] font-body font-semibold">
                  Our Work
                </span>
                <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl text-white mt-4">
                  Selected Portfolio
                </h1>
                <p className="max-w-xl mx-auto mt-4 md:mt-6 text-sm md:text-base text-[#CBD2A4]/70 font-body px-4">
                  A curation of bespoke living spaces and architectural endeavors in Jaipur.
                </p>
              </div>

              {/* Filters */}
              <div className="flex justify-center flex-wrap gap-4 md:gap-8 mb-12 md:mb-20 border-b border-[#CBD2A4]/10 pb-6">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveFilter(cat)}
                    className={`text-[10px] md:text-xs uppercase tracking-widest font-body transition-all py-2 px-1 ${
                      activeFilter === cat
                        ? 'text-[#829056] font-semibold scale-110'
                        : 'text-[#CBD2A4]/60 hover:text-[#CBD2A4]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Main Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 md:gap-y-16">
                <AnimatePresence mode='popLayout'>
                  {filteredProjects.map((project) => (
                    <ProjectCard 
                        key={project.id} 
                        project={project} 
                        onSelect={setSelectedProject} 
                    />
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}