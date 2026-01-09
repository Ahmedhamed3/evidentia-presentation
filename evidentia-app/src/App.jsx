import React, { useState, useEffect, useRef } from 'react';
import { 
  Shield, Lock, Server, Network, Database, ChevronRight, ChevronLeft, 
  FileSearch, User, Share2, Activity, Cpu, Layers, Link2, 
  CheckCircle2, AlertCircle, Scale, Globe, Terminal, Box,
  GraduationCap, Microscope, Users, ArrowRight, ArrowLeft,
  FileWarning, HardDrive, Share, Workflow
} from 'lucide-react';

// --- Styles & Animations ---
const Styles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&display=swap');
    @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@300;500;700&display=swap');

    @keyframes slideUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes noise {
      0%, 100% { transform: translate(0, 0); }
      10% { transform: translate(-5%, -5%); }
      20% { transform: translate(-10%, 5%); }
      30% { transform: translate(5%, -10%); }
    }
    @keyframes dataFlow {
      0% { transform: translateY(-100%); opacity: 0; }
      50% { opacity: 1; }
      100% { transform: translateY(100%); opacity: 0; }
    }
    @keyframes pulse-glow {
      0%, 100% { opacity: 0.5; filter: drop-shadow(0 0 2px currentColor); }
      50% { opacity: 1; filter: drop-shadow(0 0 8px currentColor); }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
    }
    @keyframes borderSweep {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    .animate-slide-up { animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
    .animate-float { animation: float 6s ease-in-out infinite; }
    
    .glass-morphism {
      background: rgba(15, 23, 42, 0.6);
      backdrop-filter: blur(20px) saturate(180%);
      border: 1px solid rgba(255, 255, 255, 0.12);
      box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.4);
    }

    .cyber-gradient-text {
      background: linear-gradient(135deg, #22d3ee 0%, #3b82f6 50%, #a855f7 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 0 15px rgba(34, 211, 238, 0.5));
    }

    .noise-overlay {
      position: absolute; inset: -200%;
      background-image: url("https://grainy-gradients.vercel.app/noise.svg");
      opacity: 0.15; z-index: 5; pointer-events: none;
      animation: noise 2s steps(2) infinite;
    }

    .animate-slow-zoom { animation: slowZoom 45s linear infinite alternate; }
    @keyframes slowZoom {
        from { transform: scale(1); }
        to { transform: scale(1.1); }
    }
    
    .cyber-card {
      position: relative;
      overflow: hidden;
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }
    
    /* Animated Border Beam Effect */
    .border-beam {
      position: relative;
    }
    .border-beam::after {
      content: '';
      position: absolute;
      inset: -1px;
      padding: 1px;
      border-radius: 1.875rem; /* Matches rounded-3xl */
      background: linear-gradient(90deg, transparent, rgba(34, 211, 238, 0.5), #3b82f6, transparent);
      background-size: 200% auto;
      -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
      animation: borderSweep 4s linear infinite;
      pointer-events: none;
    }

    .cyber-card::before {
      content: '';
      position: absolute;
      top: 0; left: 0;
      width: 100%; height: 1px;
      background: linear-gradient(90deg, transparent, rgba(34, 211, 238, 0.8), transparent);
      transform: translateX(-100%);
      transition: transform 0.6s ease;
    }
    .cyber-card:hover::before {
      transform: translateX(100%);
    }

    .transition-vortex {
      background: radial-gradient(circle at center, transparent 0%, #0f172a 70%);
      pointer-events: none;
    }

    .data-flow-line {
      position: relative;
      overflow: hidden;
    }
    .data-flow-line::after {
      content: '';
      position: absolute;
      top: 0; left: 0;
      width: 100%; height: 30%;
      background: linear-gradient(to bottom, transparent, #22d3ee, transparent);
      animation: dataFlow 2s linear infinite;
    }
  `}</style>
);

const BlockchainNetwork = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    let renderer, scene, camera, group;
    let animationId;

    const initThree = () => {
      const THREE = window.THREE;
      if (!THREE || !mountRef.current) return;

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 2000);
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      mountRef.current.appendChild(renderer.domElement);

      group = new THREE.Group();
      const count = 200; 
      const geometry = new THREE.IcosahedronGeometry(1, 0);
      const material = new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.1 });

      for (let i = 0; i < count; i++) {
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set((Math.random() - 0.5) * 1500, (Math.random() - 0.5) * 1500, (Math.random() - 0.5) * 1500);
        group.add(mesh);
      }
      scene.add(group);
      camera.position.z = 600;

      const animate = () => {
        animationId = requestAnimationFrame(animate);
        group.rotation.y += 0.0002;
        renderer.render(scene, camera);
      };
      animate();

      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      window.addEventListener('resize', handleResize);
      return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationId);
      };
    };

    if (window.THREE) initThree();
    else {
      const script = document.createElement('script');
      script.id = 'three-js-script';
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
      script.async = true;
      script.onload = initThree;
      document.head.appendChild(script);
    }
  }, []);

  return <div ref={mountRef} className="absolute inset-0 z-[1] opacity-50 pointer-events-none" />;
};

const HeroBlockCloud = ({ transitionActive, slideIndex }) => {
  const mountRef = useRef(null);
  const stateRef = useRef({ transitionActive, slideIndex });

  useEffect(() => {
    stateRef.current = { transitionActive, slideIndex };
  }, [transitionActive, slideIndex]);

  useEffect(() => {
    let renderer, scene, camera, group, lines;
    let animationId;
    let packets = [];
    let nodes = [];
    let time = 0;
    let currentZoom = 650;
    let transitionProgress = 0;

    const initHeroThree = () => {
      const THREE = window.THREE;
      if (!THREE || !mountRef.current) return;

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 5000);
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      mountRef.current.appendChild(renderer.domElement);

      group = new THREE.Group();

      const hubSize = 140;
      const hubGeometry = new THREE.BoxGeometry(hubSize, hubSize, hubSize);
      const hubMaterial = new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.4 });
      const centralHub = new THREE.Mesh(hubGeometry, hubMaterial);
      group.add(centralHub);

      const count = 18;
      const geometry = new THREE.BoxGeometry(20, 20, 20); 
      const material = new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.6 });

      for (let i = 0; i < count; i++) {
        const mesh = new THREE.Mesh(geometry, material);
        const r = 300 + Math.random() * 150;
        const theta = (i / count) * Math.PI * 2;
        const phi = (Math.random() - 0.5) * Math.PI;
        mesh.position.set(r * Math.sin(phi) * Math.cos(theta), r * Math.sin(phi) * Math.sin(theta), r * Math.cos(phi));
        mesh.velocity = new THREE.Vector3((Math.random() - 0.5) * 1.2, (Math.random() - 0.5) * 1.2, (Math.random() - 0.5) * 1.2);
        group.add(mesh);
        nodes.push(mesh);
      }
      scene.add(group);

      const packetGeometry = new THREE.SphereGeometry(4, 8, 8);
      const packetMaterial = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
      for (let i = 0; i < count; i++) {
        const packet = new THREE.Mesh(packetGeometry, packetMaterial);
        scene.add(packet);
        packets.push({ mesh: packet, nodeIndex: i, progress: Math.random(), speed: 0.0015 + Math.random() * 0.004 });
      }

      const lineMaterial = new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.25 });
      const lineGeometry = new THREE.BufferGeometry();
      const linePositions = new Float32Array(count * 3 * 2 * 3);
      lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
      lines = new THREE.LineSegments(lineGeometry, lineMaterial);
      scene.add(lines);

      camera.position.z = 650;

      const animate = () => {
        animationId = requestAnimationFrame(animate);
        time += 0.015;
        const { transitionActive, slideIndex } = stateRef.current;

        if (transitionActive) {
          transitionProgress = Math.min(transitionProgress + 0.02, 1);
          currentZoom = currentZoom - (currentZoom + 1500) * transitionProgress * 0.1;
          group.rotation.y += transitionProgress * 0.2;
        } else {
          transitionProgress = Math.max(transitionProgress - 0.05, 0);
          const targetZoom = 650 - (slideIndex * 300);
          currentZoom += (targetZoom - currentZoom) * 0.05;
          group.rotation.y += 0.0004;
        }

        camera.position.z = currentZoom;
        group.rotation.x += 0.0001;
        centralHub.rotation.x += 0.003;
        centralHub.rotation.y += 0.002;

        nodes.forEach(node => {
          node.position.add(node.velocity);
          const dist = node.position.length();
          if (dist > 500 || dist < 120) node.velocity.reflect(node.position.clone().normalize()).multiplyScalar(0.95);
        });

        const posAttr = lines.geometry.attributes.position;
        let lineIdx = 0;
        nodes.forEach((node, i) => {
          posAttr.setXYZ(lineIdx++, node.position.x, node.position.y, node.position.z);
          posAttr.setXYZ(lineIdx++, 0, 0, 0);
          const n1 = nodes[(i + 1) % count];
          posAttr.setXYZ(lineIdx++, node.position.x, node.position.y, node.position.z);
          posAttr.setXYZ(lineIdx++, n1.position.x, n1.position.y, n1.position.z);
        });
        posAttr.needsUpdate = true;
        lines.rotation.copy(group.rotation);

        packets.forEach(p => {
          if (slideIndex === 1 || slideIndex === 2) {
            p.mesh.visible = false;
          } else {
            p.mesh.visible = true;
            p.progress += p.speed;
            if (p.progress > 1) p.progress = 0;
            const node = nodes[p.nodeIndex];
            const nodeWorldPos = node.position.clone().applyEuler(group.rotation);
            p.mesh.position.lerpVectors(nodeWorldPos, new THREE.Vector3(0,0,0), p.progress);
          }
        });

        renderer.render(scene, camera);
      };
      animate();

      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      window.addEventListener('resize', handleResize);
      return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationId);
      };
    };

    const startWhenReady = () => {
        if (window.THREE) initHeroThree();
        else {
          const script = document.getElementById('three-js-script');
          if (script) script.addEventListener('load', initHeroThree);
        }
    };
    startWhenReady();
    return () => cancelAnimationFrame(animationId);
  }, []);

  return <div ref={mountRef} className="absolute inset-0 pointer-events-none z-[5]" />;
};

const AIBackground = () => (
  <div className="absolute inset-0 z-0 bg-slate-950 overflow-hidden">
    <div className="noise-overlay"></div>
    <BlockchainNetwork />
    <div className="absolute inset-0 z-[2]">
      <div 
        className="absolute inset-0 bg-cover bg-center animate-slow-zoom" 
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=2832')`,
          filter: 'brightness(0.85)'
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(15,23,42,0.3)_0%,rgba(15,23,42,0.85)_100%)]"></div>
      </div>
    </div>
  </div>
);

const TiltContainer = ({ children }) => {
  const containerRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const handleMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setTilt({ x: ((e.clientX - rect.left) / rect.width - 0.5) * 2, y: ((e.clientY - rect.top) / rect.height - 0.5) * -2 });
  };
  return (
    <div 
      ref={containerRef} 
      onMouseMove={handleMove} 
      onMouseLeave={() => setTilt({x:0, y:0})} 
      className="transition-transform duration-500 ease-out h-full" 
      style={{ transform: `perspective(1200px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)` }}
    >
      {children}
    </div>
  );
};

// --- Structural Comparison Visual Components ---
const CentralizedDiagram = () => (
  <svg viewBox="0 0 400 300" className="w-full h-auto">
    <circle cx="200" cy="140" r="80" fill="rgba(239,68,68,0.03)" />
    {[0, 60, 120, 180, 240, 300].map((angle, i) => {
      const x = 200 + 70 * Math.cos((angle * Math.PI) / 180);
      const y = 140 + 70 * Math.sin((angle * Math.PI) / 180);
      return <line key={i} x1="200" y1="140" x2={x} y2={y} stroke="rgba(239,68,68,0.3)" strokeWidth="1.5" />;
    })}
    {[0, 60, 120, 180, 240, 300].map((angle, i) => {
      const x = 200 + 70 * Math.cos((angle * Math.PI) / 180);
      const y = 140 + 70 * Math.sin((angle * Math.PI) / 180);
      return <circle key={i} cx={x} cy={y} r="4" fill="#ef4444" opacity="0.6" />;
    })}
    <circle cx="200" cy="140" r="10" fill="#ef4444" style={{ animation: 'pulse-glow 2s infinite' }} />
    <text x="200" y="270" textAnchor="middle" fill="#ef4444" fontSize="14" fontWeight="bold" fontFamily="Orbitron" className="tracking-[0.2em]">CENTRALIZED</text>
  </svg>
);

const DecentralizedDiagram = () => (
  <svg viewBox="0 0 400 300" className="w-full h-auto">
    <circle cx="200" cy="140" r="80" fill="rgba(34,211,238,0.03)" />
    {[
      [140, 80, 260, 80], [260, 80, 310, 140], [310, 140, 260, 200], 
      [260, 200, 140, 200], [140, 200, 90, 140], [90, 140, 140, 80],
      [140, 80, 260, 200], [260, 80, 140, 200], [90, 140, 310, 140]
    ].map((pts, i) => (
      <line key={i} x1={pts[0]} y1={pts[1]} x2={pts[2]} y2={pts[3]} stroke="rgba(34,211,238,0.3)" strokeWidth="1" />
    ))}
    {[
      [140, 80], [260, 80], [310, 140], [260, 200], [140, 200], [90, 140]
    ].map((pos, i) => (
      <circle key={i} cx={pos[0]} cy={pos[1]} r="6" fill="#22d3ee" style={{ animation: `pulse-glow 3s infinite ${i * 0.4}s` }} />
    ))}
    <text x="200" y="270" textAnchor="middle" fill="#22d3ee" fontSize="14" fontWeight="bold" fontFamily="Orbitron" className="tracking-[0.2em]">DECENTRALIZED</text>
  </svg>
);

// --- SLIDE COMPONENTS ---

const HeroSlide = () => (
  <div className="relative flex flex-col items-center justify-start h-full w-full pt-20">
    <div className="animate-slide-up flex flex-col items-center relative w-full justify-start z-20">
      <div className="relative pointer-events-none">
        <h1 className="text-7xl md:text-[8rem] font-black cyber-gradient-text tracking-tighter leading-none" style={{ fontFamily: 'Orbitron' }}>
          EVIDENTIΔ
        </h1>
        <h1 className="absolute inset-0 text-7xl md:text-[8rem] font-black opacity-10 blur-2xl pointer-events-none select-none tracking-tighter leading-none" style={{ fontFamily: 'Orbitron', color: '#22d3ee' }}>
          EVIDENTIΔ
        </h1>
      </div>
      <p className="text-base md:text-lg text-slate-400 font-light tracking-[0.2em] uppercase max-w-4xl text-center mt-6 z-20" style={{ fontFamily: 'Rajdhani' }}>
        A Blockchain-Based Digital Evidence Management System
      </p>
    </div>

    <div className="absolute bottom-28 left-0 right-0 px-8 grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-up delay-700 z-30 max-w-7xl mx-auto">
        <div className="cyber-card border-beam glass-morphism animate-float p-6 md:p-8 rounded-3xl border-white/5 group shadow-[0_0_50px_-12px_rgba(34,211,238,0.3)]" style={{ animationDelay: '0s' }}>
            <div className="flex items-center gap-4 mb-5">
              <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400 border border-cyan-500/10 transition-transform group-hover:scale-110 duration-500"><GraduationCap size={26} /></div>
              <span className="text-cyan-400/80 font-bold text-xs uppercase font-mono tracking-widest">Institution</span>
            </div>
            <div className="space-y-2 font-mono uppercase tracking-wider relative overflow-hidden">
              <div className="text-white font-black text-lg md:text-xl leading-tight group-hover:text-cyan-400 transition-colors duration-500">Alexandria University</div>
              <div className="text-slate-300 text-xs md:text-sm font-medium">Faculty of Computer & Data Science</div>
              <div className="text-slate-500 text-[10px] md:text-xs font-bold tracking-widest border-t border-white/5 pt-2 mt-2">Cyber Security Department</div>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
            </div>
        </div>
        <div className="cyber-card border-beam glass-morphism animate-float p-6 md:p-8 rounded-3xl border-white/5 group shadow-[0_0_50px_-12px_rgba(59,130,246,0.3)]" style={{ animationDelay: '1s' }}>
            <div className="flex items-center gap-4 mb-5">
              <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400 border border-blue-500/10 transition-transform group-hover:scale-110 duration-500"><Microscope size={26} /></div>
              <span className="text-blue-400/80 font-bold text-xs uppercase font-mono tracking-widest">Governance</span>
            </div>
            <div className="space-y-2 font-mono uppercase tracking-wider relative overflow-hidden">
              <div className="text-white font-black text-lg md:text-xl leading-tight group-hover:text-blue-400 transition-colors duration-500">Dr. Hossam Selim</div>
              <div className="text-slate-300 text-xs md:text-sm font-medium">Project Supervisor</div>
              <div className="pt-3 mt-2 border-t border-white/5 flex items-center justify-between">
                <span className="text-slate-500 text-[10px] font-bold tracking-widest">SUBMISSION</span>
                <span className="text-cyan-400 font-black text-base md:text-lg drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]">JAN 2026</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
            </div>
        </div>
        <div className="cyber-card border-beam glass-morphism animate-float p-6 md:p-8 rounded-3xl border-white/5 group shadow-[0_0_50px_-12px_rgba(168,85,247,0.3)]" style={{ animationDelay: '2s' }}>
            <div className="flex items-center gap-4 mb-5">
              <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400 border border-purple-500/10 transition-transform group-hover:scale-110 duration-500"><Users size={26} /></div>
              <span className="text-purple-400/80 font-bold text-xs uppercase font-mono tracking-widest">Development Team</span>
            </div>
            <div className="space-y-1.5 font-mono uppercase tracking-widest text-left relative overflow-hidden">
                {["Ahmed Hamed Elsayed","Wagd Hossam Eldin", "Mohamed Nader Fouad", "Aly Waleed Elhattab", "Yassin Amr Elhawash"].map((name, idx) => (
                  <div key={idx} className="flex items-center gap-3 group/item">
                    <div className="w-1.5 h-1.5 bg-purple-500/40 rounded-full group-hover/item:bg-purple-400 transition-all"></div>
                    <div className="text-white font-bold text-xs md:text-[13px] group-hover/item:text-purple-300 transition-colors duration-300">{name}</div>
                  </div>
                ))}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
            </div>
        </div>
    </div>
  </div>
);

const ProblemSlide = () => (
  <div className="relative flex flex-col items-center justify-center h-full w-full max-w-6xl mx-auto">
    <div className="w-full z-20">
      <div className="text-center mb-16 animate-slide-up">
        <div className="space-y-3 inline-block">
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter" style={{ fontFamily: 'Orbitron' }}>
            THE <span className="text-red-500 drop-shadow-[0_0_20px_rgba(239,68,68,0.6)]">VULNERABILITY</span>
          </h2>
          <div className="h-1.5 w-32 bg-red-600 shadow-[0_0_25px_rgba(239,68,68,0.8)] mx-auto rounded-full"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <div className="space-y-6 flex flex-col justify-start animate-slide-up">
          <p className="text-2xl text-slate-200 font-rajdhani leading-relaxed font-medium">
            Current forensic systems rely on <span className="text-red-400 font-bold underline decoration-red-500/30 underline-offset-4">centralized</span> databases and manual tracking. These legacy approaches create dangerous points of failure in modern investigation.
          </p>
          
          <div className="grid grid-cols-2 gap-4 mt-2">
            <div className="glass-morphism p-5 rounded-3xl border-white/10 group bg-slate-900/40 overflow-visible flex flex-col items-center shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
               <CentralizedDiagram />
            </div>
            <div className="glass-morphism p-5 rounded-3xl border-white/10 group bg-slate-900/40 overflow-visible flex flex-col items-center shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
               <DecentralizedDiagram />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5">
          {[
            { icon: Shield, label: "Centralization Risk", desc: "Single points of failure vulnerable to tampering, corruption, and insider threats.", glow: "rgba(239,68,68,0.15)" },
            { icon: FileWarning, label: "Trust Deficit", desc: "Manual Chain-of-Custody lacks real-time transparency and cross-org verification.", glow: "rgba(239,68,68,0.1)" },
            { icon: AlertCircle, label: "Legal Fragility", desc: "Inconsistent documentation leads to evidence rejection during rigorous judicial review.", glow: "rgba(239,68,68,0.1)" }
          ].map((item, i) => (
            <div 
              key={i} 
              className="glass-morphism p-7 rounded-3xl border-white/20 hover:border-red-500/60 transition-all duration-500 group animate-slide-up shadow-[0_10px_30px_rgba(0,0,0,0.5)] bg-slate-900/80"
              style={{ 
                animationDelay: `${(i + 1) * 200}ms`,
                boxShadow: `0 10px 40px -10px ${item.glow}`
              }}
            >
              <div className="flex gap-6 items-center">
                <div className="p-4 bg-red-500/20 rounded-2xl text-red-500 group-hover:bg-red-500 group-hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
                   <item.icon size={28} />
                </div>
                <div>
                  <h4 className="text-white font-black font-orbitron text-lg mb-1.5 tracking-wide group-hover:text-red-400 transition-colors">{item.label}</h4>
                  <p className="text-slate-200 text-base font-rajdhani leading-tight opacity-90">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const SolutionSlide = () => (
  <div className="relative flex flex-col items-center justify-center h-full w-full max-w-6xl mx-auto">
    <div className="animate-slide-up space-y-12 w-full z-20 text-center">
      <div className="space-y-4">
        <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter" style={{ fontFamily: 'Orbitron' }}>
          IMMUTABLE <span className="cyber-gradient-text">FORENSICS</span>
        </h2>
        <p className="text-xl text-slate-300 font-rajdhani max-w-3xl mx-auto">
          Evidentia utilizes a <span className="text-cyan-400 font-bold">Permissioned Blockchain</span> to create a tamper-proof digital ledger for every forensic action.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { icon: Link2, label: "Registration", color: "cyan" },
          { icon: Share2, label: "Custody Transfer", color: "blue" },
          { icon: Activity, label: "Analysis Logs", color: "purple" },
          { icon: Scale, label: "Judicial Review", color: "cyan" }
        ].map((item, i) => (
          <div key={i} className="cyber-card glass-morphism p-8 rounded-3xl border-white/5 text-center flex flex-col items-center">
            <div className={`p-4 bg-${item.color}-500/10 rounded-2xl text-${item.color}-400 mb-4`}><item.icon size={32} /></div>
            <h4 className="text-white font-bold font-orbitron text-sm uppercase tracking-widest">{item.label}</h4>
            <div className="mt-4 h-0.5 w-12 bg-white/10"></div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ArchitectureSlide = () => (
  <div className="relative flex flex-col items-center justify-center h-full w-full max-w-6xl mx-auto">
    <div className="animate-slide-up grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full z-20">
      <div className="relative">
        <div className="absolute inset-0 bg-cyan-500/20 blur-[120px]"></div>
        <div className="relative glass-morphism p-12 rounded-[40px] border border-cyan-500/20 text-center overflow-hidden bg-slate-950/40">
          <Terminal size={120} className="text-cyan-400/10 absolute top-4 left-4" />
          <div className="flex flex-col items-center gap-10">
            <div className="cyber-card border-beam animate-float glass-morphism p-8 rounded-3xl border-white/20 w-full group shadow-[0_15px_45px_rgba(34,211,238,0.1)] bg-slate-900/90" style={{ animationDelay: '0s' }}>
              <div className="flex items-center gap-6 relative z-10">
                <div className="p-4 bg-cyan-500/20 rounded-2xl group-hover:bg-cyan-500 transition-all duration-300 shadow-[0_0_20px_rgba(34,211,238,0.2)]">
                  <Database className="text-cyan-400 group-hover:text-white" size={28} />
                </div>
                <div className="text-left">
                  <span className="text-xs text-cyan-400 font-mono block tracking-widest font-bold mb-1">ON-CHAIN (Metadata)</span>
                  <span className="text-white font-black font-orbitron text-lg leading-tight">Permissioned Ledger</span>
                </div>
              </div>
            </div>

            <div className="h-20 w-1 bg-gradient-to-b from-cyan-500 to-blue-500 rounded-full data-flow-line opacity-80"></div>

            <div className="cyber-card border-beam animate-float glass-morphism p-8 rounded-3xl border-white/20 w-full group shadow-[0_15px_45px_rgba(59,130,246,0.1)] bg-slate-900/90" style={{ animationDelay: '1.5s' }}>
              <div className="flex items-center gap-6 relative z-10">
                <div className="p-4 bg-blue-500/20 rounded-2xl group-hover:bg-blue-500 transition-all duration-300 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                  <HardDrive className="text-blue-400 group-hover:text-white" size={28} />
                </div>
                <div className="text-left">
                  <span className="text-xs text-blue-400 font-mono block tracking-widest font-bold mb-1">OFF-CHAIN (Evidence)</span>
                  <span className="text-white font-black font-orbitron text-lg leading-tight">Encrypted IPFS Storage</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <h2 className="text-5xl md:text-6xl font-black text-white font-orbitron uppercase leading-tight tracking-tighter">
          Hybrid <span className="cyber-gradient-text drop-shadow-[0_0_15px_rgba(34,211,238,0.4)]">Architecture</span>
        </h2>
        <p className="text-xl text-slate-100 font-rajdhani leading-relaxed font-medium">
          We solve the "Blockchain Bloat" problem. Large evidence files are stored securely on IPFS, while the Blockchain maintains strictly verified cryptographic hashes and ownership metadata.
        </p>
        <div className="grid grid-cols-2 gap-5">
          <div className="p-5 border-l-4 border-cyan-500 bg-slate-900/60 rounded-r-2xl shadow-lg">
            <span className="text-cyan-400 font-black block font-orbitron text-sm mb-1">SCALABILITY</span>
            <span className="text-slate-200 text-sm font-medium">Efficient storage for heavy digital forensics media.</span>
          </div>
          <div className="p-5 border-l-4 border-blue-500 bg-slate-900/60 rounded-r-2xl shadow-lg">
            <span className="text-blue-400 font-black block font-orbitron text-sm mb-1">INTEGRITY</span>
            <span className="text-slate-200 text-sm font-medium">Immutable cryptographic file fingerprinting.</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const FeaturesSlide = () => (
  <div className="relative flex flex-col items-center justify-center h-full w-full max-w-6xl mx-auto">
    <div className="animate-slide-up w-full z-20">
      <div className="text-center mb-16">
        <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase font-orbitron">
          Professional <span className="cyber-gradient-text drop-shadow-[0_0_20px_rgba(34,211,238,0.5)]">Ecosystem</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { icon: Share, label: "Multi-Org", desc: "Seamless collaboration between Police, Labs, and Judicial entities." },
          { icon: Lock, label: "RBAC", desc: "Deep role-based access control ensuring strictly least privilege access." },
          { icon: Workflow, label: "Tool Integration", desc: "Native support for industry-standard digital forensic analysis suites." },
          { icon: Activity, label: "Audit Timeline", desc: "Instant reconstruction of evidence history for direct court testimony." },
          { icon: Globe, label: "Distributed Trust", desc: "No central authority; trust is mathematical and strictly decentralized." },
          { icon: CheckCircle2, label: "Compliance", desc: "Adheres to international digital evidence standards (ISO/IEC 27037)." }
        ].map((feature, i) => (
          <div key={i} className="relative overflow-hidden p-8 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] bg-slate-900/90 border-x border-b border-white/20 animate-slide-up border-beam animate-float"
                style={{ 
                  animationDelay: `${i * 150}ms`,
                  animation: `slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.1}s forwards, float 6s ease-in-out ${i * 0.5}s infinite`
                }}>
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_20px_rgba(34,211,238,0.8)]"></div>
            
            <div className="flex flex-col gap-5">
              <div className="p-4 bg-cyan-500/20 rounded-2xl text-cyan-400 w-fit shadow-[0_0_15px_rgba(34,211,238,0.3)]">
                 <feature.icon size={32} />
              </div>
              <div>
                <h4 className="text-white font-black font-orbitron text-xl mb-3 uppercase tracking-wider">{feature.label}</h4>
                <p className="text-slate-100 text-base font-rajdhani leading-snug font-medium opacity-95">{feature.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// --- MAIN APP ---

const App = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const totalSlides = 5;

  const navigate = (direction) => {
    if (transitioning) return;
    setTransitioning(true);
    setTimeout(() => {
      setActiveSlide((prev) => (direction === 'next' 
        ? (prev + 1) % totalSlides 
        : (prev === 0 ? totalSlides - 1 : prev - 1)));
      setTimeout(() => setTransitioning(false), 800);
    }, 1200);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') navigate('next');
      if (e.key === 'ArrowLeft') navigate('prev');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [transitioning]);

  const renderSlide = () => {
    switch(activeSlide) {
      case 0: return <HeroSlide />;
      case 1: return <ProblemSlide />;
      case 2: return <SolutionSlide />;
      case 3: return <ArchitectureSlide />;
      case 4: return <FeaturesSlide />;
      default: return <HeroSlide />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30 overflow-hidden relative flex flex-col">
      <Styles />
      <AIBackground />
      
      <div className={`fixed inset-0 z-40 transition-opacity duration-1000 pointer-events-none transition-vortex ${transitioning ? 'opacity-100 scale-150' : 'opacity-0 scale-100'}`}></div>

      <HeroBlockCloud transitionActive={transitioning} slideIndex={activeSlide} />

      <main className="relative flex-grow h-screen z-20 flex flex-col items-center justify-center transition-all duration-1000">
        <div className={`w-full max-w-7xl px-12 h-full transition-all duration-1000 ${transitioning ? 'opacity-0 scale-95 blur-xl' : 'opacity-100 scale-100 blur-0'}`}>
          <TiltContainer>
            {renderSlide()}
          </TiltContainer>
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 w-full p-10 flex justify-between items-end z-30 pointer-events-none">
        <div className="flex flex-col gap-2 font-mono text-[10px] tracking-widest text-slate-500">
          <div>SLIDE: 0{activeSlide + 1} / 05</div>
        </div>
      </footer>
    </div>
  );
};

export default App;