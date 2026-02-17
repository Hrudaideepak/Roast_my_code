"use client";

import { motion } from "framer-motion";
import { Code2, GitCommit, Layout, Zap } from "lucide-react";

interface StatsGridProps {
  stats: {
    repoCount: number;
    lastCommit: string;
    topLanguage: string;
    confusionLevel: string;
  };
}

export default function StatsGrid({ stats }: StatsGridProps) {
  const items = [
    {
      label: "Hoarded Projects",
      value: stats.repoCount,
      icon: Layout,
      color: "text-premium-orange",
      description: "Unfinished ideas"
    },
    {
      label: "Last Sign of Life",
      value: stats.lastCommit,
      icon: GitCommit,
      color: "text-premium-yellow",
      description: "When you tried"
    },
    {
      label: "Main Addiction",
      value: stats.topLanguage,
      icon: Code2,
      color: "text-premium-cyan",
      description: "Your comfort zone"
    },
    {
      label: "Confusion Level",
      value: stats.confusionLevel,
      icon: Zap,
      color: "text-white",
      description: "Junior energy"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl mx-auto mt-12 px-4 font-sans">
      {items.map((item, index) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="glass-panel p-8 rounded-3xl relative overflow-hidden group hover:bg-white/[0.05] transition-all"
        >
          <div className="absolute top-0 right-0 p-8 opacity-[0.05] group-hover:opacity-[0.15] transition-opacity">
            <item.icon className="w-16 h-16" />
          </div>
          
          <div className="flex flex-col gap-4 relative z-10">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black tracking-[0.2em] text-white/30 uppercase">{String(index + 1).padStart(2, '0')} —</span>
            </div>
            
            <div className="space-y-1">
              <div className="text-4xl font-black tracking-tighter text-white">
                {item.value}
              </div>
              <div className="text-[10px] font-bold tracking-widest text-white/40 uppercase">
                {item.label}
              </div>
            </div>

            <div className="text-[10px] text-premium-orange font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
              {item.description}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
