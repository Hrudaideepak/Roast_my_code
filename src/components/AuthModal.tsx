"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, Github, Chrome } from "lucide-react";
import { 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  updateProfile
} from "firebase/auth";
import { auth, googleProvider, isConfigured } from "@/lib/firebase";
import { cn } from "@/lib/utils";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Clear error when switching modes
  useEffect(() => {
    setError("");
  }, [isLogin]);

  const handleGoogleSignIn = async () => {
    if (!isConfigured || !auth) {
      setError("Firebase is not configured yet. Please provide the authorization code.");
      return;
    }
    setIsLoading(true);
    setError("");
    try {
      await signInWithPopup(auth, googleProvider);
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to sign in with Google");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConfigured || !auth) {
      setError("Firebase is not configured yet. Please provide the authorization code.");
      return;
    }
    setIsLoading(true);
    setError("");
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const userCred = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCred.user, { displayName: name });
      }
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-md bg-[#0A0A0A] border border-white/10 rounded-[48px] overflow-hidden p-12"
      >
        {!isConfigured && (
          <div className="mb-8 p-4 bg-premium-orange/10 border border-premium-orange/20 rounded-2xl">
            <p className="text-[10px] font-black text-premium-orange uppercase tracking-widest text-center leading-relaxed">
              System Alert: Firebase Initialization Pending. <br/> Authentication features are in simulation mode.
            </p>
          </div>
        )}
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 text-white/20 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="space-y-8">
          <div className="flex bg-white/5 p-1 rounded-2xl border border-white/5">
            <button
              onClick={() => setIsLogin(true)}
              className={cn(
                "flex-1 py-3 rounded-xl text-[10px] font-black tracking-widest transition-all",
                isLogin ? "bg-white text-black" : "text-white/40 hover:text-white"
              )}
            >
              LOGIN
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={cn(
                "flex-1 py-3 rounded-xl text-[10px] font-black tracking-widest transition-all",
                !isLogin ? "bg-white text-black" : "text-white/40 hover:text-white"
              )}
            >
              SIGN UP
            </button>
          </div>

          <div className="space-y-2">
            <h2 className="text-4xl font-black text-white italic uppercase leading-none">
              {isLogin ? "Welcome Back." : "Join the Roast."}
            </h2>
          </div>

          <form onSubmit={handleEmailAuth} className="space-y-4">
            {!isLogin && (
              <div className="relative">
                <input
                  type="text"
                  placeholder="USERNAME"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white text-xs font-bold tracking-widest focus:outline-none focus:border-premium-orange transition-all uppercase"
                />
              </div>
            )}
            <div className="relative">
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white text-xs font-bold tracking-widest focus:outline-none focus:border-premium-orange transition-all uppercase"
              />
            </div>
            <div className="relative">
              <input
                type="password"
                placeholder="PASSWORD"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white text-xs font-bold tracking-widest focus:outline-none focus:border-premium-orange transition-all uppercase"
              />
            </div>

            {error && <p className="text-red-500 text-[10px] font-black uppercase tracking-widest">{error}</p>}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-5 rounded-full bg-white text-black text-[10px] font-black tracking-[0.2em] hover:bg-premium-orange hover:text-white transition-all uppercase disabled:opacity-50"
            >
              {isLoading ? "Processing..." : (isLogin ? "SIGN IN" : "CREATE ACCOUNT")}
            </button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/5" />
            </div>
            <div className="relative flex justify-center text-[10px] font-black uppercase tracking-widest">
              <span className="bg-[#0A0A0A] px-4 text-white/20">OR CONTINUE WITH</span>
            </div>
          </div>

          <button
            onClick={handleGoogleSignIn}
            disabled={isLoading}
            className="w-full py-5 rounded-full border border-white/10 bg-white/5 text-white text-[10px] font-black tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-white/10 transition-all uppercase"
          >
            <Chrome className="w-4 h-4" />
            GOOGLE
          </button>

        </div>
      </motion.div>
    </div>
  );
}
