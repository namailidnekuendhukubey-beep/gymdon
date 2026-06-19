import React, { useState } from "react";
import { motion } from "motion/react";
import { Check, Info, ShieldCheck, Sparkles, Zap, Award } from "lucide-react";
import { membershipPlans } from "../data";
import { MembershipPlan } from "../types";

interface PricingProps {
  onSelectPlan: (planName: string, price: number) => void;
}

export default function Pricing({ onSelectPlan }: PricingProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annually">("annually");
  
  // High-value Interactive Plan Recommender state based on goals
  const [preferredGoal, setPreferredGoal] = useState<"self" | "classes" | "vip">("classes");

  const goalOptions = [
    { id: "self", name: "Solo Training", desc: "Heavy barbell work & self motivation" },
    { id: "classes", name: "Guided Groups", desc: "Muay Thai & Valkyrie HIIT classes" },
    { id: "vip", name: "Executive Suite", desc: "Private coaching, custom diet, catering" },
  ];

  // Helper to check if a plan matches the user's selected interest
  const isRecommendedPlan = (planId: string) => {
    if (preferredGoal === "self" && planId === "m1") return true;
    if (preferredGoal === "classes" && planId === "m2") return true;
    if (preferredGoal === "vip" && planId === "m3") return true;
    return false;
  };

  return (
    <section id="pricing" className="py-24 bg-brand-zinc/30 border-y border-zinc-900/40 relative">
      <div className="absolute top-[10%] left-[5%] w-[350px] h-[350px] bg-brand-lime/5 rounded-full blur-[110px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded bg-zinc-900 border border-zinc-800 text-[11px] font-mono tracking-widest text-[#ccff00] uppercase font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>membership access configurations</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight uppercase text-white">
            COMMITTED INVESTMENTS
          </h2>
          <p className="text-zinc-450 text-sm sm:text-base leading-relaxed">
            Zero initial commitment. All tiers include full access to locker setups, high-capacity training floors, and clean recovery spaces.
          </p>
        </div>

        {/* Dynamic Billing Cycle Switcher */}
        <div className="flex flex-col items-center justify-center space-y-6 mb-16">
          <div className="flex items-center space-x-4 bg-brand-zinc p-1.5 rounded-xl border border-zinc-900 shadow-md">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-4 py-2 rounded-lg text-xs font-display font-bold uppercase transition-all cursor-pointer ${
                billingCycle === "monthly" ? "bg-zinc-850 text-white" : "text-zinc-505 hover:text-zinc-300"
              }`}
            >
              MONTH-TO-MONTH
            </button>
            <button
              onClick={() => setBillingCycle("annually")}
              className={`px-4 py-2 rounded-lg text-xs font-display font-bold uppercase transition-all flex items-center space-x-1.5 cursor-pointer ${
                billingCycle === "annually" ? "bg-brand-lime text-black" : "text-zinc-505 hover:text-zinc-300"
              }`}
            >
              <span>BILLED ANNUALLY</span>
              <span className="bg-black/10 text-[9px] font-mono font-black px-1.5 py-0.5 rounded uppercase">
                Save 25%
              </span>
            </button>
          </div>

          {/* Core Interactive Matchmaking Widget */}
          <div className="w-full max-w-3xl bg-brand-zinc/80 border border-zinc-901 p-5 sm:p-6 rounded-2xl shadow-xl space-y-4">
            <div className="flex items-center space-x-1 px-1">
              <Sparkles className="w-4 h-4 text-brand-lime animate-pulse" />
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest font-black">
                Gymdons Live Plan Matchfinder
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {goalOptions.map((opt) => {
                const isSelected = opt.id === preferredGoal;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setPreferredGoal(opt.id as any)}
                    className={`p-4 rounded-xl border text-left flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? "bg-[#0c0d10] border-brand-lime text-white shadow-md shadow-brand-lime/10"
                        : "bg-[#08080a]/40 border-zinc-905 text-zinc-450 hover:border-zinc-850 hover:bg-brand-zinc/25"
                    }`}
                  >
                    <div>
                      <span className={`font-display font-extrabold text-sm ${isSelected ? "text-brand-lime" : "text-zinc-300"}`}>
                        {opt.name}
                      </span>
                      <p className="text-[11px] text-zinc-500 leading-normal mt-1.5">{opt.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-2">
          {membershipPlans.map((plan) => {
            const isRecommended = isRecommendedPlan(plan.id);
            const planPrice = billingCycle === "monthly" ? plan.priceMonthly : plan.priceAnnually;

            return (
              <div
                key={plan.id}
                className={`rounded-2xl border p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative ${plan.colorClass} ${
                  isRecommended ? "ring-2 ring-brand-lime outline-none shadow-2xl scale-[1.02]" : "hover:border-zinc-700"
                }`}
              >
                {/* Popular / Recommended Overlaid labels */}
                {plan.popular && (
                  <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-brand-lime text-black font-display font-extrabold text-[10px] tracking-wider uppercase px-4 py-1.5 rounded-full shadow-lg flex items-center space-x-1">
                    <Award className="w-3.5 h-3.5 fill-black" />
                    <span>DONS FAVORITE</span>
                  </div>
                )}

                {isRecommended && !plan.popular && (
                  <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-zinc-900 border border-brand-lime text-brand-lime font-display font-extrabold text-[10px] tracking-wider uppercase px-4 py-1.5 rounded-full shadow-md flex items-center space-x-1">
                    <Sparkles className="w-3.5 h-3.5 fill-brand-lime/20" />
                    <span>REVENUE MATCH</span>
                  </div>
                )}

                {/* Pricing info */}
                <div className="space-y-6 text-left">
                  <div className="space-y-1.5">
                    <span className="font-mono text-zinc-500 text-xs tracking-wider block uppercase">{plan.name}</span>
                    <h3 className="font-display font-black text-2xl text-white uppercase">{plan.name} Package</h3>
                    <p className="text-zinc-400 text-xs leading-normal">{plan.tagline}</p>
                  </div>

                  {/* Price metric */}
                  <div className="py-4 border-y border-zinc-900 flex items-baseline space-x-1">
                    <span className="text-zinc-500 font-mono text-2xl font-light">$</span>
                    <span className="font-display font-black text-6xl text-white tracking-tighter">{planPrice}</span>
                    <span className="text-zinc-500 font-mono text-xs font-semibold pl-1">
                      / month {billingCycle === "annually" ? "yr-billed" : "month-billed"}
                    </span>
                  </div>

                  {/* Features Bullet details */}
                  <div className="space-y-4 pt-2">
                    <span className="text-[10px] font-mono text-zinc-500 tracking-wider uppercase font-extrabold block">
                      Tier inclusions
                    </span>
                    <ul className="space-y-3">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start space-x-3 text-left">
                          <Check className="w-4 h-4 text-brand-lime mt-1 shrink-0 bg-brand-lime/10 p-0.5 rounded-full" />
                          <span className="text-xs sm:text-sm text-zinc-300 leading-normal">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Main purchase / book button */}
                <div className="pt-8 mt-8 border-t border-zinc-900">
                  <button
                    onClick={() => onSelectPlan(plan.name, planPrice)}
                    className={`w-full py-4 rounded-xl font-display font-extrabold text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                      plan.popular || isRecommended
                        ? "bg-brand-lime hover:bg-brand-lime-hover text-black shadow-lg shadow-brand-lime/10"
                        : "bg-zinc-900 hover:bg-zinc-850 text-white border border-zinc-800"
                    }`}
                  >
                    SELECT {plan.name}
                  </button>
                  <p className="text-[10px] text-zinc-500 leading-normal text-center mt-3 flex items-center justify-center gap-1">
                    <Info className="w-3.5 h-3.5 text-zinc-600" />
                    <span>Free workout briefing included on first walk-in.</span>
                  </p>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
