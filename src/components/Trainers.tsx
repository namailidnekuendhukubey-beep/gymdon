import React, { useState } from "react";
import { motion } from "motion/react";
import { Instagram, Star, Award, ChevronRight, Compass, ShieldCheck } from "lucide-react";
import { trainers } from "../data";
import { Trainer } from "../types";

interface TrainersProps {
  onBookTrainer: (trainerName: string) => void;
}

export default function Trainers({ onBookTrainer }: TrainersProps) {
  const [hoveredTrainer, setHoveredTrainer] = useState<string | null>(null);

  return (
    <section id="trainers" className="py-24 bg-brand-zinc/30 border-y border-zinc-900/40 relative">
      <div className="absolute bottom-0 right-[10%] w-[350px] h-[350px] bg-brand-lime/5 rounded-full blur-[110px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center space-x-2 text-brand-lime font-mono text-xs uppercase tracking-widest font-semibold">
              <Compass className="w-3.5 h-3.5" />
              <span>DONS COMMANDING TEAM</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight uppercase">
              MASTER <br />
              <span className="text-zinc-500">INSTRUCTORS</span>
            </h2>
          </div>
          <p className="text-zinc-400 font-normal leading-relaxed max-w-md text-sm md:text-base">
            Our directors hold active professional sports records, medical kinesiology backgrounds, and are certified under strict international weightlifting and combat guilds.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((trainer) => {
            const isHovered = hoveredTrainer === trainer.id;

            return (
              <div
                key={trainer.id}
                onMouseEnter={() => setHoveredTrainer(trainer.id)}
                onMouseLeave={() => setHoveredTrainer(null)}
                className="bg-brand-zinc border border-zinc-905 rounded-2xl overflow-hidden relative group/card hover:border-zinc-800 transition-all duration-300 flex flex-col justify-between shadow-2xl"
              >
                {/* Photo space */}
                <div className="relative overflow-hidden aspect-[4/5] bg-zinc-950">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover grayscale transition-all duration-500 group-hover/card:scale-105 group-hover/card:grayscale-0 brightness-[0.8]"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle vignette over photograph */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent"></div>

                  {/* Rating indicator */}
                  <div className="absolute top-4 left-4 bg-black/75 backdrop-blur-md rounded-lg px-2.5 py-1 flex items-center space-x-1 border border-zinc-800">
                    <Star className="w-3.5 h-3.5 text-brand-lime fill-brand-lime" />
                    <span className="font-mono text-xs font-bold text-white pr-0.5">{trainer.rating.toFixed(1)}</span>
                  </div>

                  {/* Social handle links */}
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="absolute top-4 right-4 bg-black/75 hover:bg-brand-lime text-zinc-400 hover:text-black p-2 rounded-lg border border-zinc-800 hover:border-brand-lime transition-all duration-200"
                    aria-label={`${trainer.name} instagram handle link`}
                  >
                    <Instagram className="w-4 h-4" />
                  </a>

                  {/* Primary Specialty Tag overlaid inside bottom edge */}
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5">
                    {trainer.specialty.slice(0, 2).map((s, idx) => (
                      <span key={idx} className="bg-zinc-900/90 text-white border border-zinc-800/85 text-[10px] font-mono tracking-wide px-2 py-0.5 rounded-md">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Info Text Content Block */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2 text-left">
                    <div className="space-y-0.5">
                      <h3 className="font-display font-black text-lg text-white group-hover/card:text-brand-lime transition-colors">
                        {trainer.name}
                      </h3>
                      <p className="text-xs font-mono text-zinc-400 font-semibold">{trainer.role}</p>
                    </div>

                    <p className="text-xs text-zinc-400 leading-normal line-clamp-2 italic">
                      "{trainer.bio}"
                    </p>
                  </div>

                  {/* Credentials / Certifications layout */}
                  <div className="space-y-3 pt-3 border-t border-zinc-901">
                    <div className="flex flex-col space-y-1">
                      <span className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase font-black">
                        COMPLIANT CREDENTIALS
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {trainer.certifications.map((cert, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center space-x-1 text-[9px] font-display text-zinc-350 font-medium"
                          >
                            <ShieldCheck className="w-3 h-3 text-brand-lime" />
                            <span>{cert}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => onBookTrainer(trainer.name)}
                      className="w-full py-2.5 bg-[#08080a]/60 hover:bg-brand-lime hover:text-black text-zinc-350 hover:text-black text-[10px] font-display font-extrabold tracking-wider uppercase border border-zinc-900 hover:border-brand-lime rounded-lg transition-all duration-350 cursor-pointer flex items-center justify-center space-x-1.5"
                    >
                      <span>APPOINT COACH EVALUATION</span>
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
