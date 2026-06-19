import React, { useState } from "react";
import { Compass, Dumbbell, Mail, Phone, MapPin, Send, CheckCircle, Clock } from "lucide-react";

export default function Footer() {
  const [subbedEmail, setSubbedEmail] = useState("");
  const [isSubbed, setIsSubbed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (subbedEmail.trim() && subbedEmail.includes("@")) {
      // Save subscription locally
      const subscribers = JSON.parse(localStorage.getItem("gymdons_subscribes") || "[]");
      subscribers.push({ email: subbedEmail, date: new Date().toISOString() });
      localStorage.setItem("gymdons_subscribes", JSON.stringify(subscribers));
      setIsSubbed(true);
      setSubbedEmail("");
    }
  };

  const navLinks = [
    { name: "Curriculum Pathways", href: "#programs" },
    { name: "Live Fight Card", href: "#schedule" },
    { name: "Gladiator Team", href: "#trainers" },
    { name: "Biometric Telemetry", href: "#calculator" },
    { name: "Investment Pricing", href: "#pricing" },
    { name: "Client Stories", href: "#transformations" },
  ];

  return (
    <footer id="app_footer" className="bg-[#040405] text-zinc-400 pt-20 border-t border-zinc-950 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-zinc-915">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <a href="#" className="flex items-center space-x-2">
              <div className="bg-brand-lime text-black p-1.5 rounded-lg">
                <Dumbbell className="w-6 h-6 stroke-[2.5]" />
              </div>
              <span className="font-display font-extrabold text-2xl tracking-wider text-white uppercase">
                GYM<span className="text-brand-lime">DONS</span>
              </span>
            </a>
            
            <p className="text-zinc-450 text-sm leading-relaxed max-w-sm">
              We design state-of-the-art weights coloseums and high-capacity metabolic training grids for elite athletes. We don't preach lifestyle; we build unyielding muscle.
            </p>

            <div className="space-y-3 font-mono text-xs text-zinc-350">
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-brand-lime shrink-0" />
                <span>Grid Zone Alpha, Colosseum Boulevard, Chicago, IL 60611</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-brand-lime shrink-0" />
                <span>(555) 794-DONS</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-brand-lime shrink-0" />
                <span>gladiators@gymdons.com</span>
              </div>
            </div>
          </div>

          {/* Quick Navigation links */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <h4 className="font-mono text-[10px] tracking-widest text-zinc-550 uppercase font-black">
              ARENA PATHWAYS
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-xs text-zinc-400 hover:text-brand-lime tracking-wide transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Operational Hours */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h4 className="font-mono text-[10px] tracking-widest text-zinc-550 uppercase font-black flex items-center space-x-1.5">
              <Clock className="w-3.5 h-3.5 text-brand-lime" />
              <span>LOCKOUT HOURS LOG</span>
            </h4>
            <div className="space-y-3 font-mono text-xs">
              <div className="border-b border-zinc-915/65 pb-2">
                <span className="text-zinc-500 block uppercase font-bold mb-0.5">Monday – Friday</span>
                <span className="text-white">05:00 AM – 11:00 PM CST</span>
              </div>
              <div className="border-b border-zinc-915/65 pb-2">
                <span className="text-zinc-500 block uppercase font-bold mb-0.5">Saturday – Sunday</span>
                <span className="text-white">07:00 AM – 06:00 PM CST</span>
              </div>
              <div className="text-[10px] text-brand-lime tracking-wide">
                *Zone Alpha opens 4:30 AM for Elite card holders.
              </div>
            </div>
          </div>

          {/* Interactive Digital Map & Newsletter Column */}
          <div className="lg:col-span-3 space-y-6 text-left">
            <div className="space-y-3 mb-2">
              <h4 className="font-mono text-[10px] tracking-widest text-zinc-550 uppercase font-black">
                GLADIATOR NEWSLETTER
              </h4>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Receive weekly elite biomechanical reports, workout programming tips, and locker lockout priority bulletins.
              </p>
              
              {isSubbed ? (
                <div className="flex items-center space-x-2 text-brand-lime font-display font-bold text-xs p-3 rounded-lg bg-brand-lime/10 border border-brand-lime/20">
                  <CheckCircle className="w-4 h-4 shrink-0 fill-brand-lime/10" />
                  <span>TRANSMISSION SECURED TO RECIP</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-center bg-brand-zinc/80 border border-zinc-901 rounded-xl p-1">
                  <input
                    type="email"
                    required
                    placeholder="gladiator@gmail.com"
                    value={subbedEmail}
                    onChange={(e) => setSubbedEmail(e.target.value)}
                    className="bg-transparent border-0 text-white placeholder-zinc-650 text-xs py-2 px-3 focus:outline-none focus:ring-0 flex-1 min-w-0"
                  />
                  <button
                    type="submit"
                    className="p-2.5 bg-brand-lime hover:bg-brand-lime-hover text-black rounded-lg transition-colors cursor-pointer"
                    aria-label="Subscribe to newsletter"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>

            {/* Interactive Blueprint Location Map Map */}
            <div className="space-y-2">
              <span className="text-[9px] font-mono tracking-widest text-zinc-600 uppercase font-black block">
                ARENA Blueprints MAP LOG
              </span>
              <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-zinc-901 bg-[#090a0d] flex items-center justify-center p-2.5 group">
                {/* Simulated map background grid overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(35,35,45,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(35,35,45,0.08)_1px,transparent_1px)] bg-[size:16px_16px]"></div>
                
                {/* Core Arena building layout representation using high-fidelity styling lineart */}
                <div className="relative text-center z-10 space-y-1.5 flex flex-col items-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-brand-lime animate-ping absolute -top-1"></div>
                  <Compass className="w-6 h-6 text-brand-lime animate-pulse-slow" />
                  <div className="text-[10px] font-mono text-zinc-400 font-bold tracking-tight uppercase">
                    GYMDONS ARENA ALPHA
                  </div>
                  <span className="text-[8.5px] font-mono text-zinc-600 block uppercase">
                    Lat: 41.8781° N | Lng: 87.6298° W
                  </span>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none"></div>
                <div className="absolute bottom-2 left-3 text-[9px] text-zinc-555 font-mono">
                  SCALE: 1:250 • ZONE MAP SECURED
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Copywrite lines */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-555 font-mono gap-4">
          <div className="flex items-center space-x-1.5">
            <span>© {new Date().getFullYear()} Gymdons Sports and Strength Arena LLC.</span>
            <span>•</span>
            <span>All rights reserved.</span>
          </div>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-zinc-400 transition-colors">POLICIES SHEET</a>
            <span>•</span>
            <a href="#" className="hover:text-zinc-400 transition-colors">GLADIATOR CODE</a>
            <span>•</span>
            <a href="#" className="hover:text-zinc-400 transition-colors">SECURITY ENCRYPT</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
