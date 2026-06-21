import { useState, useEffect, useRef } from 'react';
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
// Keep your existing App component exactly as it is, just replace the GridCard component below:
function GridCard({ cat }) {
  return (
    <motion.div 
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="aspect-square w-full max-w-[280px] mx-auto bg-[#0b0b0b] border border-[#141414] hover:border-neutral-800 rounded-xl p-6 flex flex-col justify-between items-center relative group cursor-pointer transition-colors duration-300 shadow-2xl overflow-hidden"
    >
      {/* Visual Dynamic Asset Box */}
      <div className="w-full flex-1 flex items-center justify-center text-neutral-600 group-hover:text-neutral-200 transition-colors duration-300 relative">
        
        {/* INTERACTIVE INTERACTIVE 3D WIREFRAME MESH WIDGET */}
        {cat.iconType === 'cube' && <Wireframe3D />}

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

        {cat.iconType === 'stars' && <ParticleCanvas />}
        
      </div>

      {/* Text Context Footer */}
      <div className="text-center w-full mt-2 relative z-10">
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

// Sub-Component: Mathematical Interactive Particle Engine
function ParticleCanvas() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: null, y: null, radius: 60 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Set internal resolution matching its container size
    canvas.width = 200;
    canvas.height = 200;

    let animationFrameId;
    const particlesArray = [];
    const numberOfParticles = 45;

    // Build the structural data for individual points
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.5;
        // Float velocities
        this.vx = (Math.random() - 0.5) * 0.4; 
        this.vy = (Math.random() - 0.5) * 0.4;
        // Cache original values to snap back smoothly
        this.baseX = this.x;
        this.baseY = this.y;
        this.density = (Math.random() * 10) + 2;
      }

      draw() {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
      }

      update() {
        // Calculate vector distance from point to mouse pointer coordinates
        if (mouseRef.current.x !== null && mouseRef.current.y !== null) {
          let dx = mouseRef.current.x - this.x;
          let dy = mouseRef.current.y - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < mouseRef.current.radius) {
            // Accelerate vector physics based on proximity
            let forceDirectionX = dx / distance;
            let forceDirectionY = dy / distance;
            let maxForce = (mouseRef.current.radius - distance) / mouseRef.current.radius;
            let force = maxForce * 1.5; // Controls raw gravity snap speed
            
            this.x += forceDirectionX * force;
            this.y += forceDirectionY * force;
          } else {
            // Calmly drift back or continue natural path
            this.x += this.vx;
            this.y += this.vy;
          }
        } else {
          this.x += this.vx;
          this.y += this.vy;
        }

        // Keep bounds inside the thumbnail window box
        if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
        if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
      }
    }

    // Initialize array list
    for (let i = 0; i < numberOfParticles; i++) {
      particlesArray.push(new Particle());
    }

    // Continuous Animation loop execution loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
      }
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    // Event hooks tracking context relative layout shifts
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = null;
      mouseRef.current.y = null;
    };

    const parentElement = canvas.parentElement;
    parentElement.addEventListener('mousemove', handleMouseMove);
    parentElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationFrameId);
      parentElement.removeEventListener('mousemove', handleMouseMove);
      parentElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="w-[200px] h-[200px] pointer-events-none mix-blend-screen"
    />
  );
}
// Sub-Component: 3D Mathematical Projection Engine (No Three.js needed)
function Wireframe3D() {
  const canvasRef = useRef(null);
  const targetRotation = useRef({ x: 0, y: 0 });
  const currentRotation = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    canvas.width = 200;
    canvas.height = 200;

    // Define 3D Math Vertices (X, Y, Z coordinates for a 3D Polyhedral Cube)
    const size = 45;
    const vertices = [
      { x: -size, y: -size, z: -size },
      { x: size, y: -size, z: -size },
      { x: size, y: size, z: -size },
      { x: -size, y: size, z: -size },
      { x: -size, y: -size, z: size },
      { x: size, y: -size, z: size },
      { x: size, y: size, z: size },
      { x: -size, y: size, z: size }
    ];

    // Wireframe connection mappings connecting the points
    const edges = [
      [0, 1], [1, 2], [2, 3], [3, 0], // Back face structural lines
      [4, 5], [5, 6], [6, 7], [7, 4], // Front face structural lines
      [0, 4], [1, 5], [2, 6], [3, 7]  // Connecting crossbeams
    ];

    let animationId;

    const project = (x, y, z, angleX, angleY) => {
      // Rotate 3D points mathematically using Sin/Cos matrix translations
      let radX = angleX;
      let radY = angleY;

      // Y-axis Rotation matrix calculation
      let cosY = Math.cos(radY);
      let sinY = Math.sin(radY);
      let x1 = x * cosY - z * sinY;
      let z1 = x * sinY + z * cosY;

      // X-axis Rotation matrix calculation
      let cosX = Math.cos(radX);
      let sinX = Math.sin(radX);
      let y2 = y * cosX - z1 * sinX;
      let z2 = y * sinX + z1 * cosX;

      // Focal perspective scaling (makes it feel 3D via structural depth contraction)
      const focalLength = 300;
      const scale = focalLength / (focalLength + z2);
      
      return {
        x: x1 * scale + canvas.width / 2,
        y: y2 * scale + canvas.height / 2
      };
    };

    const drawLoop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Smooth interpolation easing so the mesh drifts perfectly behind the cursor
      currentRotation.current.x += (targetRotation.current.x - currentRotation.current.x) * 0.1;
      currentRotation.current.y += (targetRotation.current.y - currentRotation.current.y) * 0.1;

      // Project all vertices coordinates safely
      const projected = vertices.map(v => 
        project(v.x, v.y, v.z, currentRotation.current.x, currentRotation.current.y)
      );

      // Render structural clean wireframe paths
      ctx.strokeStyle = 'rgba(64, 64, 64, 0.4)'; // Default elegant dark gray lines
      if (canvas.parentElement.matches(':hover')) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)'; // Glow white instantly on mouse hover
      }
      ctx.lineWidth = 1;
      ctx.beginPath();

      edges.forEach(([start, end]) => {
        ctx.moveTo(projected[start].x, projected[start].y);
        ctx.lineTo(projected[end].x, projected[end].y);
      });

      ctx.stroke();

      // Render micro structural data nodes at vertices junctions
      ctx.fillStyle = canvas.parentElement.matches(':hover') ? '#ffffff' : '#333333';
      projected.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();
      });

      animationId = requestAnimationFrame(drawLoop);
    };

    drawLoop();

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left - canvas.width / 2;
      const mouseY = e.clientY - rect.top - canvas.height / 2;

      // Map limits for tilt axis calculations
      targetRotation.current.y = (mouseX / (canvas.width / 2)) * 0.75;
      targetRotation.current.x = -(mouseY / (canvas.height / 2)) * 0.75;
    };

    const handleMouseLeave = () => {
      // Standard mathematical fallback baseline rotation path when cursor exits
      targetRotation.current.x = 0.3;
      targetRotation.current.y = 0.5;
    };

    // Trigger initial elegant alignment angle rotation
    handleMouseLeave();

    const parentElement = canvas.parentElement;
    parentElement.addEventListener('mousemove', handleMouseMove);
    parentElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      parentElement.removeEventListener('mousemove', handleMouseMove);
      parentElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="w-[200px] h-[200px] pointer-events-none transition-all duration-300"
    />
  );
}