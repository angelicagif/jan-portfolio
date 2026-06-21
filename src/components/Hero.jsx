import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center px-6 md:px-24 max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="text-sm font-mono tracking-widest text-muted uppercase block mb-4">
          3D Artist & VFX Director
        </span>
        <h1 className="text-5xl md:text-8xl font-bold tracking-tight leading-none mb-6">
          JAN HEBEIN
        </h1>
        <p className="text-xl md:text-2xl text-muted max-w-2xl font-light leading-relaxed">
          Creating high-fidelity 3D visuals, cinematic VFX simulations, and procedural digital environments.
        </p>
      </motion.div>
      
      {/* Scroll indicator with subtle anti-gravity float animation */}
      <motion.div 
        animate={{ y: [0, -12, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
        className="absolute bottom-12 left-6 md:left-24 text-xs font-mono text-muted tracking-widest"
      >
        ↓ SCROLL TO EXPLORE
      </motion.div>
    </section>
  );
}