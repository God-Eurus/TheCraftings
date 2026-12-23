import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import Breadcrumbs from '../components/Breadcrumbs';
import { draw, reveal, rise, sequence, settle, unveil } from '../reveal';

// -------------------- TYPES --------------------
interface Project {
  id: string;
  title: string;
  category: string;
  summary: string;
  coverImages: [string, string, string]; // large cover, then two detail shots
  mainVideo: string;
  galleryImages: string[]; // the photos not already used as the cover or in notes
  year: string;
  location: string;
  intro: string;
  notes: { title: string; text: string; image: string }[];
}

interface PortfolioProps {
  projectId?: string;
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
    galleryImages: ['/images/IMG_3728.jpg', '/images/IMG_3731.jpg'],
    intro: "Welcome to The Mathur's Apartment, a 3BHK where we ditched the \"standard\" look for 100% custom design.",
    notes: [
      { title: 'The Vibe', text: 'Earthy and textured, featuring different limestone finishes on the walls and one-of-a-kind furniture.', image: '/images/IMG_3732.jpg' },
      { title: 'The Connector', text: 'The path connecting the rooms sets a nostalgic tone with tinted mirrors and beautiful hanging lights.', image: '/images/IMG_3733.jpg' },
      { title: 'The Request', text: 'A special demand for the daughter’s room—we delivered a vibrant, pink-themed haven designed just for her.', image: '/images/IMG_3735.jpg' },
      { title: 'The Escape', text: 'The balcony features a custom open bar blending rustic stone walls with eco-friendly bamboo and cane furniture.', image: '/images/IMG_3730.jpg' },
    ],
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
      '/images/IMG_3742.jpg', '/images/IMG_3741.jpg', '/images/IMG_3737.jpg',
      '/images/IMG_3745.jpg', '/images/IMG_3744.jpg', '/images/IMG_3736.jpg',
    ],
    intro: "We reimagined a completely empty shell into a curated multidesigner boutique. A defining feature was the integration of the store's own exquisite fabrics into the interior styling.",
    notes: [
      { title: 'The Groundwork', text: 'Started with core civil upgrades to prepare the blank canvas.', image: '/images/IMG_3740.jpg' },
      { title: 'The Moodboards', text: 'Explored multiple moodboards to dial in the specific aesthetic.', image: '/images/IMG_8669.jpg' },
      { title: 'The Curtains', text: 'Renovated flooring and walls, utilizing grand curtains to create an illusion of height.', image: '/images/IMG_3739.jpg' },
      { title: 'The Result', text: 'A spacious, texture-rich environment with a distinct vintage touch.', image: '/images/IMG_3743.jpg' },
    ],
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
    galleryImages: [
      '/images/IMG_3795.jpg', '/images/IMG_3802.jpg', '/images/IMG_3806.jpg',
      '/images/IMG_3799.jpg', '/images/IMG_3798.jpg', '/images/IMG_3800.jpg',
      '/images/IMG_3803.jpg', '/images/IMG_3804.jpg', '/images/IMG_3797.jpg',
    ],
    intro: 'A complete structural renovation focusing on modernizing the workspace flow while retaining the integrity of the original architecture.',
    notes: [],
  },
];

// -------------------- ANIMATION VARIANTS --------------------
const pageVariants: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.4 } },
  exit: { opacity: 0, y: -50, transition: { duration: 0.4 } }
};

// -------------------- SUB-COMPONENTS --------------------

// 1. PROJECT ROW
const ProjectRow = ({ project, flip }: { project: Project; flip: boolean }) => {
  const [cover, ...details] = project.coverImages;

  return (
    <motion.a
      href={`#Portfolio/${project.id}`}
      className="group grid lg:grid-cols-12 gap-3 lg:gap-4 items-stretch"
      {...sequence}
    >
      <motion.div variants={unveil} className={`lg:col-span-5 aspect-[4/5] md:aspect-square lg:aspect-[4/5] xl:aspect-[9/10] overflow-hidden bg-white/5 ${flip ? 'lg:order-3' : ''}`}>
        <motion.div variants={settle} className="w-full h-full">
          <img
            src={cover}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
          />
        </motion.div>
      </motion.div>

      <div className={`lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-3 lg:gap-4 ${flip ? 'lg:order-2' : ''}`}>
        {details.map((img) => (
          <motion.div key={img} variants={unveil} className="relative aspect-square lg:aspect-auto overflow-hidden bg-white/5">
            <img src={img} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105" />
          </motion.div>
        ))}
      </div>

      <motion.div variants={rise} className={`lg:col-span-4 flex flex-col justify-end pt-4 lg:pt-0 ${flip ? 'lg:order-1 lg:pr-10' : 'lg:pl-10'}`}>
        <h2 className="font-heading lining-nums text-heading text-white group-hover:text-[#CBD2A4] transition-colors">
          {project.title}
        </h2>
        <p className="font-body text-sm text-[#CBD2A4]/70 mt-3">
          {project.category}, {project.year}<br />
          {project.location}
        </p>
        <p className="font-body text-copy text-[#CBD2A4]/90 mt-6 max-w-sm">
          {project.summary}
        </p>
        <span className="font-body text-sm font-medium text-white inline-flex items-center gap-2 mt-8 pb-1 border-b border-[#829056] self-start">
          View project
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </span>
      </motion.div>
    </motion.a>
  );
};


