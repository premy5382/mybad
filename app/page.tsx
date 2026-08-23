"use client";

import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, Text, PerspectiveCamera, Sparkles } from "@react-three/drei";
import * as THREE from "three";

const THEMES = {
  gold: { name: "Royal Gold", primary: "#d4af37", bg: "#0a0a0a", text: "#ffffff" },
  silver: { name: "Platinum Silver", primary: "#e0e0e0", bg: "#0d0f12", text: "#ffffff" },
  emerald: { name: "Emerald Luxe", primary: "#50c878", bg: "#06120b", text: "#e8f5e9" },
};

function WatchModel({ isPlaying, themeColor }: { isPlaying: boolean; themeColor: string }) {
  const meshRef = useRef<THREE.Group>(null!);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * (isPlaying ? 0.8 : 0.2);
    }
  });

  return (
    <group ref={meshRef}>
      <mesh>
        <torusGeometry args={[1.8, 0.15, 32, 100]} />
        <meshStandardMaterial color={themeColor} metalness={0.9} roughness={0.1} />
      </mesh>

      <mesh position={[0, 0, -0.05]}>
        <cylinderGeometry args={[1.7, 1.7, 0.1, 64]} />
        <meshStandardMaterial color="#121212" metalness={0.5} roughness={0.2} />
      </mesh>

      <mesh position={[0, 0.4, 0.08]} rotation={[0, 0, -0.5]}>
        <boxGeometry args={[0.08, 0.9, 0.02]} />
        <meshStandardMaterial color="#ffffff" metalness={0.8} />
      </mesh>
      <mesh position={[0.3, 0, 0.08]} rotation={[0, 0, -1.8]}>
        <boxGeometry args={[0.08, 0.7, 0.02]} />
        <meshStandardMaterial color={themeColor} metalness={0.8} />
      </mesh>
    </group>
  );
}

export default function LuxuryPortfolio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<keyof typeof THEMES>("gold");
  const [spotifyData, setSpotifyData] = useState<any[]>([]);

  const activeTheme = THEMES[currentTheme];

  useEffect(() => {
    fetch("/api/spotify")
      .then((res) => res.json())
      .then((data) => {
        if (data.playlists) {
          setSpotifyData(data.playlists);
        }
      })
      .catch((err) => console.error("Spotify fetch error:", err));
  }, []);

  return (
    <main
      className="relative w-screen h-screen transition-colors duration-700 overflow-hidden font-serif"
      style={{ backgroundColor: activeTheme.bg, color: activeTheme.text }}
    >
      <header className="absolute top-0 left-0 w-full p-8 z-10 flex justify-between items-center mix-blend-difference">
        <h1 className="text-2xl tracking-[0.3em] uppercase font-light">Cartier x Spotify</h1>

        <div className="flex gap-4 items-center">
          <div className="flex gap-2 bg-white/10 p-1.5 rounded-full backdrop-blur-md">
            {(Object.keys(THEMES) as Array<keyof typeof THEMES>).map((tKey) => (
              <button
                key={tKey}
                onClick={() => setCurrentTheme(tKey)}
                className={`w-6 h-6 rounded-full border border-white/20 transition-all ${
                  currentTheme === tKey ? "scale-125 border-white" : "opacity-60 hover:opacity-100"
                }`}
                style={{ backgroundColor: THEMES[tKey].primary }}
              />
            ))}
          </div>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="px-6 py-2 rounded-full border border-white/30 backdrop-blur-md hover:bg-white hover:text-black transition-all duration-500 tracking-widest text-xs uppercase"
          >
            {isPlaying ? "Fast Rotate ⚡" : "Slow Rotate 🐢"}
          </button>
        </div>
      </header>

      <div className="w-full h-full">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#fff" />
          <pointLight position={[-10, -10, -10]} intensity={1} color={activeTheme.primary} />

          <Sparkles count={80} scale={10} size={3} speed={0.4} color={activeTheme.primary} />

          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <WatchModel isPlaying={isPlaying} themeColor={activeTheme.primary} />
          </Float>

          <Text
            position={[0, -2.5, 0]}
            fontSize={0.35}
            color={activeTheme.primary}
            letterSpacing={0.2}
            anchorX="center"
            anchorY="middle"
          >
            LIVE SPOTIFY SYNC
          </Text>

          <OrbitControls enableZoom={false} autoRotate={!isPlaying} autoRotateSpeed={1} />
        </Canvas>
      </div>

      <div className="absolute bottom-8 left-8 z-10 bg-black/40 backdrop-blur-md p-4 rounded-xl border border-white/10 max-w-sm">
        <p className="text-xs tracking-widest text-emerald-400 font-sans uppercase font-bold mb-2">
          ● Spotify Live Playlists
        </p>
        {spotifyData.length > 0 ? (
          <ul className="space-y-2 text-xs font-sans">
            {spotifyData.map((item, idx) => (
              <li key={idx} className="flex items-center justify-between text-gray-300 hover:text-white transition-all">
                <span className="truncate pr-2">{item.name}</span>
                <a
                  href={item.external_urls?.spotify}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[10px] underline text-emerald-400 hover:text-emerald-300"
                >
                  Listen ↗
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-gray-400 font-sans">Connecting to Spotify API...</p>
        )}
      </div>
    </main>
  );
}