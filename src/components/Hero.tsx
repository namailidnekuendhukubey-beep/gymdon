import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Trophy, Users, Flame, ShieldAlert } from "lucide-react";

interface HeroProps {
  onJoinClick: () => void;
}

export default function Hero({ onJoinClick }: HeroProps) {
  const stats = [
    { label: "Colosseum Floor", value: "12,000 SQFT", icon: Trophy, color: "text-amber-400 bg-amber-400/10" },
    { label: "Active Gladiators", value: "1,850+ MEMBERS", icon: Users, color: "text-brand-lime bg-brand-lime/10" },
    { label: "Weekly Live Batches", value: "48 CLASSES", icon: Flame, color: "text-orange-400 bg-orange-400/10" },
  ];

  return (
    <section id="hero" className="relative min-h-screen bg-brand-black flex items-center justify-center overflow-hidden pt-28 pb-16">
      {/* Dynamic Concrete/Carbon Grid Grid Overlay & Lights */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-zinc-900/40 via-brand-black to-brand-black z-0 pointer-events-none"></div>
      
      {/* Decorative Neon Glowing Orbs */}
      <div className="absolute top-[25%] left-[-10%] w-[350px] h-[350px] bg-brand-lime/10 rounded-full blur-[110px] pointer-events-none"></div>
      <div className="absolute bottom-[10%] right-[-10%] w-[400px] h-[400px] bg-emerald-550/10 rounded-full blur-[130px] pointer-events-none animate-pulse-slow"></div>

      {/* Hero Background Image with Parallax & Darken Shading */}
      <div className="absolute inset-0 z-0 opacity-40">
        <img
          src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1920"
          alt="Premium Darkened Gym Background"
          className="w-full h-full object-cover grayscale brightness-[0.25]"
          referrerPolicy="no-referrer"
        />
        {/* Slanted dividers resembling high-end Aura layouts */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-brand-black to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full bg-brand-zinc/80 border border-zinc-800 text-xs text-brand-lime font-mono tracking-widest uppercase"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand-lime animate-ping"></span>
              <span>ESTABLISHED IN UNYIELDING ATHLETICS</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-7.5xl font-display font-black leading-[0.95] tracking-tighter text-white uppercase"
            >
              FORGED IN <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-lime via-yellow-300 to-emerald-450">
                IRON WILL.
              </span>
              <br />
              BUILT FOR DONS.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-xl font-normal"
            >
              Welcome to Gymdons. We don't track steps or pitch soft routines. We design specialized biomechanics, elite sports conditioning, and state-of-the-art power setups for athletes demanding actual physical dominance.
            </motion.p>

            {/* CTA row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <button
                onClick={onJoinClick}
                className="bg-brand-lime hover:bg-brand-lime-hover text-black font-display font-extrabold text-sm tracking-wider uppercase px-8 py-4.5 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-brand-lime/10 cursor-pointer group"
              >
                <span>CHALLENGE YOUR LIMITS</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>
              
              <a
                href="#schedule"
                className="bg-zinc-900 hover:bg-zinc-850 text-white font-display font-bold text-sm tracking-wider uppercase px-8 py-4.5 rounded-xl border border-zinc-800 transition-colors text-center"
              >
                VIRTUAL TIMETABLE
              </a>
            </motion.div>

            {/* Quick Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 border-t border-zinc-900 max-w-lg"
            >
              <div className="flex items-center space-x-2">
                <span className="text-zinc-500 font-mono text-xs">COACHES:</span>
                <span className="text-zinc-305 font-display text-xs font-semibold">COACH MARCUS / SIENNA / VIKTOR</span>
              </div>
              <div className="h-4 w-px bg-zinc-805 hidden sm:block"></div>
              <div className="flex items-center space-x-2">
                <span className="text-zinc-500 font-mono text-xs">VIBE:</span>
                <span className="text-brand-lime font-display text-xs font-bold tracking-wider">PURE GRIT & VELOCITY</span>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Visual Column - Custom Dynamic Overlay and Active Workout Image */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative mx-auto max-w-sm lg:max-w-none"
            >
              {/* Highlight borders */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-lime/30 to-transparent rounded-2xl p-0.5 pointer-events-none"></div>

              {/* Angle card wrapper */}
              <div className="relative rounded-2xl overflow-hidden bg-brand-zinc border border-zinc-850 p-2.5 shadow-2xl shadow-black/80">
                <img
                  src="https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&q=80&w=800"
                  alt="Elite Fighter at Gymdons striking heavy bag"
                  className="w-full aspect-[4/5] object-cover rounded-xl filter grayscale contrast-110"
                  referrerPolicy="no-referrer"
                />

                {/* Overlaid Floating Label */}
                <div className="absolute bottom-6 left-6 right-6 bg-black/85 backdrop-blur-md rounded-xl p-4 border border-zinc-800">
                  <span className="text-[10px] font-mono tracking-widest text-[#ccff00] font-bold block mb-1">
                    ACTIVE SESSIONS OVERVIEW
                  </span>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-display font-bold text-white text-base">Combat Strike Force</h4>
                      <p className="text-xs text-zinc-400">Coach Viktor Petrov • Muay Thai Base</p>
                    </div>
                    <div className="px-2.5 py-1 rounded bg-brand-lime/10 border border-brand-lime/20 text-brand-lime text-[11px] font-mono font-bold uppercase transition-all">
                      9 Slots Left
                    </div>
                  </div>
                </div>

                {/* Floating badge for high-end look */}
                <div className="absolute top-6 right-6 bg-brand-lime text-black rounded-lg px-3 py-1.5 flex items-center space-x-1.5 shadow-lg shadow-black/30">
                  <Flame className="w-4 h-4 fill-black" />
                  <span className="font-display font-extrabold text-[11px] tracking-wider uppercase">HIIT PEAKING</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Stats Strip layout underneath with gentle entrance */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 pt-12 border-t border-zinc-900/80"
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className="bg-brand-zinc/40 rounded-xl p-5 border border-zinc-900 hover:border-zinc-800 transition-all duration-300 flex items-center space-x-4 group"
              >
                <div className={`${stat.color} p-3 rounded-lg group-hover:scale-105 transition-transform duration-300`}>
                  <Icon className="w-6 h-6 stroke-[2]" />
                </div>
                <div>
                  <span className="text-xs font-mono text-zinc-500 block uppercase tracking-wider">{stat.label}</span>
                  <span className="text-lg font-display font-black text-white hover:text-brand-lime transition-colors">
                    {stat.value}
                  </span>
                </div>
              </div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
