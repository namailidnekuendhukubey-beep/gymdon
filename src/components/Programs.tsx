import React, { useState } from "react";
import { motion } from "motion/react";
import { Dumbbell, Flame, ShieldAlert, Sparkles, ArrowRight, CheckCircle2, ChevronRight, Activity } from "lucide-react";
import { programs } from "../data";
import { Program } from "../types";

interface ProgramsProps {
  onSelectProgram: (programTitle: string) => void;
}

const IconComponent = ({ name, className }: { name: string; className?: string }) => {
  switch (name) {
    case "Dumbbell":
      return <Dumbbell className={className} />;
    case "Flame":
      return <Flame className={className} />;
    case "ShieldAlert":
      return <ShieldAlert className={className} />;
    case "Sparkles":
      return <Sparkles className={className} />;
    default:
      return <Dumbbell className={className} />;
  }
};

export default function Programs({ onSelectProgram }: ProgramsProps) {
  const [activeTab, setActiveTab] = useState<string>(programs[0].id);

  // Core structured focus-pointers for Gymdons programs
  const extraBenefitsMap: Record<string, string[]> = {
    p1: [
      "Scientific Progressive Overload planning",
      "Velocity & Force profiling to break plateaus",
      "Full digital logging and weight progressions",
      "Structured de-load cycles to protect joints",
    ],
    p2: [
      "Simultaneous Aerobic & Anaerobic stressing",
      "EPOC activation (burn calories in your sleep)",
      "Premium air-mills & sled resistance systems",
      "Continuous heart-rate visual matching",
    ],
    p3: [
      "Primal fight biomechanics & core loadouts",
      "Explosive shoulder and rotational hip drive",
      "Premium multi-padded punching spaces",
      "Calorie decimation & situational vigilance",
    ],
    p4: [
      "Fascial release and joint lubrication",
      "Targeted lower-back postural reclamation",
      "Active respiratory calibration drills",
      "Perfect functional active range recovery",
    ],
  };

  const selectedProgram = programs.find((p) => p.id === activeTab) || programs[0];

  return (
    <section id="programs" className="py-24 bg-brand-zinc/30 border-y border-zinc-900/40 relative">
      <div className="absolute top-0 right-[15%] w-[300px] h-[300px] bg-brand-lime/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center space-x-2 text-brand-lime font-mono text-xs uppercase tracking-widest font-semibold">
              <Activity className="w-3.5 h-3.5" />
              <span>STRICTLY ATHLETIC PROGRAMMING</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight uppercase">
              DONS SELECTIVE <br />
              <span className="text-zinc-500">CURRICULUM</span>
            </h2>
          </div>
          <p className="text-zinc-400 font-normal leading-relaxed max-w-md text-sm md:text-base">
            Whether you demand physical power, extreme metabolic endurance, combat mastery, or deep joint-alignment, we have designed a specialized pathway tailored for elite results.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Navigation Cards */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase font-bold px-1 block mb-2">
              SELECT PATHWAY
            </span>
            {programs.map((program) => {
              const isSelected = program.id === activeTab;
              return (
                <button
                  key={program.id}
                  onClick={() => setActiveTab(program.id)}
                  className={`w-full text-left p-5 rounded-xl border transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                    isSelected
                      ? "bg-brand-zinc border-brand-lime shadow-lg shadow-brand-lime/5"
                      : "bg-[#08080a]/60 border-zinc-900 hover:border-zinc-805 hover:bg-brand-zinc/20"
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div
                      className={`p-3 rounded-lg transition-colors ${
                        isSelected ? "bg-brand-lime text-black" : "bg-zinc-900 text-zinc-400 group-hover:text-brand-lime"
                      }`}
                    >
                      <IconComponent name={program.icon} className="w-5 h-5 stroke-[2]" />
                    </div>
                    <div>
                      <h3 className={`font-display font-bold text-sm tracking-wide ${isSelected ? "text-white" : "text-zinc-300 group-hover:text-white"}`}>
                        {program.title}
                      </h3>
                      <span className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase block mt-0.5">
                        Burn: {program.caloriesBurnEstimate}
                      </span>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-5 h-5 transition-transform ${
                      isSelected ? "text-brand-lime translate-x-1" : "text-zinc-600 group-hover:text-zinc-400 group-hover:translate-x-0.5"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: High-Fidelity Detail Panel */}
          <div className="lg:col-span-7">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-brand-zinc/65 rounded-2xl border border-zinc-900 p-6 sm:p-10 relative overflow-hidden shadow-2xl"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <IconComponent name={selectedProgram.icon} className="w-48 h-48 text-white stroke-[1]" />
              </div>

              {/* Status and Intensity Meta */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="px-3 py-1 rounded bg-brand-lime/10 border border-brand-lime/20 text-brand-lime text-[11px] font-mono font-bold tracking-wider uppercase">
                  Intensity: {selectedProgram.intensityString}
                </span>
                <span className="px-3 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-300 text-[11px] font-mono tracking-wider">
                  Est. Burn: {selectedProgram.caloriesBurnEstimate}
                </span>
              </div>

              {/* Title & Tagline */}
              <div className="space-y-2 mb-6">
                <h3 className="text-2xl sm:text-3xl font-display font-black text-white uppercase tracking-tight">
                  {selectedProgram.title}
                </h3>
                <p className="text-zinc-300 font-display font-medium text-sm sm:text-base border-l-2 border-brand-lime pl-3">
                  {selectedProgram.tagline}
                </p>
              </div>

              {/* Main Description */}
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-8">
                {selectedProgram.description}
              </p>

              {/* Key Features Bullet List */}
              <div className="space-y-4 mb-8">
                <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase font-black block">
                  SYSTEMATIC PROTOCOLS & BENEFITS
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {extraBenefitsMap[selectedProgram.id]?.map((benefit, i) => (
                    <div key={i} className="flex items-start space-x-2.5">
                      <CheckCircle2 className="w-4 h-4 text-brand-lime mt-1 shrink-0" />
                      <span className="text-xs sm:text-sm text-zinc-350 leading-normal">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action row to Book / Inquire */}
              <div className="pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <div className="text-left">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">START PROGRAM</span>
                  <span className="text-xs text-zinc-300 font-semibold">Introductory trial slot available</span>
                </div>
                <button
                  onClick={() => onSelectProgram(selectedProgram.title)}
                  className="bg-zinc-900 hover:bg-brand-lime hover:text-black text-white font-display font-bold text-xs tracking-wider uppercase px-6 py-3.5 rounded-lg border border-zinc-800 hover:border-brand-lime transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <span>Book Intake Call</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
