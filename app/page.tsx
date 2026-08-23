"use client";

import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, MeshLightingMaterial, Text, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

// 3D Watch Model Component
function WatchModel({ isPlaying }: { isPlaying: boolean }) {
  const meshRef = useRef<THREE.Group>(null!);

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Smooth Rotation
      meshRef.current.rotation.y += delta * (isPlaying ? 0.8 : 0.2);
    }
  });

  return (
    <group ref={meshRef}>
      {/* Outer Watch Bezel */}
      <mesh>
        <torusGeometry args={[1.8, 0.15, 32, 100]} />
        <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Watch Case Inner */}
      <mesh position={[0, 0, -0.05]}>
        <cylinderGeometry args={[1.7, 1.7, 0.1, 64]} />
        <meshStandardMaterial color="#121212" metalness={0.5} roughness={0.2} />
      </mesh>

      {/* Dial Hands */}
      <mesh position={[0, 0.4, 0.08]} rotation={[0, 0, -0.5]}>
        <boxGeometry args={[0.08, 0.9, 0.02]} />
        <meshStandardMaterial color="#ffffff" metalness={0.8} />
      </mesh>
      <mesh position={[0.3, 0, 0.08]} rotation={[0, 0, -1.8]}>
        <boxGeometry args={[0.08, 0.7, 0.02]} />
        <meshStandardMaterial color="#d4af37" metalness={0.8} />
      </mesh>
    </group>
  );
}

export default function LuxuryPortfolio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Free Royalty-Free Audio Stream
    const audioObj = new Audio("https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3");
    audioObj.loop = true;
    setAudio(audioObj);

    return () => {
      audioObj.pause();
    };
  }, []);

  const toggleAudio = () => {
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play();
      setIsPlaying(true);
    }
  };

  return (
    <main className="relative w-screen h-screen bg-[#0a0a0a] text-white overflow-hidden font-serif">
      {/* Top Header */}
      <header className="absolute top-0 left-0 w-full p-8 z-10 flex justify-between items-center mix-blend-difference">
        <h1 className="text-2xl tracking-[0.3em] uppercase font-light">Cartier x Spotify</h1>
        <button
          onClick={toggleAudio}
          className="px-6 py-2 rounded-full border border-white/30 backdrop-blur-md hover:bg-white hover:text-black transition-all duration-500 tracking-widest text-xs uppercase"
        >
          {isPlaying ? "Pause Sound ⏸" : "Play Sound 🎵"}
        </button>
      </header>

      {/* 3D Canvas Scene */}
      <div className="w-full h-full">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#fff" />
          <pointLight position={[-10, -10, -10]} intensity={1} color="#d4af37" />

          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <WatchModel isPlaying={isPlaying} />
          </Float>

          <Text
            position={[0, -2.5, 0]}
            fontSize={0.35}
            color="#d4af37"
            letterSpacing={0.2}
            anchorX="center"
            anchorY="middle"
          >
            WATCHES & WONDERS 2026
          </Text>

          <OrbitControls enableZoom={false} autoRotate={!isPlaying} autoRotateSpeed={1} />
        </Canvas>
      </div>

      {/* Bottom Audio Info */}
      <div className="absolute bottom-8 left-8 z-10">
        <p className="text-xs tracking-widest text-gray-400 uppercase">Now Playing</p>
        <p className="text-sm font-sans text-gray-200 mt-1">{isPlaying ? "Ambient Symphony No. 1" : "Muted"}</p>
      </div>
    </main>
  );
}