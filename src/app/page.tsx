"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import RoastCard from "@/components/RoastCard";
import StatsGrid from "@/components/StatsGrid";
import Background from "@/components/Background";
import FeatureCards from "@/components/FeatureCards";
import AboutSection from "@/components/AboutSection";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/context/AuthContext";
import AuthModal from "@/components/AuthModal";
import confetti from "canvas-confetti";

interface GitHubStats {
  repoCount: number;
  lastCommit: string;
  topLanguage: string;
  confusionLevel: string;
}

export default function Home() {
  const [roast, setRoast] = useState<string | null>(null);
  const [username, setUsername] = useState("");
  const [stats, setStats] = useState<GitHubStats | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { user, setIsAuthModalOpen } = useAuth();

  const handleSearch = async (targetUser: string) => {
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }

    setIsLoading(true);
    setRoast(null);
    setUsername(targetUser);
    
    try {
      const response = await fetch("/api/roast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: targetUser }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to generate roast.");
      }

      const data = await response.json();
      
      setStats(data.stats);
      setRoast(data.roast);

      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#ff6a00", "#ffb300", "#ffffff"],
      });
    } catch (error: unknown) {
      console.error(error);
      const message = error instanceof Error ? error.message : "I couldn't even find your profile to mock it.";
      setRoast(`[SUMMARY]: Error 404: Your productivity not found.\n[BURN_1]: ${message}\n[BURN_2]: Maybe try a valid username?\n[BURN_3]: This interaction is already technical debt.\n[SCORE]: 100`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen relative flex flex-col items-center">
      <Navbar />
      <Background />
      
      {/* Hero Section */}
      <section className="relative z-10 w-full flex flex-col items-center justify-center pt-20 px-6">
        <Header />
        <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-20 flex flex-col items-center gap-4"
            >
              <div className="w-12 h-12 border-4 border-premium-orange/20 border-t-premium-orange rounded-full animate-spin" />
              <p className="font-mono text-xs tracking-widest text-white/40 uppercase animate-pulse">
                Harvesting Disappointment...
              </p>
            </motion.div>
          ) : roast ? (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full flex flex-col items-center pb-32"
            >
              <RoastCard 
                key={username + (roast?.length || 0)} 
                roast={roast} 
                username={username} 
                hasMoreRepos={stats ? stats.repoCount > 2 : false}
              />
              {stats && <StatsGrid stats={stats} />}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </section>


      {/* Editorial Content */}
      <section className="relative z-10 w-full bg-[#050505] mt-32">
        <FeatureCards />
        <AboutSection />
      </section>

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 py-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-[10px] font-black tracking-[0.4em] text-white/20 uppercase">
          © 2024 ROAST MY CODE • ALL DEBT RESERVED
        </div>
        <div className="flex gap-8">
          <a href="#" className="text-[10px] font-black tracking-[0.4em] text-white/40 hover:text-white uppercase transition-colors">Twitter</a>
          <a href="#" className="text-[10px] font-black tracking-[0.4em] text-white/40 hover:text-white uppercase transition-colors">GitHub</a>
          <a href="#" className="text-[10px] font-black tracking-[0.4em] text-white/40 hover:text-white uppercase transition-colors">Terms</a>
        </div>
      </footer>
    </main>
  );
}
