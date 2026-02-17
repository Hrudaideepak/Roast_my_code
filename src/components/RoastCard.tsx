"use client";

import { useState, useEffect, useRef } from "react";
import { Terminal as TerminalIcon, Copy, Share2, Linkedin, Github, Download, Image, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSoundEffects } from "@/lib/sounds";
import html2canvas from "html2canvas";

interface RoastCardProps {
  roast: string;
  username: string;
  hasMoreRepos: boolean;
}

export default function RoastCard({ roast: initialRoast, username, hasMoreRepos }: RoastCardProps) {
  const [roast, setRoast] = useState(initialRoast);
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isExporting, setIsExporting] = useState(false);
  const [isRoastingMore, setIsRoastingMore] = useState(false);
  const [hasFullRoast, setHasFullRoast] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const { playTypingSound } = useSoundEffects();

  // Parse structured roast
  const parseRoast = (text: string) => {
    const summaryText = text.match(/\[SUMMARY\]: (.*)/)?.[1] || "";
    const burnsList = [
      text.match(/\[BURN_1\]: (.*)/)?.[1],
      text.match(/\[BURN_2\]: (.*)/)?.[1],
    ].filter(Boolean) as string[];
    const repoDetailsText = text.match(/\[REPO_DETAILS\]:([\s\S]*?)(?=\[CONSTRUCTIVE_INSIGHT\]|\[SCORE\]|$)/)?.[1]?.trim() || "";
    const constructiveInsightText = text.match(/\[CONSTRUCTIVE_INSIGHT\]:([\s\S]*?)(?=\[SCORE\]|$)/)?.[1]?.trim() || "";
    const scoreVal = parseInt(text.match(/\[SCORE\]: (\d+)/)?.[1] || "0");
    return { summary: summaryText, burns: burnsList, score: scoreVal, repoDetails: repoDetailsText, constructiveInsight: constructiveInsightText };
  };

  const { summary, burns, score, repoDetails, constructiveInsight } = parseRoast(roast);
  
  const formattedRepoRoasts = repoDetails
    ? `\n\n--- 📂 REPOSITORY AUDIT ---\n${repoDetails}`
    : "";

  const formattedInsight = constructiveInsight
    ? `\n\n--- 💡 CONSTRUCTIVE INSIGHT ---\n${constructiveInsight}`
    : "";

  const fullText = `${summary}\n\n${burns.map((b, i) => `${i + 1}. ${b}`).join("\n\n")}${formattedRepoRoasts}${formattedInsight}`;

  useEffect(() => {
    // Voice Synthesis logic
    if (currentIndex === 1 && typeof window !== "undefined") {
      const utterance = new SpeechSynthesisUtterance(summary);
      utterance.rate = 0.9;
      utterance.pitch = 0.8;
      // Try to find a cynical/deep voice
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(v => v.name.includes("Google UK English Male") || v.name.includes("Male"));
      if (preferredVoice) utterance.voice = preferredVoice;
      window.speechSynthesis.speak(utterance);
    }
  }, [currentIndex, summary]);

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + fullText[currentIndex]);
        playTypingSound();
        setCurrentIndex((prev) => prev + 1);
      }, 5); // Even faster typing
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, fullText, playTypingSound]);


  const copyToClipboard = () => {
    navigator.clipboard.writeText(roast);
  };

  const shareOnX = () => {
    const text = encodeURIComponent(`ROASTED! 🤘 My @RoastMyCode Spaghetti Score is ${score}/100. \n\nCheck your GitHub shame at ${window.location.origin}`);
    window.open(`https://twitter.com/intent/tweet?text=${text}`, "_blank");
  };

  const shareOnLinkedIn = () => {
    const url = encodeURIComponent(window.location.origin);
    const summaryText = encodeURIComponent(summary);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, "_blank");
  };

  const exportAsImage = async () => {
    if (!cardRef.current) return;
    setIsExporting(true);
    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: "#050505",
        scale: 2,
        logging: false,
        useCORS: true,
      });
      const image = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = image;
      link.download = `roast-report-${Date.now()}.png`;
      link.click();
    } catch (err) {
      console.error("Failed to export image:", err);
    } finally {
      setIsExporting(false);
    }
  };

  const downloadReport = () => {
    const report = `
=== ROAST MY CODE REPORT ===
    
SUMMARY:
${summary}

STATS:
Spaghetti Score: ${score}/100

BURNS:
${burns.map((b, i) => `${i + 1}. ${b}`).join("\n")}

REPOSITORY AUDIT:
${repoDetails}

Generated at: ${new Date().toLocaleString()}
RoastMyCode.com
    `.trim();

    const blob = new Blob([report], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `roast-audit-${Date.now()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const roastMore = async () => {
    setIsRoastingMore(true);
    try {
      const response = await fetch("/api/roast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, full: true }),
      });

      if (!response.ok) throw new Error("Failed to deep dive.");
      const data = await response.json();
      
      setRoast(data.roast);
      setDisplayText("");
      setCurrentIndex(0);
      setHasFullRoast(true);
      
      // Stop current speaking if any
      window.speechSynthesis.cancel();
    } catch (err) {
      console.error(err);
    } finally {
      setIsRoastingMore(false);
    }
  };

  const copyForGitHub = () => {
    const badgeColor = score > 70 ? "red" : score > 40 ? "orange" : "green";
    const markdown = `
### 🤘 Roasted by RoastMyCode
[![Spaghetti Score](https://img.shields.io/badge/Spaghetti_Score-${score}%2F100-${badgeColor}?style=for-the-badge&logo=github)](https://roast-my-code.vercel.app)

> "${summary}"

[Get your own roast here](https://roast-my-code.vercel.app)
    `.trim();
    navigator.clipboard.writeText(markdown);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ 
        opacity: 1, 
        y: 0,
        x: score > 70 ? [0, -5, 5, -5, 5, 0] : 0,
      }}
      transition={{
        x: { duration: 0.3, repeat: score > 70 ? 2 : 0 }
      }}
      className="relative w-full max-w-4xl mx-auto mt-20 overflow-hidden rounded-[40px] glass-panel p-1"
      ref={cardRef}
    >
      {/* Scanline Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none scanline-overlay opacity-20" />

      <div className="bg-[#050505]/60 rounded-[38px] overflow-hidden">
        {/* Terminal Header */}
        <div className="relative z-20 flex items-center justify-between px-10 py-8 border-b border-white/5 bg-white/[0.02]">
          <div className="flex items-center gap-6">
            <div className="flex gap-2.5">
              <div className="w-3.5 h-3.5 rounded-full bg-red-500/20 border border-red-500/40" />
              <div className="w-3.5 h-3.5 rounded-full bg-yellow-500/20 border border-yellow-500/40" />
              <div className="w-3.5 h-3.5 rounded-full bg-green-500/20 border border-green-500/40" />
            </div>
            <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-black tracking-widest text-white/40 uppercase flex items-center gap-2">
              <TerminalIcon className="w-3 h-3" /> roast_engine v4.0
            </div>
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={shareOnX}
              className="p-3 rounded-full bg-white/5 border border-white/10 text-white/40 hover:text-premium-orange hover:bg-white/10 transition-all"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <button 
              onClick={copyToClipboard}
              className="p-3 rounded-full bg-white/5 border border-white/10 text-white/40 hover:text-white hover:bg-white/10 transition-all"
            >
              <Copy className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Terminal Content */}
        <div className="relative z-20 p-12 font-mono text-base md:text-lg leading-relaxed min-h-[400px] bg-gradient-to-b from-transparent to-premium-orange/[0.02]">
          <div className="space-y-8">
            <div className="flex justify-between items-start">
              <div className="flex gap-4 text-premium-orange/60">
                <span className="shrink-0 font-bold">$</span>
                <span className="text-white/80 font-bold tracking-tight">init_vibe_burn --force-emotional-damage</span>
              </div>
              
              {currentIndex >= fullText.length && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-right"
                >
                  <div className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] mb-1">Spaghetti Score</div>
                  <div className={`text-6xl font-black ${score > 70 ? "text-premium-orange animate-vibrate" : "text-white"} italic tracking-tighter`}>
                    {score}<span className="text-2xl text-white/20 not-italic">/100</span>
                  </div>
                </motion.div>
              )}
            </div>

            <div className="inline-flex items-center gap-3 text-premium-yellow/80 bg-premium-yellow/5 px-4 py-2 rounded-lg border border-premium-yellow/10">
              <span className="w-2 h-2 rounded-full bg-premium-yellow animate-pulse" />
              <span className="text-xs font-black uppercase tracking-widest">Compiling Disappointment...</span>
            </div>
            
            <div className="text-white/90 whitespace-pre-wrap font-medium leading-[1.8]">
              {displayText}
              {!isRoastingMore && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="inline-block w-2.5 h-6 bg-premium-orange ml-2 align-middle"
                />
              )}
            </div>

            {isRoastingMore && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-4 py-8"
              >
                <div className="w-6 h-6 border-2 border-premium-orange/20 border-t-premium-orange rounded-full animate-spin" />
                <span className="text-xs font-black text-premium-orange uppercase tracking-widest animate-pulse">Deep Diving into your technical debt...</span>
              </motion.div>
            )}

            {currentIndex >= fullText.length && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="pt-12 space-y-8"
              >
                {/* Share Suite */}
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={shareOnX}
                    className="flex-1 min-w-[140px] px-6 py-4 bg-white text-black font-black text-[10px] tracking-[0.2em] rounded-2xl hover:bg-premium-orange hover:text-white transition-all uppercase flex items-center justify-center gap-3"
                  >
                    <Share2 className="w-4 h-4" /> Share on X
                  </button>
                  <button
                    onClick={shareOnLinkedIn}
                    className="flex-1 min-w-[140px] px-6 py-4 bg-[#0A66C2]/10 border border-[#0A66C2]/20 text-[#0A66C2] font-black text-[10px] tracking-[0.2em] rounded-2xl hover:bg-[#0A66C2] hover:text-white transition-all uppercase flex items-center justify-center gap-3"
                  >
                    <Linkedin className="w-4 h-4" /> LinkedIn
                  </button>
                  <button
                    onClick={copyForGitHub}
                    className="flex-1 min-w-[140px] px-6 py-4 bg-white/5 border border-white/10 text-white font-black text-[10px] tracking-[0.2em] rounded-2xl hover:bg-white/10 transition-all uppercase flex items-center justify-center gap-3"
                  >
                    <Github className="w-4 h-4" /> For README
                  </button>
                </div>

                <div className="flex flex-wrap gap-3 pt-4 border-t border-white/5">
                  <button
                    onClick={exportAsImage}
                    disabled={isExporting}
                    className="flex-1 min-w-[140px] px-6 py-4 bg-premium-orange/10 border border-premium-orange/20 text-premium-orange font-black text-[10px] tracking-[0.2em] rounded-2xl hover:bg-premium-orange hover:text-white transition-all uppercase flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    <Image className="w-4 h-4" /> {isExporting ? "Exporting..." : "Save as Image"}
                  </button>
                  <button
                    onClick={downloadReport}
                    className="flex-1 min-w-[140px] px-6 py-4 bg-premium-yellow/10 border border-premium-yellow/20 text-premium-yellow font-black text-[10px] tracking-[0.2em] rounded-2xl hover:bg-premium-yellow hover:text-black transition-all uppercase flex items-center justify-center gap-3"
                  >
                    <FileText className="w-4 h-4" /> Download Report
                  </button>
                </div>

                <div className="pt-4 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/5">
                  <div className="flex gap-4">
                    {!hasFullRoast && hasMoreRepos && (
                      <button
                        onClick={roastMore}
                        disabled={isRoastingMore}
                        className="px-8 py-4 bg-premium-orange/10 border border-premium-orange/20 text-premium-orange font-black text-[10px] tracking-[0.2em] rounded-2xl hover:bg-premium-orange hover:text-white transition-all uppercase disabled:opacity-50"
                      >
                        {isRoastingMore ? "Auditing..." : "Deep Dive (Roast All)"}
                      </button>
                    )}
                  </div>
                  
                  <button
                    onClick={() => window.location.reload()}
                    className="text-[10px] font-black text-white/20 hover:text-white transition-colors uppercase tracking-[0.3em]"
                  >
                    OWN A SMARTWALL TODAY
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
