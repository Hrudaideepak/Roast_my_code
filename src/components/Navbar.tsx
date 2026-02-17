import { motion, AnimatePresence } from "framer-motion";
import { Menu, LogOut, User as UserIcon } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import AuthModal from "./AuthModal";
import { useState } from "react";

export default function Navbar() {
  const { user, logout, setIsAuthModalOpen } = useAuth();

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[100] flex justify-center pt-8 px-6">
        <div className="w-full max-w-7xl flex items-center justify-between">
          {/* Logo/Name */}
          <div className="text-white font-black tracking-widest text-xs uppercase cursor-pointer">
            RoastMyCode<span className="text-premium-orange">.</span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            <button className="hidden md:block px-8 py-3 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-[10px] font-black tracking-[0.2em] text-white/60 hover:text-white transition-all uppercase">
              Contact Us
            </button>
            
            {user ? (
              <div className="flex items-center gap-4">
                <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-white/60 uppercase">
                  <UserIcon className="w-3 h-3" />
                  {user.displayName || user.email}
                </div>
                <button 
                  onClick={logout}
                  className="p-3 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-red-500 hover:border-red-500/30 transition-all"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setIsAuthModalOpen(true)}
                className="px-8 py-3 rounded-full bg-premium-orange text-white text-[10px] font-black tracking-[0.2em] hover:bg-premium-yellow hover:text-black transition-all uppercase shadow-[0_0_20px_rgba(255,106,0,0.3)]"
              >
                Sign In
              </button>
            )}
            
            <button className="p-3 text-white/60 hover:text-white transition-colors">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

    </>
  );
}