// 2. PROJECT DETAIL VIEW
const ProjectDetail = ({ project }: { project: Project }) => {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const facts = [
    ['Location', project.location],
    ['Year', project.year],
    ['Type', project.category],
    ['Services', 'Interior Design, Styling, Civil'],
  ];

  return (
    <motion.article
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
    >
      <Breadcrumbs parent="Portfolio" current={project.title} />
      <div className="max-w-[88rem] mx-auto px-6 lg:px-16 pt-3 pb-24">
        {/* Opening: title and facts frame the media's height on desktop; on phones the media sits between them */}
        <motion.div {...sequence} className="grid gap-6 lg:gap-x-16 lg:grid-cols-[5fr_7fr] lg:grid-rows-[auto_1fr]">
          <motion.header variants={rise}>
            <h1 className="font-heading lining-nums text-display text-white text-balance">{project.title}</h1>
            <p className="font-body text-copy text-[#CBD2A4] max-w-md mt-3 lg:mt-5">{project.intro}</p>
          </motion.header>

          {/* Everything was shot upright, so the clip and the cover stand side by side almost uncropped */}
          <div className="grid grid-cols-2 gap-3 lg:gap-4 aspect-square lg:aspect-[21/20] lg:max-h-[calc(100vh-11rem)] w-full lg:col-start-2 lg:row-start-1 lg:row-span-2">
            <motion.video variants={unveil} src={project.mainVideo} autoPlay loop muted playsInline className="w-full h-full min-h-0 object-cover bg-white/5" />
            <motion.img variants={unveil} src={project.coverImages[0]} alt={project.title} className="w-full h-full min-h-0 object-cover bg-white/5" />
          </div>

          <motion.dl {...sequence} className="lg:self-end font-body text-sm border-b border-[#CBD2A4]/15">
            {facts.map(([label, value]) => (
              <motion.div key={label} variants={rise} className="relative flex justify-between gap-6 py-3 xl:py-5">
                <dt className="text-[#CBD2A4]/70">
                  <motion.span variants={draw} className="absolute top-0 inset-x-0 h-px bg-[#CBD2A4]/15 origin-left" aria-hidden />
                  {label}
                </dt>
                <dd className="text-white text-right">{value}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </motion.div>

        {project.notes.length > 0 && (
          <section className="mt-20 lg:mt-28">
            <motion.h2 {...reveal} className="font-heading text-title text-white">The Story</motion.h2>
            <div className="mt-8 lg:mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
              {project.notes.map((note) => (
                <motion.div key={note.title} {...sequence} className="flex items-center gap-5 md:block">
                  <motion.div variants={unveil} className="w-2/5 md:w-full shrink-0 aspect-[3/4] overflow-hidden bg-white/5">
                    <motion.img variants={settle} src={note.image} alt="" loading="lazy" className="w-full h-full object-cover" />
                  </motion.div>
                  <motion.div variants={rise} className="md:mt-5 md:pr-4">
                    <h3 className="font-heading text-card text-white">{note.title}</h3>
                    <p className="font-body text-sm leading-relaxed text-[#CBD2A4]/80 mt-2">{note.text}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Rows always fill the width: a row with fewer photos simply shows them wider */}
        <section className="mt-20 lg:mt-28">
          <motion.h2 {...reveal} className="font-heading text-title text-white">More Photos</motion.h2>
          <div className="mt-8 lg:mt-10 flex flex-wrap gap-3 lg:gap-4">
            {project.galleryImages.map((img, i) => (
              <motion.div key={img} {...sequence} className="grow basis-[40%] md:basis-[30%] h-64 md:h-80 lg:h-[26rem] xl:h-[34rem]">
                <motion.div variants={unveil} className="w-full h-full overflow-hidden bg-white/5">
                  <img
                    src={img}
                    alt={`${project.title}, photo ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 motion-safe:hover:scale-105"
                  />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </section>

        <motion.a {...reveal} href={`#Portfolio/${next.id}`} className="group mt-20 lg:mt-28 pt-8 border-t border-[#CBD2A4]/15 flex items-end justify-between gap-6">
          <span>
            <span className="block font-body text-sm text-[#CBD2A4]/70">Next project</span>
            <span className="block font-heading lining-nums text-title text-white group-hover:text-[#CBD2A4] transition-colors mt-2">{next.title}</span>
          </span>
          <ArrowRight size={28} className="shrink-0 mb-1.5 text-[#CBD2A4] group-hover:translate-x-2 transition-transform" />
        </motion.a>
      </div>
    </motion.article>
  );
};

// -------------------- MAIN COMPONENT --------------------
export default function Portfolio({ projectId }: PortfolioProps) {
  const selectedProject = projects.find((p) => p.id === projectId);

  return (
    <div className="w-full bg-[#1c1812] text-[#CBD2A4] min-h-screen">

      <AnimatePresence mode="wait">
        {selectedProject ? (
          <ProjectDetail key={selectedProject.id} project={selectedProject} />
        ) : (
          <motion.div 
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="w-full pb-24"
          >
            <Breadcrumbs current="Portfolio" />
            <div className="max-w-[88rem] mx-auto px-6 lg:px-16 pt-3">
              <motion.div {...sequence} className="mb-8 md:flex md:items-end md:justify-between md:gap-12">
                <motion.h1 variants={rise} className="font-heading text-display text-white">
                  Selected Portfolio
                </motion.h1>
                <motion.p variants={rise} className="max-w-sm mt-5 md:mt-0 text-copy text-[#CBD2A4]/80 font-body">
                  A curation of bespoke living spaces and architectural endeavors in Jaipur.
                </motion.p>
              </motion.div>

              <div className="space-y-16 lg:space-y-24">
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