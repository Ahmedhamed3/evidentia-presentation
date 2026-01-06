import React, { useState, useEffect, useRef } from 'react';
import { Shield, Lock, Server, Network, Database, ChevronRight, ChevronLeft, FileText, User, Share2, Activity, Cpu, Layers, Link2 } from 'lucide-react';

// --- Styles & Animations ---
const Styles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&display=swap');
    @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@300;500;700&display=swap');

    /* --- General Animations --- */
    @keyframes slideUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes float {
      0% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
      100% { transform: translateY(0px); }
    }
    @keyframes pulseSlow {
      0%, 100% { opacity: 0.3; transform: scale(1); }
      50% { opacity: 0.6; transform: scale(1.05); }
    }
    @keyframes gridMove {
      0% { transform: perspective(500px) rotateX(60deg) translateY(0); }
      100% { transform: perspective(500px) rotateX(60deg) translateY(40px); }
    }
    @keyframes spin3D {
      from { transform: rotateX(0deg) rotateY(0deg); }
      to { transform: rotateX(360deg) rotateY(360deg); }
    }
    @keyframes spinFast {
      0% { transform: rotateX(0deg) rotateY(0deg) scale(1); }
      50% { transform: rotateX(180deg) rotateY(360deg) scale(1.1); }
      100% { transform: rotateX(360deg) rotateY(720deg) scale(1); }
    }
    @keyframes spinReverse {
      from { transform: rotateX(360deg) rotateY(360deg); }
      to { transform: rotateX(0deg) rotateY(0deg); }
    }
    @keyframes morphBlob {
      0% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
      50% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
      100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
    }

    .animate-slide-up { animation: slideUp 0.6s ease-out forwards; opacity: 0; will-change: transform, opacity; }
    .animate-float { animation: float 6s ease-in-out infinite; will-change: transform; }
    .animate-pulse-slow { animation: pulseSlow 4s ease-in-out infinite; will-change: opacity, transform; }
    .animate-morph { animation: morphBlob 10s ease-in-out infinite; will-change: border-radius; }
    
    .delay-100 { animation-delay: 100ms; }
    .delay-200 { animation-delay: 200ms; }
    .delay-300 { animation-delay: 300ms; }
    .delay-500 { animation-delay: 500ms; }
    
    /* Custom Scrollbar */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { bg: transparent; }
    ::-webkit-scrollbar-thumb { background: #334155; border-radius: 3px; }

    /* --- 3D Cube Styles (Hardware Accelerated) --- */
    .cube-wrapper {
        perspective: 800px;
        position: relative;
        z-index: 50;
        will-change: transform;
    }

    .cube-container {
      width: 100px;
      height: 100px;
      position: relative;
      transform-style: preserve-3d;
      animation: spin3D 15s infinite linear;
      will-change: transform;
    }
    
    .cube-active .cube-container {
        animation: spinFast 1s ease-in-out infinite;
    }
    
    .cube-face {
      position: absolute;
      width: 100px;
      height: 100px;
      border: 2px solid rgba(34, 211, 238, 0.6);
      background: rgba(6, 182, 212, 0.1);
      /* Reduced Shadow for Performance */
      box-shadow: 0 0 10px rgba(34, 211, 238, 0.1); 
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Orbitron', sans-serif;
      font-size: 16px;
      font-weight: 700;
      color: rgba(34, 211, 238, 0.9);
      backface-visibility: hidden; /* Optimization */
    }

    .face-front  { transform: rotateY(0deg) translateZ(50px); }
    .face-back   { transform: rotateY(180deg) translateZ(50px); }
    .face-right  { transform: rotateY(90deg) translateZ(50px); }
    .face-left   { transform: rotateY(-90deg) translateZ(50px); }
    .face-top    { transform: rotateX(90deg) translateZ(50px); }
    .face-bottom { transform: rotateX(-90deg) translateZ(50px); }

    .cube-core {
      position: absolute;
      width: 40px;
      height: 40px;
      top: 30px;
      left: 30px;
      background: rgba(168, 85, 247, 0.5);
      transform-style: preserve-3d;
      animation: spinReverse 10s infinite linear;
      will-change: transform;
    }

    /* Smaller Cube Dimensions for Foreground */
    .small-cube .cube-container {
       width: 120px;
       height: 120px;
       animation: spin3D 15s infinite linear;
    }
    .small-cube .cube-face {
       width: 120px;
       height: 120px;
       font-size: 16px;
       border: 1px solid rgba(34, 211, 238, 0.6);
       background: rgba(6, 182, 212, 0.1);
       color: rgba(34, 211, 238, 1);
    }
    .small-cube .face-front  { transform: rotateY(0deg) translateZ(60px); }
    .small-cube .face-back   { transform: rotateY(180deg) translateZ(60px); }
    .small-cube .face-right  { transform: rotateY(90deg) translateZ(60px); }
    .small-cube .face-left   { transform: rotateY(-90deg) translateZ(60px); }
    .small-cube .face-top    { transform: rotateX(90deg) translateZ(60px); }
    .small-cube .face-bottom { transform: rotateX(-90deg) translateZ(60px); }
    .small-cube .cube-core {
       width: 40px;
       height: 40px;
       top: 40px;
       left: 40px;
    }

    /* --- Holographic Grid Floor (Simplified) --- */
    .grid-floor {
      position: absolute;
      bottom: -30%;
      left: -50%;
      width: 200%;
      height: 100%;
      background-image: 
        linear-gradient(rgba(34, 211, 238, 0.2) 1px, transparent 1px),
        linear-gradient(90deg, rgba(34, 211, 238, 0.2) 1px, transparent 1px);
      background-size: 50px 50px;
      transform-origin: center bottom;
      animation: gridMove 3s linear infinite;
      mask-image: linear-gradient(to top, rgba(0,0,0,1) 0%, transparent 60%);
      pointer-events: none;
      z-index: 0;
      will-change: transform;
    }
    
    .text-3d {
        text-shadow: 2px 2px 0px rgba(6, 182, 212, 0.2);
    }
  `}</style>
);

// --- Optimized 3D Tilt Card ---
const TiltCard = ({ children, className = "" }) => {
  const cardRef = useRef(null);
  const [transformStyle, setTransformStyle] = useState("");

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    requestAnimationFrame(() => {
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -3; 
        const rotateY = ((x - centerX) / centerX) * 3;
        setTransformStyle(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
    });
  };

  const handleMouseLeave = () => {
    setTransformStyle(`perspective(1000px) rotateX(0deg) rotateY(0deg)`);
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`transition-transform duration-200 ease-out preserve-3d ${className}`}
      style={{ transform: transformStyle, willChange: 'transform' }}
    >
      {children}
    </div>
  );
};

// --- Morphing Background Blob ---
const MorphingBackground = ({ currentSlide }) => {
  const colors = [
    "bg-cyan-500/10",
    "bg-red-500/10",
    "bg-purple-500/10"
  ];

  return (
    <div 
      className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] blur-[80px] rounded-full transition-colors duration-1000 ${colors[currentSlide]}`}
    />
  );
};

