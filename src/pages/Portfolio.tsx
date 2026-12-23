import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';

// -------------------- TYPES --------------------
interface Project {
  id: string;
  title: string;
  category: string;
  summary: string;
  coverImages: [string, string, string]; // large cover, then two detail shots
  mainVideo: string;
  galleryImages: string[];
  year: string;
  location: string;
  description: React.ReactNode;
}

interface PortfolioProps {
  projectId?: string;
  onNavigate: (page: string) => void;
}

// -------------------- DATA --------------------
const projects: Project[] = [
  {
    id: '1',
    title: "The Mathur's Apartment",
    category: 'Residential',
    year: '2024',
    location: 'Narayan Vihar, Jaipur',
    summary: "A 3BHK in earthy limestone textures, with one-of-a-kind furniture and a balcony bar in stone, bamboo and cane.",
    coverImages: ['/images/IMG_3727.jpg', '/images/IMG_3732.jpg', '/images/IMG_3730.jpg'],
    mainVideo: '/videos/pv1.mp4',
    galleryImages: [
      "/images/IMG_3730.jpg", "/images/IMG_3732.jpg", "/images/IMG_3733.jpg",
      "/images/IMG_3735.jpg", "/images/IMG_3727.jpg", "/images/IMG_3728.jpg",
      "/images/IMG_3731.jpg"
    ],
    description: (
      <div className="space-y-6">
        <p className="font-body text-[#CBD2A4]/80 leading-relaxed text-base md:text-lg">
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
    summary: "An empty shell turned vintage-inspired boutique, styled with the store's own fabrics and grand, sweeping curtains.",
    coverImages: ['/images/IMG_3738.jpg', '/images/IMG_3739.jpg', '/images/IMG_3742.jpg'],
    mainVideo: '/videos/pv2.mp4',
    galleryImages: [
      "/images/IMG_3744.jpg", "/images/IMG_8669.jpg", "/images/IMG_3742.jpg","/images/IMG_3743.jpg", "/images/IMG_3741.jpg", "/images/IMG_3745.jpg", "/images/IMG_3736.jpg","/images/IMG_3737.jpg", "/images/IMG_3738.jpg","/images/IMG_3739.jpg", "/images/IMG_3740.jpg"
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
    summary: "A full structural renovation that modernised the workspace flow and kept the integrity of the original architecture.",
    coverImages: ['/images/IMG_3794.jpg', '/images/IMG_3795.jpg', '/images/IMG_3802.jpg'],
    mainVideo: '/videos/pv3.mp4',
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

// -------------------- ANIMATION VARIANTS --------------------
const pageVariants: Variants = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -50, transition: { duration: 0.4 } }
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } }
};

const fadeUp: Variants = {
  initial: { opacity: 0, y: 30, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
};

// -------------------- SUB-COMPONENTS --------------------

// 1. PROJECT ROW
const ProjectRow = ({ project, flip }: { project: Project; flip: boolean }) => {
  const [cover, ...details] = project.coverImages;

  return (
    <motion.a
      href={`#Portfolio/${project.id}`}
      className="group grid lg:grid-cols-12 gap-3 lg:gap-4 items-stretch"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className={`lg:col-span-5 aspect-[4/5] overflow-hidden bg-white/5 ${flip ? 'lg:order-3' : ''}`}>
        <img
          src={cover}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className={`lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-3 lg:gap-4 ${flip ? 'lg:order-2' : ''}`}>
        {details.map((img) => (
          <div key={img} className="relative aspect-square lg:aspect-auto overflow-hidden bg-white/5">
            <img src={img} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        ))}
      </div>

      <div className={`lg:col-span-4 flex flex-col justify-end pt-4 lg:pt-0 ${flip ? 'lg:order-1 lg:pr-10' : 'lg:pl-10'}`}>
        <h2 className="font-heading lining-nums text-4xl lg:text-5xl leading-[1.05] text-white group-hover:text-[#CBD2A4] transition-colors">
          {project.title}
        </h2>
        <p className="font-body text-sm text-[#CBD2A4]/70 mt-3">
          {project.category}, {project.year}<br />
          {project.location}
        </p>
        <p className="font-body text-sm md:text-base leading-relaxed text-[#CBD2A4]/90 mt-6 max-w-sm">
          {project.summary}
        </p>
        <span className="font-body text-sm font-medium text-white inline-flex items-center gap-2 mt-8 pb-1 border-b border-[#829056] self-start">
          View project
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </span>
      </div>
    </motion.a>
  );
};


// 2. PROJECT DETAIL VIEW
const ProjectDetail = ({ project, onBack }: { project: Project; onBack: () => void }) => {
  return (
    <motion.div 
      className="min-h-screen w-full bg-[#1c1812] pt-[84px] pb-24"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
    >
      {/* Sticks below the fixed site nav (68px tall once scrolled) */}
      <div className="sticky top-[68px] z-40 px-4 md:px-6 py-2 flex justify-between items-center bg-[#1c1812]/90 backdrop-blur-md border-b border-[#CBD2A4]/10">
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
                            alt={`${project.title}, photo ${idx + 1}`} 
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
export default function Portfolio({ projectId, onNavigate }: PortfolioProps) {
  const selectedProject = projects.find((p) => p.id === projectId);

  return (
    <div className="w-full bg-[#1c1812] text-[#CBD2A4] min-h-screen">

      <AnimatePresence mode="wait">
        {selectedProject ? (
          <ProjectDetail 
            key="detail" 
            project={selectedProject} 
            onBack={() => onNavigate('Portfolio')} 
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
            <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 md:pt-20">
              <div className="mb-12 md:mb-20 md:flex md:items-end md:justify-between md:gap-12">
                <h1 className="font-heading text-5xl md:text-7xl text-white leading-none">
                  Selected Portfolio
                </h1>
                <p className="max-w-sm mt-5 md:mt-0 text-sm md:text-base leading-relaxed text-[#CBD2A4]/80 font-body">
                  A curation of bespoke living spaces and architectural endeavors in Jaipur.
                </p>
              </div>

              <div className="space-y-20 lg:space-y-32">
                {projects.map((project, i) => (
                  <ProjectRow key={project.id} project={project} flip={i % 2 === 1} />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}