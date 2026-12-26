"use client";

import { motion } from "framer-motion";
import styles from "./Hero.module.css";

const TILES = [
  {
    id: "gear",
    pos: "top-[2%] left-[24%]",
    color: "#a855f7",
    delay: 0,
    dur: 4.6,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
  {
    id: "shield",
    pos: "top-[6%] right-[4%]",
    color: "#00f0ff",
    delay: 0.4,
    dur: 5.1,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: "lock",
    pos: "top-[30%] left-[2%]",
    color: "#ec4899",
    delay: 0.8,
    dur: 4.8,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
  {
    id: "cloud",
    pos: "top-[42%] right-[1%]",
    color: "#f1f5f9",
    delay: 1.1,
    dur: 5.4,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
      </svg>
    ),
  },
  {
    id: "user",
    pos: "bottom-[22%] left-[8%]",
    color: "#00f0ff",
    delay: 1.4,
    dur: 4.9,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20a8 8 0 0 1 16 0" />
      </svg>
    ),
  },
  {
    id: "chat",
    pos: "bottom-[16%] right-[16%]",
    color: "#ec4899",
    delay: 1.8,
    dur: 5.2,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <circle cx="8" cy="10" r="0.8" fill="currentColor" />
        <circle cx="12" cy="10" r="0.8" fill="currentColor" />
        <circle cx="16" cy="10" r="0.8" fill="currentColor" />
      </svg>
    ),
  },
];

export default function FloatingDashboard() {
  return (
    <div className={`${styles.scene} relative flex items-center justify-center`} aria-hidden="true">
      {/* Ambient cyan glow behind window */}
      <div
        className="pointer-events-none absolute inset-12 rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(0,240,255,0.22) 0%, rgba(123,44,191,0.12) 55%, transparent 78%)",
        }}
      />

      {/* Main composition wrapper */}
      <div className="relative h-[360px] w-full max-w-[460px] sm:h-[400px]">
        {/* Subtle constellation lines & nodes */}
        <svg
          viewBox="0 0 460 400"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
          fill="none"
        >
          <polyline
            points="125,65 215,120 315,78 405,155"
            stroke="url(#constLine)"
            strokeWidth="1"
          />
          <polyline
            points="65,165 155,215 110,295"
            stroke="rgba(0,240,255,0.35)"
            strokeWidth="1"
          />
          <polyline
            points="315,215 365,305"
            stroke="rgba(236,72,153,0.3)"
            strokeWidth="1"
          />
          <circle cx="125" cy="65" r="2.5" fill="#00f0ff" />
          <circle cx="215" cy="120" r="2.5" fill="#a855f7" />
          <circle cx="315" cy="78" r="2.5" fill="#00f0ff" />
          <circle cx="405" cy="155" r="2.5" fill="#38bdf8" />
          <defs>
            <linearGradient id="constLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#a855f7" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#00f0ff" stopOpacity="0.3" />
            </linearGradient>
          </defs>
        </svg>

        {/* Perspective glowing grid floor */}
        <div
          className="pointer-events-none absolute inset-x-4 bottom-2 h-20 rounded-xl border border-cyan-400/20"
          style={{
            transform: "perspective(360px) rotateX(58deg)",
            background:
              "linear-gradient(rgba(0,240,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.12) 1px, transparent 1px), linear-gradient(180deg, rgba(0,240,255,0.06), rgba(4,12,26,0.7))",
            backgroundSize: "26px 18px, 26px 18px, 100% 100%",
            boxShadow: "0 12px 40px rgba(0,240,255,0.12)",
          }}
        />

        {/* Center Dark-Glass macOS AI Window */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: [0, -7, 0], scale: 1 }}
          transition={{
            opacity: { duration: 0.7 },
            scale: { duration: 0.7 },
            y: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
          }}
          className="absolute left-1/2 top-[48%] z-10 w-[230px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-cyan-400/25 bg-[#091220]/90 shadow-[0_24px_70px_rgba(0,0,0,0.65),0_0_40px_rgba(0,240,255,0.18)] backdrop-blur-xl sm:w-[260px]"
        >
          {/* Window top bar */}
          <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-3.5 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
          </div>

          {/* Window body with bold AI + animated bars */}
          <div className="flex flex-col items-center px-6 py-7 sm:py-8">
            <span
              className="text-4xl font-extrabold tracking-tight sm:text-5xl"
              style={{
                background: "linear-gradient(135deg, #ffffff 30%, #67e8f9 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 0 18px rgba(0,240,255,0.35))",
              }}
            >
              AI
            </span>

            <div className="mt-4 flex w-16 flex-col gap-2">
              <motion.span
                animate={{ scaleX: [0.7, 1, 0.7] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                className="h-1.5 w-full origin-left rounded-full bg-cyan-400/80"
              />
              <motion.span
                animate={{ scaleX: [0.9, 0.55, 0.9] }}
                transition={{ duration: 2.9, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                className="h-1.5 w-4/5 origin-left rounded-full bg-violet-500/85"
              />
              <motion.span
                animate={{ scaleX: [0.5, 0.85, 0.5] }}
                transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                className="h-1.5 w-3/5 origin-left rounded-full bg-slate-500/80"
              />
            </div>
          </div>
        </motion.div>

        {/* 6 Floating Neon Icon Tiles */}
        {TILES.map((tile) => (
          <motion.div
            key={tile.id}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
            transition={{
              opacity: { duration: 0.6, delay: tile.delay * 0.35 },
              scale: { duration: 0.6, delay: tile.delay * 0.35 },
              y: { duration: tile.dur, repeat: Infinity, ease: "easeInOut", delay: tile.delay },
            }}
            className={`absolute ${tile.pos} z-20 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-[#0a1324]/90 backdrop-blur-md sm:h-14 sm:w-14`}
            style={{
              color: tile.color,
              boxShadow: `0 12px 30px rgba(0,0,0,0.55), 0 0 24px ${tile.color}33`,
            }}
          >
            {tile.icon}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
