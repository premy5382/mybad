"use client";

import React, { useState, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { motion, useScroll, useTransform } from "framer-motion";
import * as THREE from "three";
import {
  Sparkles,
  Play,
  Pause,
  ExternalLink,
  FolderGit2,
  User,
  Volume2,
  Layers,
  Code2,
  Activity,
  Terminal,
} from "lucide-react";

// 1. Cyberpunk Floating Starfield/Particle Field
function StarfieldParticles() {
  const pointsRef = useRef<THREE.Points>(null!);

  const count = 700;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.x = state.clock.getElapsedTime() * 0.05;
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.08;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#10b981"
        size={0.035}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.6}
      />
    </Points>
  );
}

// 2. Interactive Wireframe Landscape with Mouse Tracking
function InteractiveTerrain({ color }: { color: string }) {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const { x, y } = state.pointer;
    // Smooth lerp following mouse position
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      -Math.PI / 3 + y * 0.3,
      0.05
    );
    meshRef.current.rotation.z = THREE.MathUtils.lerp(
      meshRef.current.rotation.z,
      x * 0.4,
      0.05
    );
    meshRef.current.position.y = Math.sin(state.clock.getElapsedTime()) * 0.2 - 1.2;
  });

  return (
    <mesh ref={meshRef} position={[0, -1.2, 0]} rotation={[-Math.PI / 3, 0, 0]}>
      <planeGeometry args={[18, 18, 40, 40]} />
      <meshStandardMaterial
        color={color}
        wireframe
        emissive={color}
        emissiveIntensity={0.3}
        roughness={0.1}
      />
    </mesh>
  );
}

const PROJECTS = [
  {
    id: 1,
    title: "Cyber Fraud Awareness CEP",
    category: "Community Engagement & Survey",
    tech: "Data Science / Analytics",
    gradient: "from-emerald-500/30 via-teal-900/40 to-black",
    link: "https://github.com",
    meshColor: "#10b981",
    accentGlow: "shadow-emerald-500/20",
  },
  {
    id: 2,
    title: "AI & ML Algorithms Hub",
    category: "Machine Learning Architectures",
    tech: "Python, KNN, SVM, Naive Bayes",
    gradient: "from-indigo-500/30 via-purple-900/40 to-black",
    link: "https://github.com",
    meshColor: "#6366f1",
    accentGlow: "shadow-indigo-500/20",
  },
  {
    id: 3,
    title: "Departmental Accounting Engine",
    category: "Financial Analytics & Cost Sheets",
    tech: "Ledger Math & Cost Analysis",
    gradient: "from-amber-500/30 via-orange-900/40 to-black",
    link: "https://github.com",
    meshColor: "#f59e0b",
    accentGlow: "shadow-amber-500/20",
  },
];

