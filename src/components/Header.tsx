"use client";

import { motion } from "framer-motion";

export default function Header() {
  return (
    <header className="flex flex-col items-center justify-center pt-24 pb-12 gap-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-[10px] tracking-[0.2em] font-mono text-premium-orange/80 uppercase"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-premium-orange animate-pulse" />
        Vibe check initiated
      </motion.div>
      
      <div className="flex flex-col gap-2">
        <h1 className="text-6xl md:text-8xl font-[900] tracking-[-0.04em] leading-[0.9] uppercase italic">
          <span className="block text-white">Stand Against</span>
          <span className="block premium-text-gradient">The Code.</span>
        </h1>
        <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white/40 uppercase mt-4">
          Stay Ready. Stay Roasted.
        </h2>
      </div>

      <p className="max-w-xl text-zinc-500 text-sm md:text-lg leading-relaxed font-medium">
        The ultimate AI senior dev that won&apos;t hold back. 
        Analyze your GitHub profile with the most devastating roast engine ever built.
      </p>
    </header>
  );
}
