"use client";

import { motion } from "framer-motion";

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#050505]">
      {/* Mesh Gradient Layer */}
      <div className="mesh-gradient-premium absolute inset-0 opacity-40" />
      
      {/* Noise Texture (Subtle) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />

      {/* Primary Fluid Blob (Large Orange) */}
      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, 60, 0],
          scale: [1, 1.1, 1],
          rotate: [0, 10, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-1/4 -left-1/4 w-[800px] h-[800px] bg-premium-orange/20 blur-[150px] rounded-full mix-blend-screen"
      />

      {/* Secondary Fluid Blob (Yellow) */}
      <motion.div
        animate={{
          x: [0, -60, 0],
          y: [0, 40, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-premium-yellow/15 blur-[120px] rounded-full mix-blend-screen"
      />

      {/* Accent Blob (Cyan/Blue for highlights) */}
      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-1/4 left-1/4 w-[500px] h-[500px] bg-premium-cyan/10 blur-[100px] rounded-full mix-blend-overlay"
      />

      {/* Moving Scanline Overlay */}
      <div className="absolute inset-0 z-50 pointer-events-none overflow-hidden opacity-5">
        <div className="w-full h-[50%] bg-gradient-to-b from-transparent via-premium-orange/10 to-transparent animate-scanline" />
      </div>
    </div>
  );
}
