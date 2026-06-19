import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Flame, Trophy, ChevronLeft, ChevronRight, Sparkles, MessageSquare } from "lucide-react";
import { testimonials } from "../data";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50); // 0 to 100 percentage
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const activeTestimonial = testimonials[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
    setSliderPosition(50);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setSliderPosition(50);
  };

  // Drag handlers for the split comparison slider
  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const positionPercentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(positionPercentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging.current) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => {
      isDragging.current = false;
    };
    window.addEventListener("mouseup", handleGlobalMouseUp);
    window.addEventListener("touchend", handleGlobalMouseUp);
    return () => {
      window.removeEventListener("mouseup", handleGlobalMouseUp);
      window.removeEventListener("touchend", handleGlobalMouseUp);
    };
  }, []);

  return (
    <section id="transformations" className="py-24 bg-brand-black relative">
      <div className="absolute top-[20%] right-[-15%] w-[400px] h-[400px] bg-brand-lime/5 rounded-full blur-[130px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded bg-zinc-900 border border-zinc-801 text-[11px] font-mono tracking-widest text-[#ccff00] uppercase font-semibold">
            <Trophy className="w-3.5 h-3.5" />
            <span>AUTHENTIC PHYSICAL INTUITION LOGS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight uppercase text-white">
            TRANSFORMATION FILES
          </h2>
          <p className="text-zinc-450 text-sm sm:text-base leading-relaxed">
            Drag the visual slider handles in real-time to review absolute proof. Deep physical improvements achieved through pure, uncompromised commitment.
          </p>
        </div>

        {/* Outer Frame Carousel */}
        <div className="relative bg-brand-zinc rounded-2xl border border-zinc-900 overflow-hidden shadow-2xl p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Split Comparison Image Slider - Left Column */}
            <div className="lg:col-span-6 space-y-4">
              <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase font-bold block mb-2 text-left px-1">
                DRAG HANDLE LEFT & RIGHT TO COMPARE
              </span>
              <div
                ref={containerRef}
                onMouseDown={(e) => {
                  isDragging.current = true;
                  handleMove(e.clientX);
                }}
                onTouchStart={(e) => {
                  isDragging.current = true;
                  handleMove(e.touches[0].clientX);
                }}
                onMouseMove={(e) => {
                  if (isDragging.current) handleMove(e.clientX);
                }}
                onTouchMove={(e) => {
                  if (isDragging.current) handleMove(e.touches[0].clientX);
                }}
                className="relative aspect-square w-full rounded-xl overflow-hidden border border-zinc-850 select-none cursor-ew-resize bg-zinc-950"
              >
                {/* After Image (Full width background) */}
                <img
                  src={activeTestimonial.afterImage}
                  alt={`${activeTestimonial.name} After Transformation`}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none filter grayscale transition-all duration-300 contrast-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* After Text Badge Label */}
                <div className="absolute bottom-4 right-4 bg-brand-lime text-black font-display font-extrabold text-[10px] tracking-wider uppercase px-2.5 py-1 rounded shadow-lg z-20">
                  {activeTestimonial.weeks} WEEKS AFTER
                </div>

                {/* Before Image (Left element clipped dynamically by width percentage) */}
                <div
                  className="absolute inset-0 overflow-hidden z-10 pointer-events-none"
                  style={{ width: `${sliderPosition}%` }}
                >
                  <img
                    src={activeTestimonial.beforeImage}
                    alt={`${activeTestimonial.name} Before Transformation`}
                    className="absolute inset-0 w-full h-full object-cover max-w-none pointer-events-none filter grayscale blur-[1px] brightness-[0.7]"
                    style={{ width: containerRef.current?.getBoundingClientRect().width }}
                    referrerPolicy="no-referrer"
                  />
                  {/* Before Text Badge Label */}
                  <div className="absolute bottom-4 left-4 bg-zinc-900 border border-zinc-800 text-zinc-400 font-display font-bold text-[10px] tracking-wider uppercase px-2.5 py-1 rounded shadow-lg">
                    BEFORE TRIAL
                  </div>
                </div>

                {/* Center comparison sliding handle bars */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-brand-lime z-25 pointer-events-none"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black border-2 border-brand-lime text-brand-lime flex items-center justify-center shadow-2xl">
                    <span className="text-[10px] tracking-tighter uppercase font-black">↔</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Testimonial Quote & Info - Right Column */}
            <div className="lg:col-span-6 space-y-6 text-left flex flex-col justify-between h-full">
              
              {/* Rating stars & taglines */}
              <div className="space-y-4">
                <div className="flex items-center space-x-1.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-brand-lime fill-brand-lime" />
                  ))}
                  <span className="font-mono text-[9px] text-[#ccff00] font-black bg-brand-lime/10 px-2 py-0.5 rounded border border-brand-lime/20 lowercase tracking-widest uppercase ml-2.5">
                    100% VERIFIED TRANSFORMATION
                  </span>
                </div>

                {/* Achievement Headline */}
                <h3 className="text-2xl sm:text-3xl font-display font-black leading-tight uppercase text-white">
                  {activeTestimonial.achievement}
                </h3>

                {/* Quote block */}
                <div className="relative">
                  <MessageSquare className="absolute -top-3.5 -left-3.5 w-8 h-8 text-zinc-900 z-0 opacity-40" />
                  <p className="text-zinc-350 text-sm sm:text-base leading-relaxed italic relative z-10 pl-2">
                    "{activeTestimonial.quote}"
                  </p>
                </div>
              </div>

              {/* Bio details & program specs */}
              <div className="pt-6 border-t border-zinc-901 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-display font-bold text-lg text-white">{activeTestimonial.name}</h4>
                    <span className="text-xs text-zinc-500 font-mono">Age: {activeTestimonial.age} • Athlete Status</span>
                  </div>
                  
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">assigned path</span>
                    <span className="text-xs text-brand-lime font-display font-semibold uppercase">{activeTestimonial.programUsed}</span>
                  </div>
                </div>

                {/* Slider pagination arrows */}
                <div className="flex items-center justify-between pt-4">
                  <div className="flex items-center space-x-1 font-mono text-[10px] text-zinc-500 uppercase">
                    <span>File {activeIndex + 1} of {testimonials.length}</span>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={handlePrev}
                      className="p-3 bg-zinc-900 hover:bg-brand-lime hover:text-black text-zinc-400 hover:border-brand-lime border border-zinc-801 rounded-lg transition-all duration-200 cursor-pointer"
                      aria-label="Previous transformation file"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleNext}
                      className="p-3 bg-zinc-900 hover:bg-brand-lime hover:text-black text-zinc-400 hover:border-brand-lime border border-zinc-815 rounded-lg transition-all duration-200 cursor-pointer"
                      aria-label="Next transformation file"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