// --- Optimized Particle Background ---
const ParticleNetwork = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    
    const resizeCanvas = () => { 
        canvas.width = window.innerWidth; 
        canvas.height = window.innerHeight; 
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.2; 
        this.vy = (Math.random() - 0.5) * 0.2;
        this.size = Math.random() * 2 + 1;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
        if (this.y < 0) this.y = canvas.height;
        if (this.y > canvas.height) this.y = 0;
      }
      draw() {
        ctx.fillStyle = 'rgba(6, 182, 212, 0.2)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => { particles = []; for (let i = 0; i < 20; i++) particles.push(new Particle()); };
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      particles.forEach((p, i) => {
        p.update();
        ctx.moveTo(p.x, p.y);
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        
        for (let j = i + 1; j < particles.length; j++) {
          const dx = p.x - particles[j].x;
          const dy = p.y - particles[j].y;
          const distSq = dx*dx + dy*dy;
          if (distSq < 22500) { 
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
          }
        }
      });
      ctx.fillStyle = 'rgba(6, 182, 212, 0.2)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.05)';
      ctx.stroke();

      animationFrameId = requestAnimationFrame(animate);
    };
    init(); animate();
    return () => { window.removeEventListener('resize', resizeCanvas); cancelAnimationFrame(animationFrameId); };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none opacity-40" />;
};

