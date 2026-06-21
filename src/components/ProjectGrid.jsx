import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data';

export default function ProjectGrid() {
  return (
    <section className="py-24 px-6 md:px-24 max-w-7xl mx-auto">
      <h2 className="text-xs font-mono text-muted uppercase tracking-widest mb-12">Selected Works</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef(null);

  const handleHoverStart = () => {
    setIsHovered(true);
    if (videoRef.current) videoRef.current.play().catch(() => {});
  };

  const handleHoverEnd = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <motion.div 
      className="group cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      onMouseEnter={handleHoverStart}
      onMouseLeave={handleHoverEnd}
    >
      <div className="relative aspect-video w-full bg-surface overflow-hidden rounded-lg mb-4 border border-neutral-900">
        {/* Video Overlay on Hover */}
        <video 
          ref={videoRef}
          src={project.videoUrl} 
          loop 
          muted 
          playsInline
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 z-10 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        />
        
        {/* Fallback Static Thumbnail */}
        <img 
          src={project.thumbnail} 
          alt={project.title} 
          className="absolute inset-0 w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex justify-between items-baseline">
        <h3 className="text-xl font-medium tracking-tight group-hover:text-neutral-300 transition-colors">
          {project.title}
        </h3>
        <span className="text-xs font-mono text-muted">{project.category}</span>
      </div>
    </motion.div>
  );
}