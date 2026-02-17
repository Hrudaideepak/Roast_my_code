"use client";

import { motion } from "framer-motion";
import { Zap, Target, ShieldCheck } from "lucide-react";

const features = [
  {
    index: "01",
    title: "ENGINEERED FOR DISAPPOINTMENT",
    description: "Our proprietary AI models are trained on millions of hours of sleep-deprived senior developer rants.",
    icon: Zap,
    gradient: "from-premium-orange to-premium-yellow",
  },
  {
    index: "02",
    title: "TECHNICAL DEBT DETECTION",
    description: "We don't just see code; we see the tears you shed while writing that legacy monolith at 3 AM.",
    icon: Target,
    gradient: "from-premium-yellow to-premium-orange",
  },
  {
    index: "03",
    title: "ROAST-DRIVEN DEVELOPMENT",
    description: "The only metric that matters. If you aren't crying, you aren't coding. Stay ready for the burn.",
    icon: ShieldCheck,
    gradient: "from-premium-cyan to-premium-orange",
  },
];

export default function FeatureCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-7xl mx-auto px-6 py-24">
      {features.map((feature, idx) => (
        <motion.div
          key={feature.index}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.2, duration: 0.8, ease: "easeOut" }}
          className="relative group flex flex-col gap-8 p-12 rounded-[48px] bg-[#0A0A0A] border border-white/5 overflow-hidden hover:border-white/10 transition-all"
        >
          {/* Index Number */}
          <div className="text-[10px] font-black tracking-[0.4em] text-white/20 uppercase">
            {feature.index} —
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-2xl font-black tracking-tight text-white leading-tight uppercase">
              {feature.title}
            </h3>
            <p className="text-zinc-500 text-sm font-medium leading-relaxed uppercase">
              {feature.description}
            </p>
          </div>

          {/* 3D-ish Icon */}
          <div className="mt-8 relative">
            <div className={`absolute inset-0 blur-2xl opacity-20 bg-gradient-to-tr ${feature.gradient}`} />
            <div className="relative w-16 h-16 flex items-center justify-center rounded-3xl bg-white/5 border border-white/10">
              <feature.icon className={`w-8 h-8 text-white group-hover:scale-110 transition-transform duration-500`} />
            </div>
          </div>

          {/* Background Highlight */}
          <div className={`absolute top-0 right-0 w-32 h-32 blur-[100px] opacity-0 group-hover:opacity-10 bg-gradient-to-tr ${feature.gradient} transition-opacity`} />
        </motion.div>
      ))}
    </div>
  );
}