// --- Persistent Live Cyber Cube (Header) ---
const PersistentCyberCube = ({ isTransitioning }) => (
  <div className={`cube-wrapper animate-float flex justify-center items-center ${isTransitioning ? 'cube-active' : ''}`}>
    <div className="cube-container">
      <div className="cube-face face-front">LINK</div>
      <div className="cube-face face-back">HASH</div>
      <div className="cube-face face-right"><Link2 size={30} /></div>
      <div className="cube-face face-left"><Lock size={30} /></div>
      <div className="cube-face face-top"></div>
      <div className="cube-face face-bottom"></div>
      <div className="cube-core"></div>
    </div>
  </div>
);

// --- Foreground Cyber Cube (Small) ---
const CyberCube = () => (
  <div className="relative w-32 h-32 flex items-center justify-center animate-float small-cube" style={{ transformStyle: 'preserve-3d' }}>
    <div className="cube-container">
      <div className="cube-face face-front">LINK</div>
      <div className="cube-face face-back">HASH</div>
      <div className="cube-face face-right"><Link2 size={30} /></div>
      <div className="cube-face face-left"><Lock size={30} /></div>
      <div className="cube-face face-top"></div>
      <div className="cube-face face-bottom"></div>
      <div className="cube-core"></div>
    </div>
  </div>
);

