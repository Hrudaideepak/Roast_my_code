"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="w-full max-w-7xl mx-auto px-6 py-32 flex flex-col md:flex-row gap-20 items-center">
      <div className="flex-1 flex flex-col gap-10">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-4"
        >
          <div className="text-[10px] font-black tracking-[0.4em] text-premium-orange uppercase">
            04 — About Roast Engine
          </div>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white uppercase italic leading-[0.9]">
            Engineered for <br /> 
            <span className="premium-text-gradient">Dependability.</span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="max-w-xl text-zinc-500 text-lg font-medium leading-relaxed uppercase"
        >
          Roast My Code is the cornerstone of development teams that never go dark. 
          We provide the cold, hard truth that your lint rules are too afraid to tell you.
          Built on a foundation of sarcasm and O(n^2) detection algorithms.
        </motion.p>

        <div className="flex gap-4">
          <button className="px-10 py-5 rounded-full border border-white/10 bg-white/5 text-[10px] font-black tracking-[0.2em] text-white/40 hover:text-white hover:border-white/20 transition-all uppercase">
            More About Us
          </button>
        </div>
      </div>

      {/* Decorative 3D-ish Card (Card 03 from image) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        whileHover={{ scale: 1.05, rotate: -2, y: -10 }}
        viewport={{ once: true }}
        transition={{ duration: 1, type: "spring", stiffness: 100 }}
        className="flex-1 w-full max-w-md aspect-[4/5] relative rounded-[48px] overflow-hidden p-12 flex flex-col justify-end bg-gradient-to-br from-premium-orange via-premium-yellow to-[#050505] cursor-pointer shadow-2xl"
      >
        <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" />
        <div className="relative z-10 space-y-4">
          <div className="text-[10px] font-black tracking-[0.4em] text-black uppercase">
            03 —
          </div>
          <h3 className="text-3xl font-black text-black leading-none uppercase">
            ITS THE CORNERSTONE <br /> OF HOMES THAT <br /> NEVER GO DARK.
          </h3>
        </div>
      </motion.div>
    </section>
  );
}
