import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Activity, Calculator, Check, Dumbbell, Sparkles, Scale, Info, ArrowUpRight } from "lucide-react";

export default function GymdonsCalculator() {
  const [unitSystem, setUnitSystem] = useState<"metric" | "imperial">("metric");
  
  // States
  const [weight, setWeight] = useState<number>(75); // kg or lbs
  const [height, setHeight] = useState<number>(178); // cm or inches
  const [age, setAge] = useState<number>(28);
  const [gender, setGender] = useState<"male" | "female">("male");
  const [activityFactor, setActivityFactor] = useState<number>(1.55); // 1.2, 1.375, 1.55, 1.725, 1.9

  // Calculated Results
  const [bmi, setBmi] = useState<number>(0);
  const [bmiStatus, setBmiStatus] = useState<string>("");
  const [bmr, setBmr] = useState<number>(0);
  const [tdee, setTdee] = useState<number>(0);
  const [recommendedPlan, setRecommendedPlan] = useState<{ title: string; desc: string }>({ title: "", desc: "" });

  // Update default states when unit system changes
  useEffect(() => {
    if (unitSystem === "metric") {
      setWeight(75);
      setHeight(178);
    } else {
      setWeight(165); // lbs
      setHeight(70); // inches
    }
  }, [unitSystem]);

  // Handle calculation rules
  useEffect(() => {
    let weightKg = weight;
    let heightCm = height;

    if (unitSystem === "imperial") {
      weightKg = weight * 0.45359237;
      heightCm = height * 2.54;
    }

    // BMI calculation
    const heightM = heightCm / 100;
    const computedBmi = weightKg / (heightM * heightM);
    setBmi(computedBmi);

    // BMI Status
    if (computedBmi < 18.5) {
      setBmiStatus("Underweight");
    } else if (computedBmi >= 18.5 && computedBmi < 25) {
      setBmiStatus("Healthy Range");
    } else if (computedBmi >= 25 && computedBmi < 30) {
      setBmiStatus("Overweight");
    } else {
      setBmiStatus("Obese (Pre-Athletic)");
    }

    // BMR (Mifflin-St Jeor Equation)
    let computedBmr = 0;
    if (gender === "male") {
      computedBmr = 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
    } else {
      computedBmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
    }
    setBmr(computedBmr);

    // TDEE
    const computedTdee = computedBmr * activityFactor;
    setTdee(computedTdee);

    // Program recommendations based on metrics
    if (computedBmi >= 25) {
      setRecommendedPlan({
        title: "Valkyrie HIIT Circuit",
        desc: "Designed to trigger rapid metabolic activation, maximize EPOC afterburn, and establish high cardiorespiratory capacity safely and progressively.",
      });
    } else if (computedBmi < 20) {
      setRecommendedPlan({
        title: "Iron Discipline Strength Edition",
        desc: "Optimal for high-velocity hypertrophy and bone density development. Centered on precise progressive lifting and targeted power cycles.",
      });
    } else {
      setRecommendedPlan({
        title: "Dons Mixed Strike Force",
        desc: "Excellent balanced athletic regimen. Combines Muay Thai striking biomechanics, plyometrics, high-capacity cardio, and joint recovery flow.",
      });
    }

  }, [weight, height, age, gender, activityFactor, unitSystem]);

  const activityLevels = [
    { name: "Sedentary Desk", factor: 1.2, desc: "Little to no workout sessions" },
    { name: "Light Combat", factor: 1.375, desc: "1-3 light workout sessions/week" },
    { name: "Moderate Intensity", factor: 1.55, desc: "3-5 intense metabolic classes/week" },
    { name: "High-Performance Athlete", factor: 1.725, desc: "6-7 extreme athletic drills/week" },
    { name: "Gladiator Protocol", factor: 1.9, desc: "Full double-split lifting routines" },
  ];

  return (
    <section id="calculator" className="py-24 bg-brand-black relative">
      <div className="absolute top-[30%] right-[-10%] w-[350px] h-[350px] bg-brand-lime/5 rounded-full blur-[110px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center space-x-2 text-brand-lime font-mono text-xs uppercase tracking-widest font-semibold">
              <Calculator className="w-4 h-4" />
              <span>THE REVOLUTIONARY TELEMETRY PROTOCOL</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight uppercase">
              AXIOM BIOMETRIC <br />
              <span className="text-zinc-500">CALCULATOR</span>
            </h2>
          </div>
          <p className="text-zinc-400 font-normal leading-relaxed max-w-sm text-sm">
            Configure your metrics below. Our engine instantly analyzes your metabolic limits to recommend nutritional intakes and pinpoint your ideal training squads.
          </p>
        </div>

        {/* Calculator Cockpit Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Controls - Left */}
          <div className="lg:col-span-7 bg-brand-zinc rounded-2xl border border-zinc-901 p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-2xl">
            {/* System Switcher */}
            <div className="flex items-center justify-between border-b border-zinc-900 pb-5">
              <span className="font-display font-bold text-sm text-white uppercase tracking-wider flex items-center space-x-2">
                <Scale className="w-4 h-4 text-brand-lime" />
                <span>Adjust Biometrics</span>
              </span>
              <div className="bg-black/40 p-1.5 rounded-lg border border-zinc-850 flex space-x-1">
                <button
                  onClick={() => setUnitSystem("metric")}
                  className={`px-3 py-1.5 rounded-md text-[10px] font-mono tracking-wider uppercase font-bold transition-colors cursor-pointer ${
                    unitSystem === "metric" ? "bg-brand-lime text-black" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  Metric (KG/CM)
                </button>
                <button
                  onClick={() => setUnitSystem("imperial")}
                  className={`px-3 py-1.5 rounded-md text-[10px] font-mono tracking-wider uppercase font-bold transition-colors cursor-pointer ${
                    unitSystem === "imperial" ? "bg-brand-lime text-black" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  Imperial (LBS/IN)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Gender selector */}
              <div>
                <label className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase font-black block mb-2">
                  Gender Assignment
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setGender("male")}
                    className={`py-3 rounded-xl border text-xs font-display font-bold uppercase transition-all cursor-pointer ${
                      gender === "male"
                        ? "bg-brand-zinc border-brand-lime text-brand-lime"
                        : "bg-black/30 border-zinc-900 text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    Male Gladiator
                  </button>
                  <button
                    onClick={() => setGender("female")}
                    className={`py-3 rounded-xl border text-xs font-display font-bold uppercase transition-all cursor-pointer ${
                      gender === "female"
                        ? "bg-brand-zinc border-brand-lime text-brand-lime"
                        : "bg-black/30 border-zinc-900 text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    Female Gladiator
                  </button>
                </div>
              </div>

              {/* Age input */}
              <div>
                <label className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase font-black block mb-2">
                  Age Threshold ({age} yrs)
                </label>
                <input
                  type="range"
                  min="14"
                  max="80"
                  value={age}
                  onChange={(e) => setAge(parseInt(e.target.value))}
                  className="w-full accent-brand-lime bg-zinc-900 h-1.5 rounded-lg appearance-none cursor-ew-resize"
                />
                <div className="flex justify-between font-mono text-[9px] text-zinc-505 mt-1.5">
                  <span>14 Yrs</span>
                  <span>80 Yrs</span>
                </div>
              </div>
            </div>

            {/* Height input slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase font-black">
                  Height Metric
                </label>
                <span className="font-mono text-sm font-bold text-white">
                  {height} {unitSystem === "metric" ? "cm" : "inches"}
                </span>
              </div>
              <input
                type="range"
                min={unitSystem === "metric" ? "120" : "48"}
                max={unitSystem === "metric" ? "220" : "86"}
                value={height}
                onChange={(e) => setHeight(parseInt(e.target.value))}
                className="w-full accent-brand-lime bg-zinc-900 h-1.5 rounded-lg appearance-none cursor-ew-resize"
              />
              <div className="flex justify-between font-mono text-[9px] text-zinc-505 mt-1.5">
                <span>{unitSystem === "metric" ? "120 cm" : "48 inches"}</span>
                <span>{unitSystem === "metric" ? "220 cm" : "86 inches"}</span>
              </div>
            </div>

            {/* Weight input slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase font-black">
                  Mass Weight
                </label>
                <span className="font-mono text-sm font-bold text-white">
                  {weight} {unitSystem === "metric" ? "kg" : "lbs"}
                </span>
              </div>
              <input
                type="range"
                min={unitSystem === "metric" ? "40" : "90"}
                max={unitSystem === "metric" ? "160" : "350"}
                value={weight}
                onChange={(e) => setWeight(parseInt(e.target.value))}
                className="w-full accent-brand-lime bg-zinc-900 h-1.5 rounded-lg appearance-none cursor-ew-resize"
              />
              <div className="flex justify-between font-mono text-[9px] text-zinc-550 mt-1.5">
                <span>{unitSystem === "metric" ? "40 kg" : "90 lbs"}</span>
                <span>{unitSystem === "metric" ? "160 kg" : "350 lbs"}</span>
              </div>
            </div>

            {/* Activity factor switcher list */}
            <div>
              <label className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase font-black block mb-3">
                Weekly Physical Activity Tier
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                {activityLevels.map((lvl) => {
                  const isSelected = lvl.factor === activityFactor;
                  return (
                    <button
                      key={lvl.factor}
                      onClick={() => setActivityFactor(lvl.factor)}
                      className={`p-3 rounded-xl border text-center relative transition-all cursor-pointer ${
                        isSelected
                          ? "bg-brand-lime text-black border-brand-lime shadow-md shadow-brand-lime/10"
                          : "bg-black/30 border-zinc-900 text-zinc-400 hover:text-white hover:border-zinc-800"
                      }`}
                    >
                      <span className="font-display font-extrabold text-[10px] uppercase block tracking-wider leading-tight">
                        {lvl.name.split(" ")[0]}
                      </span>
                      <span className={`font-mono text-[8.5px] mt-0.5 block ${isSelected ? "text-semibold text-black/80" : "text-zinc-500"}`}>
                        x{lvl.factor}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Results Telemetry Screen - Right */}
          <div className="lg:col-span-5 bg-[#0e0f12] rounded-2xl border border-zinc-901 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl">
            
            {/* Design accents representing cockpit grids */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-lime/5 rounded-full blur-xl pointer-events-none"></div>

            <div className="space-y-6">
              <span className="text-[10px] font-mono tracking-widest text-brand-lime uppercase font-black flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-lime animate-pulse"></span>
                <span>LIVE TELEMETRY ENGINE</span>
              </span>

              {/* BMI Output */}
              <div className="bg-brand-zinc/60 rounded-xl p-5 border border-zinc-900">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-zinc-500 uppercase">Body Mass Index (BMI)</span>
                  <span className="px-2.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-brand-lime text-[11px] font-mono font-bold uppercase">
                    {bmiStatus}
                  </span>
                </div>
                <div className="flex items-baseline space-x-2">
                  <span className="font-display font-black text-4xl text-white">{bmi.toFixed(1)}</span>
                  <span className="text-xs text-zinc-500 font-mono">kg / m²</span>
                </div>

                {/* Progress Visualizer for BMI scale */}
                <div className="relative h-2 bg-zinc-900 rounded-full mt-4 overflow-hidden border border-zinc-850">
                  <div
                    className="absolute h-full bg-gradient-to-r from-cyan-400 via-brand-lime to-orange-500 transition-all duration-300"
                    style={{ width: `${Math.min(100, Math.max(10, ((bmi - 12) / 28) * 100))}%` }}
                  ></div>
                </div>
                <div className="flex justify-between font-mono text-[8px] text-zinc-600 mt-1">
                  <span>15 (Lean)</span>
                  <span>22 (Healthy)</span>
                  <span>30 (Robust)</span>
                </div>
              </div>

              {/* BMR and TDEE calorie report */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-brand-zinc/60 rounded-xl p-4 border border-zinc-900">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase block mb-1">Baseline BMR</span>
                  <div className="flex items-baseline space-x-1">
                    <span className="font-display font-bold text-xl text-white">{bmr.toFixed(0)}</span>
                    <span className="text-[10px] font-mono text-zinc-500 font-semibold">kcal/day</span>
                  </div>
                  <p className="text-[9px] text-zinc-500 leading-tight mt-1">
                    Basal metabolic survival intake.
                  </p>
                </div>
                
                <div className="bg-brand-zinc/60 rounded-xl p-4 border border-zinc-900">
                  <span className="text-[10px] font-mono text-brand-lime uppercase block mb-1">Active TDEE</span>
                  <div className="flex items-baseline space-x-1">
                    <span className="font-display font-black text-xl text-brand-lime">{tdee.toFixed(0)}</span>
                    <span className="text-[10px] font-mono text-brand-lime/80 font-bold">kcal/day</span>
                  </div>
                  <p className="text-[9px] text-zinc-500 leading-tight mt-1">
                    Maintenance expenditure threshold.
                  </p>
                </div>
              </div>

              {/* Caloric Guidelines */}
              <div className="bg-zinc-900/40 rounded-xl p-4 border border-zinc-901 space-y-2">
                <span className="text-[9px] font-mono text-zinc-505 uppercase tracking-wider block">DAILY GLADIATOR MACRO targets</span>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-black/20 p-2 rounded">
                    <span className="text-[9px] font-mono text-zinc-400 block uppercase">Weight Loss</span>
                    <span className="font-display font-bold text-xs text-white">{(tdee - 500).toFixed(0)} kcal</span>
                  </div>
                  <div className="bg-black/20 p-2 rounded border border-brand-lime/10">
                    <span className="text-[9px] font-mono text-brand-lime block uppercase">Refining</span>
                    <span className="font-display font-bold text-xs text-brand-lime">{tdee.toFixed(0)} kcal</span>
                  </div>
                  <div className="bg-black/20 p-2 rounded">
                    <span className="text-[9px] font-mono text-zinc-400 block uppercase">Lean Mass</span>
                    <span className="font-display font-bold text-xs text-white">{(tdee + 350).toFixed(0)} kcal</span>
                  </div>
                </div>
              </div>

              {/* Recommended Fitness path from metrics */}
              <div className="bg-brand-zinc/80 rounded-xl p-5 border border-brand-lime/20 relative">
                <div className="flex items-center space-x-2 text-brand-lime font-display font-bold text-xs mb-1.5 uppercase">
                  <Dumbbell className="w-4 h-4" />
                  <span>TARGETED TRAINING PATHWAY</span>
                </div>
                <h4 className="font-display font-black text-base uppercase text-white mb-1">
                  {recommendedPlan.title}
                </h4>
                <p className="text-xs text-zinc-400 leading-relaxed font-normal">
                  {recommendedPlan.desc}
                </p>
              </div>

            </div>

            <div className="mt-6 pt-5 border-t border-zinc-900 text-left">
              <a
                href="#programs"
                className="w-full py-3 bg-brand-lime hover:bg-brand-lime-hover text-black font-display font-black text-xs tracking-wider uppercase rounded-xl transition-all duration-300 text-center flex items-center justify-center space-x-2"
              >
                <span>DEPLOY ASSIGNED TRAINING SQUAD</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