// --- Slide Component ---
const Slide = ({ children, offset, active }) => {
  let transformStyles = "";
  let opacityStyles = "";
  let zIndex = "z-10";

  if (offset === 0) {
    transformStyles = "rotateY(0deg) translateZ(0px)";
    opacityStyles = "opacity-100";
    zIndex = "z-20";
  } else if (offset === -1) {
    transformStyles = "translateX(-100%) rotateY(-90deg)"; 
    opacityStyles = "opacity-0 pointer-events-none";
  } else if (offset === 1) {
    transformStyles = "translateX(100%) rotateY(90deg)"; 
    opacityStyles = "opacity-0 pointer-events-none";
  } else {
    opacityStyles = "opacity-0 pointer-events-none";
  }

  return (
    <div 
      className={`absolute top-0 left-0 w-full h-full transition-all duration-700 ease-out ${zIndex} ${active ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      style={{ 
        transform: transformStyles,
        backfaceVisibility: 'hidden',
        willChange: 'transform, opacity'
      }}
    >
      <div className="h-full w-full px-6 pb-6 pt-32 md:px-12 md:pb-12 md:pt-40 flex flex-col justify-center relative bg-slate-900/80">
        <div className="absolute inset-4 border border-white/5 rounded-2xl pointer-events-none"></div>
        <div key={active ? 'active' : 'inactive'} className="h-full w-full flex flex-col justify-center relative z-10">
            {children}
        </div>
      </div>
    </div>
  );
};

// --- UI Components ---
const NavButton = ({ direction, onClick, disabled }) => (
  <button onClick={onClick} disabled={disabled} className={`p-3 rounded-full bg-slate-800 border border-cyan-500/30 text-cyan-400 hover:bg-slate-700 hover:text-cyan-300 transition-colors duration-200 disabled:opacity-30 disabled:cursor-not-allowed z-50`}>
    {direction === 'prev' ? <ChevronLeft size={28} /> : <ChevronRight size={28} />}
  </button>
);

// --- Slides Content ---

// Slide 1: Title Slide
const TitleSlide = () => (
  <TiltCard className="flex flex-col items-center text-center space-y-6 w-full max-w-5xl mx-auto py-6">
    
    <div className="h-4"></div>
    
    <div className="space-y-4 relative z-20">
      <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 animate-slide-up delay-200 drop-shadow-sm text-3d" style={{ fontFamily: "'Orbitron', sans-serif" }}>
        EVIDENTI<span className="text-cyan-300">Δ</span>
      </h1>
      <h2 className="text-lg md:text-2xl text-slate-300 font-light tracking-widest uppercase animate-slide-up delay-300 flex items-center justify-center gap-4" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
        <span className="w-12 h-[1px] bg-gradient-to-r from-transparent to-cyan-500"></span>
        Blockchain Evidence Management
        <span className="w-12 h-[1px] bg-gradient-to-l from-transparent to-cyan-500"></span>
      </h2>
    </div>

    <div className="mt-8 w-full animate-slide-up delay-500">
      <div className="bg-slate-900/90 p-6 rounded-2xl border border-white/10 grid grid-cols-1 md:grid-cols-2 gap-8 text-left relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-cyan-500 to-purple-500 opacity-50"></div>
        
        <div className="space-y-3">
          <h3 className="text-cyan-400 text-xs font-bold uppercase tracking-[0.2em] flex items-center gap-2 mb-4 border-b border-white/5 pb-2">
            <User size={14} /> Core Team
          </h3>
          <ul className="space-y-2">
            {['Wagd Hossam Eldin', 'Mohamed Nader Fouad', 'Yassin Amr Elhawash', 'Ahmed Hamed Elsayed', 'Aly Waleed Elhattab'].map((name, i) => (
               <li key={i} className="flex items-center gap-3 text-slate-300 hover:text-cyan-300 transition-colors duration-300 group/list text-sm">
                 <div className="w-1 h-1 bg-cyan-500/50 rounded-full group-hover/list:bg-cyan-400 group-hover/list:scale-150 transition-all"></div> 
                 <span className="font-light tracking-wide">{name}</span>
               </li>
            ))}
          </ul>
        </div>
        
        <div className="flex flex-col justify-between border-l border-white/5 pl-6 space-y-4">
          <div>
            <h3 className="text-purple-400 text-xs font-bold uppercase tracking-[0.2em] mb-3 border-b border-white/5 pb-2">Supervision</h3>
            <p className="text-white font-medium text-xl tracking-tight">Dr. Hossam Selim</p>
            <p className="text-purple-300/60 text-xs mt-1">Project Supervisor</p>
          </div>
          <div className="pt-2">
            <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Alexandria University</span>
             </div>
            <p className="text-[10px] text-slate-400 font-light">Faculty of Computer and Data Science</p>
            <p className="text-[10px] text-slate-500 mt-1 font-mono">Cyber Security Dept • 2026</p>
          </div>
        </div>
      </div>
    </div>
  </TiltCard>
);

// Slide 2: Problem vs Solution
const ProblemSolutionSlide = () => (
  <TiltCard className="h-full flex flex-col justify-center">
    <div className="mb-10 border-b border-slate-800 pb-4 animate-slide-up flex items-center justify-between" style={{ transform: 'translateZ(30px)' }}>
      <h2 className="text-4xl md:text-5xl font-bold text-white flex items-center gap-4" style={{ fontFamily: "'Orbitron', sans-serif" }}>
        <Activity className="text-red-400 animate-pulse" /> 
        <span>Challenge <span className="text-slate-600 mx-2 text-2xl">vs</span> Solution</span>
      </h2>
      <div className="px-3 py-1 bg-slate-800 rounded text-xs font-mono text-cyan-500 border border-cyan-500/20">
        SYS_STATUS: OPTIMAL
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-grow">
      {/* Traditional Systems */}
      <div className="relative bg-gradient-to-br from-red-950/20 to-slate-900/40 p-8 rounded-2xl border border-red-500/20 flex flex-col overflow-hidden animate-slide-up delay-200" style={{ transform: 'translateZ(20px)' }}>
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Server size={120} />
        </div>
        <h3 className="text-2xl font-semibold text-red-400 mb-8 flex items-center gap-3 relative z-10" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            Traditional Systems
        </h3>
        <ul className="space-y-6 text-slate-300 relative z-10">
          {[
            { icon: <Database size={18} />, title: "Centralized Vulnerability", desc: "Single point of failure. Susceptible to insider threats." },
            { icon: <FileText size={18} />, title: "Manual Chain-of-Custody", desc: "Paper-based logs are prone to human error." },
            { icon: <Lock size={18} />, title: "Lack of Trust", desc: "Opaque processes between SOC, Labs, and Judiciary." }
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-4 animate-slide-up" style={{ animationDelay: `${300 + (i * 100)}ms` }}>
               <div className="bg-red-500/10 p-2 rounded text-red-400">{item.icon}</div>
               <div>
                 <strong className="block text-red-200">{item.title}</strong>
                 <span className="text-sm text-slate-400 font-light">{item.desc}</span>
               </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Evidentia */}
      <div className="relative bg-gradient-to-br from-cyan-950/20 to-slate-900/40 p-8 rounded-2xl border border-cyan-500/20 flex flex-col overflow-hidden animate-slide-up delay-300" style={{ transform: 'translateZ(20px)' }}>
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Shield size={120} />
        </div>
        <h3 className="text-2xl font-semibold text-cyan-400 mb-8 flex items-center gap-3 relative z-10" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            Evidentia Approach
        </h3>
        <ul className="space-y-6 text-slate-300 relative z-10">
          {[
            { icon: <Network size={18} />, title: "Blockchain Immutability", desc: "Hyperledger Fabric ensures a tamper-proof ledger." },
            { icon: <Share2 size={18} />, title: "Distributed Storage", desc: "IPFS decentralized storage for high availability." },
            { icon: <Lock size={18} />, title: "Cryptographic Security", desc: "AES-256-GCM encryption + SHA-256 integrity." }
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-4 animate-slide-up" style={{ animationDelay: `${400 + (i * 100)}ms` }}>
               <div className="bg-cyan-500/10 p-2 rounded text-cyan-400">{item.icon}</div>
               <div>
                 <strong className="block text-cyan-200">{item.title}</strong>
                 <span className="text-sm text-slate-400 font-light">{item.desc}</span>
               </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </TiltCard>
);

// Slide 3: Architecture & Tech Stack
const ArchitectureSlide = () => (
  <TiltCard className="h-full flex flex-col justify-center">
    <div className="mb-10 border-b border-slate-800 pb-4 animate-slide-up" style={{ transform: 'translateZ(30px)' }}>
      <h2 className="text-4xl md:text-5xl font-bold text-white flex items-center gap-3" style={{ fontFamily: "'Orbitron', sans-serif" }}>
        <Layers className="text-purple-400" /> System Architecture
      </h2>
    </div>

    <div className="flex flex-col md:flex-row gap-8 h-full">
      {/* Visual Diagram */}
      <div className="w-full md:w-1/2 flex flex-col justify-center relative" style={{ transform: 'translateZ(20px)' }}>
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" style={{ overflow: 'visible' }}>
             <defs>
                 <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
                     <stop offset="50%" stopColor="#a855f7" stopOpacity="1" />
                     <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
                 </linearGradient>
             </defs>
             <path d="M 280 80 L 280 160" stroke="#334155" strokeWidth="2" fill="none" />
             <path d="M 280 80 L 280 160" stroke="url(#lineGrad)" strokeWidth="2" fill="none" strokeDasharray="10 10" className="animate-dash" />
             <path d="M 280 230 L 280 260 L 140 260 L 140 300" stroke="#334155" strokeWidth="2" fill="none" className="transition-all duration-1000 delay-500" />
             <path d="M 280 230 L 280 260 L 420 260 L 420 300" stroke="#334155" strokeWidth="2" fill="none" className="transition-all duration-1000 delay-500" />
             <circle r="3" fill="#a855f7">
                <animateMotion dur="2s" repeatCount="indefinite" path="M 280 230 L 280 260 L 140 260 L 140 300" />
             </circle>
             <circle r="3" fill="#06b6d4">
                <animateMotion dur="2s" repeatCount="indefinite" begin="1s" path="M 280 230 L 280 260 L 420 260 L 420 300" />
             </circle>
        </svg>

        {/* Frontend Layer */}
        <div className="mx-auto w-3/4 p-4 rounded-xl bg-slate-800 border border-blue-500/30 flex items-center justify-between relative z-30 animate-slide-up delay-200 shadow-[0_0_10px_rgba(59,130,246,0.15)]">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-500/20 rounded-lg text-blue-400"><User size={24}/></div>
            <div>
              <h4 className="font-bold text-white text-lg" style={{ fontFamily: "'Orbitron', sans-serif" }}>Presentation Layer</h4>
              <p className="text-xs text-slate-400 font-mono">React + Tailwind</p>
            </div>
          </div>
          <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
        </div>

        <div className="h-16"></div>

        {/* Application Layer */}
        <div className="mx-auto w-3/4 p-4 rounded-xl bg-slate-800 border border-green-500/30 flex items-center justify-between relative z-20 animate-slide-up delay-400 shadow-[0_0_10px_rgba(34,197,94,0.15)]">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-500/20 rounded-lg text-green-400"><Cpu size={24}/></div>
            <div>
              <h4 className="font-bold text-white text-lg" style={{ fontFamily: "'Orbitron', sans-serif" }}>Application Layer</h4>
              <p className="text-xs text-slate-400 font-mono">Node.js + Fabric SDK</p>
            </div>
          </div>
          <div className="flex gap-1">
             <div className="h-1.5 w-1.5 bg-slate-500 rounded-full animate-bounce"></div>
             <div className="h-1.5 w-1.5 bg-slate-500 rounded-full animate-bounce delay-100"></div>
             <div className="h-1.5 w-1.5 bg-slate-500 rounded-full animate-bounce delay-200"></div>
          </div>
        </div>

        <div className="h-16"></div>

        {/* Bottom Layer Container */}
        <div className="flex justify-between gap-4 mt-4 px-8">
            {/* Blockchain */}
            <div className="w-1/2 p-5 rounded-xl bg-slate-800 border border-purple-500/50 flex flex-col items-center text-center relative z-10 shadow-[0_0_10px_rgba(168,85,247,0.2)] animate-slide-up delay-700">
                <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400 mb-2 animate-float"><Network size={24}/></div>
                <h4 className="font-bold text-white text-sm" style={{ fontFamily: "'Orbitron', sans-serif" }}>Blockchain</h4>
                <p className="text-xs text-purple-300 font-mono mt-1">Hyperledger Fabric</p>
            </div>

            {/* Storage */}
            <div className="w-1/2 p-5 rounded-xl bg-slate-800 border border-cyan-500/50 flex flex-col items-center text-center relative z-10 shadow-[0_0_10px_rgba(6,182,212,0.2)] animate-slide-up delay-800">
                <div className="p-2 bg-cyan-500/20 rounded-lg text-cyan-400 mb-2 animate-float delay-500"><Database size={24}/></div>
                <h4 className="font-bold text-white text-sm" style={{ fontFamily: "'Orbitron', sans-serif" }}>Storage</h4>
                <p className="text-xs text-cyan-300 font-mono mt-1">IPFS Encrypted</p>
            </div>
        </div>
      </div>

      {/* Text Details */}
      <div className="w-full md:w-1/2 flex flex-col justify-center space-y-8 pl-4 border-l border-slate-800/50">
        <div className="space-y-6">
            <div className="group animate-slide-up delay-500 hover:bg-slate-800/30 p-4 rounded-lg transition-colors cursor-default">
                <h3 className="text-lg font-bold text-purple-400 mb-2 group-hover:translate-x-1 transition-transform flex items-center gap-2" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                    <span className="w-2 h-2 bg-purple-500 rounded-full"></span> Hyperledger Fabric
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed font-light">Permissioned blockchain framework. Enables controlled participation for Soc Teams, Forensics, and Judiciary.</p>
            </div>
            
            <div className="group animate-slide-up delay-700 hover:bg-slate-800/30 p-4 rounded-lg transition-colors cursor-default">
                <h3 className="text-lg font-bold text-cyan-400 mb-2 group-hover:translate-x-1 transition-transform flex items-center gap-2" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                    <span className="w-2 h-2 bg-cyan-500 rounded-full"></span> IPFS Storage
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed font-light">Off-chain storage for large evidence files. Files are addressed by Content ID (CID) ensuring tamper detection.</p>
            </div>
            
            <div className="group animate-slide-up delay-1000 hover:bg-slate-800/30 p-4 rounded-lg transition-colors cursor-default">
                <h3 className="text-lg font-bold text-green-400 mb-2 group-hover:translate-x-1 transition-transform flex items-center gap-2" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span> Security Core
                </h3>
                <ul className="text-sm text-slate-400 list-disc list-inside space-y-1 ml-1 font-light">
                    <li className="marker:text-green-500">AES-256-GCM for file confidentiality.</li>
                    <li className="marker:text-green-500">SHA-256 for integrity hashing.</li>
                </ul>
            </div>
        </div>
      </div>
    </div>
  </TiltCard>
);


// --- Main App Component ---

const App = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [zoomState, setZoomState] = useState('normal'); // normal, zoom-out
  const totalSlides = 3;

  const handleSlideChange = (direction) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    
    // 1. Zoom Out Phase
    setZoomState('zoom-out');
    
    // 2. Rotate Phase (midway)
    setTimeout(() => {
        if (direction === 'next') setCurrentSlide(curr => curr + 1);
        else setCurrentSlide(curr => curr - 1);
    }, 500);

    // 3. Zoom In Phase (end)
    setTimeout(() => {
        setZoomState('normal');
        setIsTransitioning(false);
    }, 1200);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.key === 'ArrowRight' || e.key === 'Space') && currentSlide < totalSlides - 1) handleSlideChange('next');
      if (e.key === 'ArrowLeft' && currentSlide > 0) handleSlideChange('prev');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide, isTransitioning]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30 overflow-hidden relative flex flex-col">
      <Styles />
      
      {/* Dynamic Background Elements */}
      <div className="grid-floor"></div>
      <MorphingBackground currentSlide={currentSlide} />
      <ParticleNetwork />
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-500 via-purple-500 to-blue-500 z-50 shadow-[0_0_10px_rgba(6,182,212,0.5)]"></div>
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-15 pointer-events-none z-10"></div>

      {/* --- PERSISTENT MASTER CUBE (Header) --- */}
      <div className="absolute top-4 left-0 w-full flex justify-center z-50">
         <PersistentCyberCube isTransitioning={isTransitioning} />
      </div>

      {/* Slides Area - Cinematic 3D Container */}
      <main 
        className="relative h-screen w-full max-w-7xl mx-auto overflow-hidden z-20 transition-transform duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)]" 
        style={{ 
            perspective: '200vw',
            transform: zoomState === 'zoom-out' ? 'scale(0.85) translateZ(-100px)' : 'scale(1) translateZ(0px)'
        }}
      > 
        {[0, 1, 2].map((index) => (
             <Slide 
                key={index} 
                offset={index - currentSlide} 
                active={currentSlide === index}
             >
                {index === 0 && <TitleSlide />}
                {index === 1 && <ProblemSolutionSlide />}
                {index === 2 && <ArchitectureSlide />}
             </Slide>
        ))}
      </main>

      {/* Navigation Controls */}
      <div className="fixed bottom-8 right-8 flex items-center gap-4 z-50">
        <div className="text-slate-400 font-mono text-xs mr-4 animate-fade-in bg-slate-900/50 px-2 py-1 rounded border border-slate-700">
          SLIDE_0{currentSlide + 1} / 0{totalSlides}
        </div>
        <NavButton direction="prev" onClick={() => handleSlideChange('prev')} disabled={currentSlide === 0 || isTransitioning} />
        <NavButton direction="next" onClick={() => handleSlideChange('next')} disabled={currentSlide === totalSlides - 1 || isTransitioning} />
      </div>

      {/* Progress Bar */}
      <div className="fixed bottom-0 left-0 h-1 bg-slate-800 w-full z-40">
        <div 
          className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-500 ease-out shadow-[0_0_10px_rgba(168,85,247,0.5)]"
          style={{ width: `${((currentSlide + 1) / totalSlides) * 100}%` }}
        ></div>
      </div>
    </div>
  );
};

export default App;