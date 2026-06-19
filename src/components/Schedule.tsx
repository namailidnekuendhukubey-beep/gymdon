import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Clock, MapPin, User, CheckCircle, ChevronDown, Calendar, AlertCircle } from "lucide-react";
import { classSessions } from "../data";
import { ClassSession } from "../types";

interface ScheduleProps {
  onBookSlot: (className: string, trainer: string, time: string) => void;
}

export default function Schedule({ onBookSlot }: ScheduleProps) {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const categories = [
    { id: "all", name: "All Genres" },
    { id: "strength", name: "Strength" },
    { id: "cardio", name: "Cardio & HIIT" },
    { id: "combat", name: "Combat Sports" },
    { id: "mind-body", name: "Restoration" },
  ];

  const [selectedDay, setSelectedDay] = useState<string>("Monday");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Filter sessions
  const filteredSessions = classSessions.filter((session) => {
    // We can map mock sessions to Monday-Friday based on ID prefixes
    // Monday: c1-c4; Tuesday: c5-c7; Wednesday: c8-c10; Thursday: c11-c13; Friday: c14-c16
    let sessionDay = "Monday";
    const idNum = parseInt(session.id.replace("c", ""), 10);
    if (idNum >= 1 && idNum <= 4) sessionDay = "Monday";
    else if (idNum >= 5 && idNum <= 7) sessionDay = "Tuesday";
    else if (idNum >= 8 && idNum <= 10) sessionDay = "Wednesday";
    else if (idNum >= 11 && idNum <= 13) sessionDay = "Thursday";
    else if (idNum >= 14 && idNum <= 16) sessionDay = "Friday";

    const dayMatches = sessionDay === selectedDay;
    const categoryMatches = selectedCategory === "all" || session.category === selectedCategory;

    return dayMatches && categoryMatches;
  });

  const getCategoryTheme = (category: string) => {
    switch (category) {
      case "strength":
        return {
          bg: "bg-red-400/10 border-red-450/20 text-red-405",
          dot: "bg-red-400",
        };
      case "cardio":
        return {
          bg: "bg-brand-lime/10 border-brand-lime/20 text-brand-lime",
          dot: "bg-brand-lime",
        };
      case "combat":
        return {
          bg: "bg-orange-400/10 border-orange-450/20 text-orange-405",
          dot: "bg-orange-400",
        };
      case "mind-body":
        return {
          bg: "bg-purple-400/10 border-purple-450/20 text-purple-405",
          dot: "bg-purple-400",
        };
      default:
        return {
          bg: "bg-zinc-800 border-zinc-700 text-zinc-300",
          dot: "bg-zinc-400",
        };
    }
  };

  return (
    <section id="schedule" className="py-24 bg-brand-black relative">
      <div className="absolute top-[20%] left-[-15%] w-[400px] h-[400px] bg-brand-lime/5 rounded-full blur-[130px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded bg-zinc-900 border border-zinc-800 text-[11px] font-mono tracking-widest text-[#ccff00] uppercase font-semibold">
            <Calendar className="w-3.5 h-3.5" />
            <span>DAILY PROGRAMMING LOG</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight uppercase text-white">
            WEEKLY FIGHT CARD
          </h2>
          <p className="text-zinc-450 text-sm sm:text-base leading-relaxed">
            Select your combat days, study the slots, and book your intake training session with our master trainers before slots undergo lockout.
          </p>
        </div>

        {/* Day & Genre Toggles Row */}
        <div className="space-y-6 mb-12">
          {/* Day Toggles */}
          <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 bg-brand-zinc/80 border border-zinc-900 rounded-2xl max-w-2xl mx-auto">
            {days.map((day) => {
              const isSelected = day === selectedDay;
              return (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`flex-1 min-w-[90px] text-center py-3 px-3 rounded-xl font-display font-bold text-xs tracking-wide uppercase transition-all duration-300 cursor-pointer ${
                    isSelected ? "bg-brand-lime text-black shadow-lg" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          {/* Genre Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
            {categories.map((cat) => {
              const isSelected = cat.id === selectedCategory;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-lg border text-xs font-mono tracking-wider transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "bg-zinc-850 text-brand-lime border-brand-lime/40"
                      : "bg-[#08080a]/40 text-zinc-500 border-zinc-900 hover:border-zinc-800 hover:text-zinc-300"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Class Timetable Grid */}
        <div className="overflow-hidden bg-brand-zinc rounded-2xl border border-zinc-900 shadow-2xl p-4 sm:p-6">
          <div className="space-y-4">
            <div className="hidden lg:grid lg:grid-cols-12 gap-4 px-6 py-3 border-b border-zinc-900 text-zinc-500 text-[10px] font-mono tracking-widest uppercase font-extrabold">
              <div className="lg:col-span-2">TIMING</div>
              <div className="lg:col-span-4">CLASS SQUADS</div>
              <div className="lg:col-span-2">COACH</div>
              <div className="lg:col-span-2">ZONE LOCATION</div>
              <div className="lg:col-span-2 text-right">BOOKING STATUS</div>
            </div>

            <AnimatePresence mode="popLayout">
              {filteredSessions.length > 0 ? (
                filteredSessions.map((session, index) => {
                  const isSoldOut = session.availableSlots === 0;
                  const ratio = session.availableSlots / session.capacity;
                  const isNearlyFull = !isSoldOut && ratio <= 0.3;
                  const badge = getCategoryTheme(session.category);

                  return (
                    <motion.div
                      key={session.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.3 }}
                      className="group p-5 lg:p-6 rounded-xl hover:bg-[#08080a]/50 border border-transparent hover:border-zinc-850/80 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
                    >
                      {/* Time segment */}
                      <div className="lg:col-span-2 flex items-center space-x-2.5">
                        <Clock className="w-4 h-4 text-zinc-500 lg:hidden" />
                        <span className="font-mono text-sm font-bold text-white tracking-tight">
                          {session.timeStart} – {session.timeEnd}
                        </span>
                      </div>

                      {/* Class name & genre flag */}
                      <div className="lg:col-span-4 space-y-1.5 text-left">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-display font-black text-base uppercase text-emerald-150 group-hover:text-brand-lime transition-colors">
                            {session.className}
                          </h4>
                          <span className={`inline-flex items-center space-x-1.5 px-2 py-0.5 rounded border text-[9px] font-mono font-bold uppercase ${badge.bg}`}>
                            <span className={`w-1 h-1 rounded-full ${badge.dot}`}></span>
                            <span>{session.category}</span>
                          </span>
                        </div>
                        <div className="flex items-center space-x-1.5 text-xs text-zinc-400">
                          <MapPin className="w-3.5 h-3.5 text-zinc-650" />
                          <span>{session.room}</span>
                        </div>
                      </div>

                      {/* Coach name */}
                      <div className="lg:col-span-2 flex items-center space-x-2">
                        <User className="w-4 h-4 text-zinc-500 lg:hidden" />
                        <span className="font-display text-xs text-zinc-300 font-semibold">{session.trainerName}</span>
                      </div>

                      {/* Extra info - mobile only visual label */}
                      <div className="lg:col-span-2 block lg:hidden border-t border-zinc-900 pt-3 mt-1">
                        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block mb-1">
                          Room Address:
                        </span>
                        <span className="text-xs text-zinc-400">{session.room}</span>
                      </div>

                      {/* Spacer for column alignment */}
                      <div className="lg:col-span-2 hidden lg:block">
                        <span className="text-zinc-450 font-display text-xs">{session.room}</span>
                      </div>

                      {/* Capacity metrics & claim CTA */}
                      <div className="lg:col-span-2 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-between lg:justify-center gap-3 border-t border-zinc-901 lg:border-t-0 pt-4 lg:pt-0">
                        <div className="text-left lg:text-right">
                          {isSoldOut ? (
                            <span className="inline-flex items-center space-x-1 font-mono text-[9px] text-red-400 font-bold bg-red-400/5 px-2 py-0.5 rounded border border-red-400/20">
                              <AlertCircle className="w-3 h-3" />
                              <span>CLASS FULL</span>
                            </span>
                          ) : isNearlyFull ? (
                            <span className="inline-flex items-center space-x-1 font-mono text-[9px] text-orange-450 font-bold bg-orange-450/5 px-2 py-0.5 rounded border border-orange-450/20 animate-pulse">
                              <AlertCircle className="w-3 h-3" />
                              <span>{session.availableSlots} SLOTS LEFT</span>
                            </span>
                          ) : (
                            <span className="font-mono text-[10px] text-zinc-450 uppercase block">
                              {session.availableSlots} / {session.capacity} slots left
                            </span>
                          )}
                        </div>

                        <button
                          disabled={isSoldOut}
                          onClick={() => onBookSlot(session.className, session.trainerName, session.timeStart)}
                          className={`px-4 py-2 rounded-lg font-display font-extrabold text-[10px] tracking-wider uppercase border transition-all duration-350 cursor-pointer ${
                            isSoldOut
                              ? "bg-transparent border-zinc-900 text-zinc-650 cursor-not-allowed"
                              : "bg-transparent border-zinc-800 text-white hover:bg-brand-lime hover:text-black hover:border-brand-lime group-hover:scale-[1.02]"
                          }`}
                        >
                          {isSoldOut ? "LOCKED OUT" : "SECURE SLOT"}
                        </button>
                      </div>

                    </motion.div>
                  );
                })
              ) : (
                <div className="py-20 text-center flex flex-col items-center justify-center space-y-3">
                  <span className="p-3 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-550">
                    <AlertCircle className="w-6 h-6" />
                  </span>
                  <div>
                    <h5 className="font-display font-bold text-white text-base">No Matching Gladiators Found</h5>
                    <p className="text-xs text-zinc-500 max-w-xs mt-1 leading-normal">
                      Try altering your genre filters or review scheduling logs for alternative workout cycles.
                    </p>
                  </div>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