export default function HighTechSpotifyPortfolio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeProject, setActiveProject] = useState(PROJECTS[0]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({ target: containerRef });
  const scaleHero = useTransform(scrollYProgress, [0, 0.2], [1, 0.94]);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div
      ref={containerRef}
      className="flex flex-col h-screen bg-[#050505] text-white font-sans overflow-hidden select-none relative"
    >
      {/* Dynamic Background Glass & Mesh */}
      <div className="absolute inset-0 pointer-events-auto z-0">
        <Canvas camera={{ position: [0, 0, 4.5], fov: 60 }}>
          <ambientLight intensity={0.4} />
          <pointLight position={[10, 10, 10]} intensity={1.5} color={activeProject.meshColor} />
          <StarfieldParticles />
          <InteractiveTerrain color={activeProject.meshColor} />
        </Canvas>
      </div>

      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src="https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3"
        loop
      />

      {/* Top Main Workspace */}
      <div className="flex flex-1 p-3 gap-3 overflow-hidden z-10 pointer-events-none">
        {/* Spotify Sidebar */}
        <aside className="w-64 bg-[#0d0d0d]/70 backdrop-blur-2xl rounded-2xl p-5 flex flex-col gap-6 hidden md:flex border border-white/10 pointer-events-auto">
          <div className="flex items-center gap-2 text-emerald-400 font-extrabold text-xl tracking-tight">
            <Sparkles className="w-6 h-6 animate-pulse" />
            <span>Prem.dev</span>
          </div>

          <nav className="flex flex-col gap-3 text-gray-400 font-medium text-sm">
            <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/5 text-white font-bold border border-white/10 transition">
              <Layers className="w-4 h-4 text-emerald-400" /> 3D Grid Canvas
            </button>
            <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 hover:text-white transition">
              <FolderGit2 className="w-4 h-4" /> Projects Repository
            </button>
            <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 hover:text-white transition">
              <User className="w-4 h-4" /> About & Resume
            </button>
          </nav>

          <div className="mt-auto bg-black/60 backdrop-blur-xl p-4 rounded-xl border border-white/10">
            <div className="flex items-center gap-2 text-[10px] text-emerald-400 font-bold tracking-widest uppercase">
              <Terminal className="w-3 h-3" /> Active State
            </div>
            <p className="text-sm font-bold text-white mt-1 truncate">{activeProject.title}</p>
            <p className="text-xs text-gray-400 mt-0.5">{activeProject.category}</p>
          </div>
        </aside>

        {/* Center Main Screen */}
        <main className="flex-1 bg-[#0d0d0d]/50 backdrop-blur-xl rounded-2xl overflow-y-auto p-6 md:p-10 border border-white/10 relative scrollbar-none pointer-events-auto">
          {/* Hero Banner */}
          <motion.section
            style={{ scale: scaleHero }}
            className="flex flex-col justify-end h-72 rounded-2xl p-8 relative overflow-hidden shadow-2xl border border-white/10 mb-10 transition-all duration-700 group"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-r ${activeProject.gradient} opacity-80 group-hover:opacity-100 transition duration-700`}
            />
            <div className="relative z-10">
              <span className="text-[10px] uppercase font-mono font-extrabold tracking-widest text-emerald-400 bg-black/60 px-3 py-1 rounded-full border border-emerald-500/30">
                3D WebGL Portfolio
              </span>
              <h1 className="text-4xl md:text-6xl font-black mt-3 mb-2 tracking-tight drop-shadow-md">
                Prem Yadav
              </h1>
              <p className="text-gray-300 text-sm md:text-base max-w-xl font-light">
                Data Science Student & Full-Stack Developer specializing in Interactive 3D Web & Machine Learning.
              </p>
            </div>
          </motion.section>

          {/* Action & Audio Control */}
          <div className="flex items-center gap-4 mb-10">
            <button
              onClick={toggleAudio}
              className="w-14 h-14 bg-emerald-500 hover:scale-110 active:scale-95 transition duration-300 rounded-full flex items-center justify-center text-black shadow-lg shadow-emerald-500/30 cursor-pointer"
            >
              {isPlaying ? <Pause className="fill-black w-6 h-6" /> : <Play className="fill-black ml-1 w-6 h-6" />}
            </button>
            
            {/* Equalizer Wave Form */}
            <div className="flex items-center gap-1.5 h-6">
              {[40, 70, 30, 90, 50, 80, 40].map((height, i) => (
                <div
                  key={i}
                  className={`w-1 bg-emerald-400 rounded-full transition-all duration-300 ${
                    isPlaying ? "animate-pulse" : "opacity-30"
                  }`}
                  style={{
                    height: isPlaying ? `${height}%` : "20%",
                    animationDelay: `${i * 0.15}s`,
                  }}
                />
              ))}
            </div>
            <span className="text-xs text-gray-400 font-mono ml-2">
              {isPlaying ? "Audio Reacting" : "Click to play soundscape"}
            </span>
          </div>

          {/* Project Cards with Interactive Lighting */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold tracking-tight">3D Project Engine</h2>
              <span className="text-xs text-emerald-400 font-mono flex items-center gap-1">
                <Activity className="w-3.5 h-3.5" /> Interactive Mesh Active
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROJECTS.map((project) => (
                <motion.div
                  key={project.id}
                  whileHover={{ y: -8 }}
                  onClick={() => setActiveProject(project)}
                  className={`p-6 rounded-2xl cursor-pointer border transition-all duration-500 backdrop-blur-md relative overflow-hidden group ${
                    activeProject.id === project.id
                      ? `border-emerald-500 bg-white/10 shadow-2xl ${project.accentGlow}`
                      : "border-white/10 bg-black/40 hover:border-white/30"
                  }`}
                >
                  <div className="w-full h-36 rounded-xl bg-black/60 border border-white/10 mb-4 flex items-center justify-center relative overflow-hidden">
                    <div
                      className="absolute inset-0 opacity-20 group-hover:opacity-40 transition duration-500"
                      style={{ background: project.meshColor }}
                    />
                    <Code2 className="w-10 h-10 text-gray-400 group-hover:scale-125 group-hover:text-white transition duration-500 z-10" />
                  </div>
                  <h3 className="font-bold text-lg text-white mb-1">{project.title}</h3>
                  <p className="text-xs text-emerald-400 mb-2 font-mono">{project.category}</p>
                  <p className="text-xs text-gray-400 mb-4">{project.tech}</p>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-white bg-white/10 hover:bg-emerald-500 hover:text-black px-3.5 py-2 rounded-lg font-medium transition"
                  >
                    View Project <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </motion.div>
              ))}
            </div>
          </section>
        </main>
      </div>

      {/* Spotify Bottom Navigation Bar */}
      <footer className="h-20 bg-[#0a0a0a]/90 backdrop-blur-2xl border-t border-white/10 px-6 flex items-center justify-between z-20">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center font-extrabold text-black text-sm shadow-md shadow-emerald-500/20">
            PY
          </div>
          <div>
            <p className="text-sm font-semibold text-white">{activeProject.title}</p>
            <p className="text-xs text-gray-400">Prem Yadav Portfolio</p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-1.5">
          <button
            onClick={toggleAudio}
            className="w-9 h-9 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-black" /> : <Play className="w-4 h-4 fill-black ml-0.5" />}
          </button>
          <div className="w-64 md:w-96 h-1 bg-neutral-800 rounded-full overflow-hidden">
            <div className={`h-full bg-emerald-500 transition-all duration-300 ${isPlaying ? "w-3/4" : "w-1/4"}`} />
          </div>
        </div>

        <div className="flex items-center gap-3 text-gray-400">
          <Volume2 className="w-4 h-4" />
          <div className="w-20 h-1 bg-neutral-800 rounded-full">
            <div className="w-3/4 h-full bg-emerald-500" />
          </div>
        </div>
      </footer>
    </div>
  );
}