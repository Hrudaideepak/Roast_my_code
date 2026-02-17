"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { motion } from "framer-motion";
import { useSoundEffects } from "@/lib/sounds";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  onSearch: (username: string) => void;
  isLoading: boolean;
}

export default function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [username, setUsername] = useState("");
  const { playBurnSound } = useSoundEffects();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      playBurnSound();
      onSearch(username.trim());
    }
  };

  return (
    <div className="w-full max-w-2xl px-4 flex flex-col items-center gap-8">
      <form onSubmit={handleSubmit} className="w-full">
        <div className="relative group glass-panel rounded-full p-2 pl-8 flex items-center transition-all duration-500 hover:border-premium-orange/30">
          <Search className="w-5 h-5 text-white/30 group-focus-within:text-premium-orange transition-colors" />
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="ENTER GITHUB USERNAME"
            className="flex-1 bg-transparent border-none focus:outline-none focus:ring-0 text-white px-6 py-4 font-bold tracking-widest text-sm placeholder:text-white/20 uppercase"
            disabled={isLoading}
          />
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={isLoading}
            className={cn(
              "relative flex items-center gap-3 px-8 py-4 rounded-full font-black text-xs tracking-[0.2em] transition-all duration-300 uppercase shrink-0",
              isLoading 
                ? "bg-white/10 text-white/30" 
                : "bg-white text-black hover:bg-premium-orange hover:text-white"
            )}
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
            ) : (
              <>
                <span>Generate Burn</span>
              </>
            )}
          </motion.button>
        </div>
      </form>

      <div className="flex flex-wrap justify-center gap-4">
        <button className="px-6 py-2 rounded-full border border-white/10 bg-white/5 text-[10px] font-bold tracking-widest text-white/40 hover:text-white hover:border-white/20 transition-all uppercase">
          Speak to an Expert
        </button>
        <button className="px-6 py-2 rounded-full border border-white/10 bg-white/5 text-[10px] font-bold tracking-widest text-white/40 hover:text-white hover:border-white/20 transition-all uppercase">
          Tutorial Hell?
        </button>
      </div>
    </div>
  );
}
