import Hero from './components/Hero';
import ProjectGrid from './components/ProjectGrid';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <div className="relative min-h-screen selection:bg-white selection:text-black">
      {/* Cinematic Top Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-[2px] bg-white origin-left z-50" style={{ scaleX }} />
      
      {/* Minimal Header */}
      <header className="fixed top-0 left-0 w-full z-40 flex justify-between items-center p-6 md:px-24 mix-blend-difference">
        <a href="#" className="font-bold text-lg tracking-widest text-white">JH.</a>
        <a href="mailto:youremail@domain.com" className="text-xs font-mono tracking-wider text-neutral-400 hover:text-white transition-colors">
          GET IN TOUCH
        </a>
      </header>

      <main>
        <Hero />
        <ProjectGrid />
      </main>

      {/* Basic Footer */}
      <footer className="py-12 border-t border-neutral-900 px-6 md:px-24 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs font-mono text-muted gap-4">
        <div>© {new Date().getFullYear()} Jan Hebein Inspired Portfolio</div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">ArtStation</a>
          <a href="#" className="hover:text-white transition-colors">YouTube</a>
          <a href="#" className="hover:text-white transition-colors">Behance</a>
        </div>
      </footer>
    </div>
  );
}