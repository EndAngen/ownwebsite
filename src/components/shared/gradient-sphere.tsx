"use client";

import { motion } from "framer-motion";

export function GradientSphere() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[440px]">
      <motion.div
        className="absolute inset-0 rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "conic-gradient(from 90deg, #6366f1, #8b5cf6, #06b6d4, #6366f1)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="absolute inset-[6%] rounded-full opacity-90"
        style={{
          background:
            "conic-gradient(from 180deg, #6366f1, #8b5cf6 35%, #06b6d4 65%, #6366f1)",
        }}
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute inset-[3px] rounded-full bg-background/40 backdrop-blur-2xl" />
      </motion.div>

      <motion.div
        className="absolute inset-[6%] rounded-full mix-blend-screen"
        style={{
          background:
            "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.85) 0%, transparent 40%)",
        }}
        animate={{ opacity: [0.6, 0.95, 0.6] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute inset-[6%] rounded-full border border-white/10 [mask-image:radial-gradient(circle,black_60%,transparent_100%)]">
        <div className="absolute inset-0 rounded-full bg-[repeating-linear-gradient(transparent,transparent_11px,rgba(255,255,255,0.12)_12px)]" />
        <div className="absolute inset-0 rounded-full bg-[repeating-linear-gradient(90deg,transparent,transparent_11px,rgba(255,255,255,0.12)_12px)]" />
      </div>

      <div className="absolute inset-[6%] rounded-full shadow-[inset_0_0_60px_20px_rgba(0,0,0,0.45)]" />

      {[
        { size: 14, top: "8%", left: "18%", delay: 0 },
        { size: 10, top: "72%", left: "6%", delay: -2 },
        { size: 18, top: "80%", left: "78%", delay: -4 },
        { size: 8, top: "22%", left: "88%", delay: -1.5 },
      ].map((dot, i) => (
        <motion.span
          key={i}
          className="animate-float absolute rounded-full bg-gradient-brand shadow-[0_0_20px_4px_rgba(99,102,241,0.55)]"
          style={{
            width: dot.size,
            height: dot.size,
            top: dot.top,
            left: dot.left,
            animationDelay: `${dot.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
