import React, { useState, useEffect } from "react";
import { Dumbbell, Menu, X, Zap, UserCheck, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../context/AuthContext";

interface HeaderProps {
  onJoinClick: () => void;
}

export default function Header({ onJoinClick }: HeaderProps) {
  const { user, userProfile, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Programs", href: "#programs" },
    { name: "Schedule", href: "#schedule" },
    { name: "Trainers", href: "#trainers" },
    { name: "Axiom Calculator", href: "#calculator" },
    { name: "Memberships", href: "#pricing" },
    { name: "Transformations", href: "#transformations" },
  ];

  return (
    <>
      <header
        id="app_header"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-brand-black/85 backdrop-blur-md border-b border-zinc-850/80 py-4 shadow-lg shadow-black/10"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2 group">
            <div className="bg-brand-lime text-black p-1.5 rounded-lg group-hover:rotate-12 transition-transform duration-300">
              <Dumbbell className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-xl tracking-wider text-white flex items-center gap-1">
                GYM<span className="text-brand-lime">DONS</span>
              </span>
              <span className="font-mono text-[9px] tracking-widest text-zinc-500 uppercase font-semibold">
                Est. MMXXVI
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-display font-medium text-sm tracking-wide text-zinc-300 hover:text-brand-lime transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Call to Action Button / Auth Badge */}
          <div className="hidden lg:flex items-center space-x-4">
            <span className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[11px] font-mono tracking-wider text-zinc-400">
              <span className="h-2 w-2 rounded-full bg-brand-lime animate-pulse"></span>
              <span>18 SLOTS LEFT THIS MONTH</span>
            </span>
            
            {user ? (
              <div className="flex items-center space-x-3 bg-zinc-900/80 border border-zinc-800/80 pl-3 pr-2 py-1.5 rounded-xl">
                <div className="flex flex-col text-right">
                  <span className="text-xs font-semibold text-white max-w-[120px] truncate">
                    {userProfile?.fullName || user.displayName || "Dons Athlete"}
                  </span>
                  <span className="text-[9px] text-[#ccff00] font-mono tracking-widest font-bold">
                    ATHLETE LOGGED
                  </span>
                </div>
                <button
                  onClick={onJoinClick}
                  title="View your saved passes"
                  className="bg-brand-lime text-black hover:bg-brand-lime-hover p-1.5 rounded-lg transition-transform hover:scale-105 cursor-pointer"
                >
                  <UserCheck className="w-4 h-4 stroke-[2.5]" />
                </button>
                <button
                  onClick={() => logout()}
                  title="Sign out of profile"
                  className="p-1.5 text-zinc-500 hover:text-red-400 rounded-lg transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={onJoinClick}
                className="bg-brand-lime text-black hover:bg-brand-lime-hover font-display font-bold text-xs tracking-wider uppercase px-5 py-2.5 rounded-lg transition-colors duration-200 flex items-center space-x-2 group cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5 fill-black" />
                <span>DONS PASS</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center space-x-3">
            {user ? (
              <button
                onClick={onJoinClick}
                className="bg-[#ccff00]/10 border border-brand-lime text-[#ccff00] font-display font-bold text-[10px] tracking-wider uppercase px-3 py-1.5 rounded-md flex items-center space-x-1"
              >
                <span>My Passes</span>
              </button>
            ) : (
              <button
                onClick={onJoinClick}
                className="bg-brand-lime text-black font-display font-bold text-xs tracking-wider uppercase px-3 py-1.5 rounded-md flex items-center space-x-1"
              >
                <Zap className="w-3 h-3 fill-black" />
                <span>Starter Pass</span>
              </button>
            )}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-zinc-400 hover:text-brand-lime hover:bg-zinc-900 rounded-lg transition-colors"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sliding Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-[72px] z-40 bg-zinc-950/98 border-t border-zinc-900 block lg:hidden"
          >
            <div className="px-6 py-10 space-y-8 flex flex-col justify-between h-[calc(100vh-72px)] overflow-y-auto">
              <div className="space-y-4 flex flex-col">
                <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase font-bold mb-2 block">
                  EXPLORE THE DONS CLAN
                </span>
                {navLinks.map((link, idx) => (
                  <motion.a
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-display font-bold text-2xl text-white hover:text-brand-lime transition-all duration-200 border-l-2 border-transparent hover:border-brand-lime pl-3"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>

              <div className="space-y-6">
                <div className="bg-zinc-900/60 p-4 rounded-xl border border-zinc-800">
                  <div className="flex items-center space-x-2 text-brand-lime font-display font-medium text-sm mb-1.5">
                    <Zap className="w-4 h-4 fill-brand-lime" />
                    <span>Exclusive Invitation Offer</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Join for the 12-week Iron Discipline trial today. No contracts, zero cancellation fees. Lock in elite member rates.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onJoinClick();
                  }}
                  className="w-full bg-brand-lime text-black hover:bg-brand-lime-hover font-display font-extrabold text-sm tracking-wider uppercase py-4 rounded-xl transition-all duration-300 text-center flex items-center justify-center space-x-2"
                >
                  <Dumbbell className="w-5 h-5 stroke-[2.5]" />
                  <span>CLAIM INTRODUCTORY SLOTS</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
