import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { categories } from './data';

export default function App() {
  const [time, setTime] = useState('');

  // Live clock matching Jan's header status
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour12: true, timeZone: 'CET' }) + ' CET');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#070707] text-[#e5e5e5] flex flex-col-reverse lg:flex-row p-6 md:p-12 lg:p-20 gap-12 font-sans overflow-x-hidden antialiased selection:bg-neutral-800 selection:text-white">
      
      {/* LEFT SIDE: THE INTERACTIVE DASHBOARD GRID */}
      <div className="w-full lg:w-[55%] grid grid-cols-1 sm:grid-cols-2 gap-6 items-center justify-center h-fit self-center">
        {categories.map((cat) => (
          <GridCard key={cat.id} cat={cat} />
        ))}
      </div>

      {/* RIGHT SIDE: THE PROFILE PANEL (Fixed on large screens) */}
      <div className="w-full lg:w-[45%] flex flex-col justify-center lg:pl-12 lg:sticky lg:top-20 h-fit">
        
        {/* Avatar & Status Bar */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full overflow-hidden border border-neutral-800 bg-neutral-900">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200" // Replace with your portrait
              className="w-full h-full object-cover grayscale brightness-90"
              alt="Profile Avatar"
            />
          </div>
          <div className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-neutral-300">ALWAYS EXPLORING!</span>
            </div>
            <div>AUSTRIA / {time || '10:41:26 PM CET'}</div>
          </div>
        </div>

        {/* Minimal Control Row */}
        <div className="flex items-center gap-6 text-[11px] font-mono text-neutral-500 mb-8 border-b border-neutral-900 pb-4">
          <label className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors">
            <input type="checkbox" defaultChecked className="accent-neutral-700 h-3 w-3 bg-black rounded" />
            DARK
          </label>
          <span className="cursor-pointer hover:text-white transition-colors">CTRL+K</span>
          <a href="mailto:contact@domain.com" className="text-neutral-300 hover:text-white transition-colors flex items-center gap-1">
            GET IN TOUCH <span className="text-[9px]">→</span>
          </a>
        </div>

        {/* Bio Block */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-white tracking-tight mb-1">
            Jan Hebein.
          </h1>
          <h2 className="text-lg text-neutral-400 font-light tracking-wide mb-6">
            Creative Technologist.
          </h2>
          <p className="text-neutral-400 font-light leading-relaxed text-sm max-w-md">
            <span className="text-white font-medium">3D & Code.</span> I don’t follow categories. I just build what I like. Blending technical art with visual storytelling to see what works. Execute and ignore the noise. No categories.
          </p>
        </div>

        {/* Navigation / Action */}
        <button className="w-fit text-xs font-mono tracking-widest text-neutral-500 hover:text-white transition-colors mb-12 flex items-center gap-2">
          MORE ABOUT ME <span className="text-[9px] text-neutral-600">+</span>
        </button>

        {/* Skill Tags Footer */}
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-[9px] font-mono text-neutral-600 uppercase tracking-widest mb-8">
          <span>GAME CINEMATICS</span>
          <span>TECHNICAL VISUALIZATION</span>
          <span>PROCEDURAL SETUPS</span>
          <span>CREATIVE DIRECTION</span>
          <span>AUTOMATION</span>
          <span>TECH ART</span>
          <span>VISUAL SYSTEMS</span>
        </div>

        {/* Social Bar */}
        <div className="flex items-center gap-5 text-neutral-500 border-t border-neutral-900 pt-6">
          <button className="text-[10px] font-mono border border-neutral-800 rounded-full px-3 py-1 bg-neutral-950 hover:text-white hover:border-neutral-700 transition-all">
            ⚃ LIBRARY
          </button>
          {['X', 'IG', 'YT', 'G', 'GH'].map((soc) => (
            <a key={soc} href="#" className="text-xs font-mono hover:text-white transition-colors tracking-tighter">
              {soc}
            </a>
          ))}
        </div>

      </div>
    </div>
  );
}

// THE INTERACTIVE SUB-GRID APP COMPONENT
function GridCard({ cat }) {
  return (
    <motion.div 
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="aspect-square w-full max-w-[280px] mx-auto bg-[#0b0b0b] border border-[#141414] hover:border-neutral-800 rounded-xl p-6 flex flex-col justify-between items-center relative group cursor-pointer transition-colors duration-300 shadow-2xl"
    >
      {/* Decorative Outer Subtle Vignette */}
      <div className="absolute inset-0 rounded-xl bg-radial-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Visual Dynamic Asset Box */}
      <div className="w-full flex-1 flex items-center justify-center text-neutral-600 group-hover:text-neutral-200 transition-colors duration-300">
        {cat.iconType === 'cube' && (
          <div className="w-14 h-14 border border-dashed border-neutral-800 group-hover:border-neutral-500 group-hover:rotate-45 transition-all duration-700 flex items-center justify-center rounded">
            <span className="text-[10px] font-mono text-neutral-700">3D</span>
          </div>
        )}

        {cat.iconType === 'code' && (
          <div className="font-mono text-[10px] text-left leading-relaxed text-neutral-700 group-hover:text-emerald-500/80 transition-colors">
            <div>&gt; npm run</div>
            <div className="text-white">building...</div>
            <div className="text-[9px] text-neutral-600 mt-1">{cat.status}</div>
          </div>
        )}

        {cat.iconType === 'lens' && (
          <div className="flex flex-col gap-1 items-center justify-center">
            <div className="w-8 h-3 border border-neutral-800 group-hover:border-neutral-500 rounded-full transition-colors" />
            <div className="w-12 h-4 border border-neutral-800 group-hover:border-neutral-500 rounded-full transition-colors" />
            <div className="w-8 h-3 border border-neutral-800 group-hover:border-neutral-500 rounded-full transition-colors" />
          </div>
        )}

        {cat.iconType === 'stars' && (
          <div className="relative flex items-center justify-center animate-spin-slow">
            <div className="absolute w-1.5 h-1.5 bg-white rounded-full blur-[1px]" />
            <div className="w-10 h-10 border border-dotted border-neutral-800 rounded-full group-hover:scale-125 transition-transform duration-500" />
          </div>
        )}
      </div>

      {/* Text Context Footer */}
      <div className="text-center w-full mt-2">
        <h3 className="text-[11px] font-mono tracking-[0.2em] text-neutral-400 group-hover:text-white transition-colors">
          {cat.title}
        </h3>
        {cat.iconType !== 'code' && (
          <p className="text-[9px] font-mono text-neutral-600 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {cat.subtitle}
          </p>
        )}
      </div>
    </motion.div>
  );
}