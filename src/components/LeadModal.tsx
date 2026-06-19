import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  ShieldCheck,
  Mail,
  User,
  Phone,
  Zap,
  Dumbbell,
  Calendar,
  Target,
  AlertCircle,
  Lock,
  LogOut,
  KeyRound,
  Sparkles,
  ClipboardList
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { doc, setDoc } from "firebase/firestore";
import { db, handleFirestoreError, OperationType } from "../firebase";

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedClass?: string;
  preselectedTrainer?: string;
  preselectedPlan?: string;
}

export default function LeadModal({
  isOpen,
  onClose,
  preselectedClass = "",
  preselectedTrainer = "",
  preselectedPlan = "",
}: LeadModalProps) {
  const {
    user,
    userProfile,
    bookings,
    signInWithGoogle,
    signUpWithEmail,
    signInWithEmail,
    logout,
    authError,
    clearAuthError
  } = useAuth();

  // Auth/Tab States
  const [authTab, setAuthTab] = useState<"signin" | "signup">("signin");
  const [showBookingsView, setShowBookingsView] = useState(false);

  // Sign In inputs
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Sign Up inputs
  const [signUpName, setSignUpName] = useState("");
  const [signUpPhone, setSignUpPhone] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");

  // Booking Form States (autofilled once user is loaded)
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState("classes"); // strength, classes, mobility, vip
  const [terms, setTerms] = useState(false);

  // Errors / Progress States
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmittingBooking, setIsSubmittingBooking] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ticketNumber, setTicketNumber] = useState("");
  const [localAuthError, setLocalAuthError] = useState<string | null>(null);

  // Prepopulate or log when preselected options change
  useEffect(() => {
    if (isOpen) {
      setIsSubmitted(false);
      setErrors({});
      setLocalAuthError(null);
      clearAuthError();
      setShowBookingsView(false);
      // Generate gladiator ticket code
      setTicketNumber("DON-" + Math.floor(100000 + Math.random() * 900000));
    }
  }, [isOpen]);

  // Autofill booking inputs when authenticated user changes
  useEffect(() => {
    if (user) {
      setFullName(userProfile?.fullName || user.displayName || "");
      setEmail(userProfile?.email || user.email || "");
      setPhone(userProfile?.phone || "");
    } else {
      setFullName("");
      setEmail("");
      setPhone("");
    }
  }, [user, userProfile, isOpen]);

  const validateAuth = () => {
    setLocalAuthError(null);
    clearAuthError();
    if (authTab === "signin") {
      if (!loginEmail.trim() || !loginPassword.trim()) {
        setLocalAuthError("Please specify both active email and passphrase.");
        return false;
      }
    } else {
      if (!signUpName.trim()) {
        setLocalAuthError("Full athletic name is required.");
        return false;
      }
      if (!signUpEmail.trim()) {
        setLocalAuthError("Active email address is required.");
        return false;
      }
      if (signUpPassword.length < 6) {
        setLocalAuthError("Passphrase must contain at least 6 characters.");
        return false;
      }
    }
    return true;
  };

  const handleEmailAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateAuth()) return;

    try {
      if (authTab === "signin") {
        await signInWithEmail(loginEmail, loginPassword);
      } else {
        await signUpWithEmail(signUpEmail, signUpPassword, signUpName, signUpPhone);
      }
    } catch (err: any) {
      // Error is stored globally in authError
    }
  };

  const validateBookingForm = () => {
    const tempErrors: Record<string, string> = {};
    if (!fullName.trim()) tempErrors.fullName = "Please enter your full credentials name.";
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email)) {
      tempErrors.email = "Please specify a valid physical email address.";
    }

    if (!phone.trim() || phone.length < 8) {
      tempErrors.phone = "Specify a valid contact telephone/mobile number.";
    }

    if (!terms) {
      tempErrors.terms = "You must agree to challenge your limits.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    if (validateBookingForm()) {
      setIsSubmittingBooking(true);
      const bookingId = "booking_" + user.uid + "_" + Math.floor(100000 + Math.random() * 900000);
      const userBooking = {
        id: bookingId,
        userId: user.uid,
        fullName,
        email,
        phone,
        goal,
        preselectedClass,
        preselectedTrainer,
        preselectedPlan,
        ticketNumber,
        createdAt: new Date().toISOString(),
      };
      
      const path = `bookings/${bookingId}`;
      try {
        await setDoc(doc(db, "bookings", bookingId), userBooking);
        setIsSubmitted(true);
      } catch (err) {
        console.error("Booking creation failure: ", err);
        handleFirestoreError(err, OperationType.WRITE, path);
        setErrors({ submit: "Cloud synchronizer failure. Please check secure permissions." });
      } finally {
        setIsSubmittingBooking(false);
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="lead_modal_container" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Dark Glass Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
          />

          {/* Modal Sheet Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="relative w-full max-w-lg bg-zinc-950 border border-zinc-900 rounded-2xl overflow-hidden shadow-2xl z-10 p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
          >
            {/* Close trigger absolute top corner */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-zinc-500 hover:text-white hover:bg-zinc-900 rounded-lg transition-colors cursor-pointer"
              aria-label="Close modal container"
            >
              <X className="w-5 h-5" />
            </button>

            {/* If USER IS NOT AUTHENTICATED: Show Auth Flow first */}
            {!user ? (
              <div className="space-y-6 text-left">
                {/* Visual Header */}
                <div className="space-y-1.5 pr-6">
                  <span className="text-[#ccff00] font-mono text-[9px] tracking-widest uppercase font-black flex items-center gap-1.5 animate-pulse">
                    <Lock className="w-3.5 h-3.5" />
                    <span>SECURE ATHLETE PORTAL</span>
                  </span>
                  <h3 className="font-display font-black text-2xl text-white uppercase tracking-tight">
                    AUTHENTICATION ENFORCED
                  </h3>
                  <p className="text-xs text-zinc-400 leading-normal font-normal">
                    You must sign in or register your Gymdons Profile credentials before securing appointment bookings.
                  </p>
                </div>

                {/* Google Quick Sign-In */}
                <button
                  type="button"
                  onClick={signInWithGoogle}
                  className="w-full bg-zinc-900 hover:bg-zinc-800 text-white font-display font-extrabold text-xs tracking-wider uppercase py-3.5 px-4 rounded-xl border border-zinc-800 transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:border-zinc-700 cursor-pointer"
                >
                  <svg className="h-4 w-4 mr-1 text-white" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="currentColor"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  <span>CONTINUE WITH GOOGLE SECURE</span>
                </button>

                <div className="relative flex py-2 items-center">
                  <div className="flex-grow border-t border-zinc-900"></div>
                  <span className="flex-shrink mx-4 text-[9px] font-mono text-zinc-650 uppercase tracking-widest font-black">
                    OR SECURE MANUALLY
                  </span>
                  <div className="flex-grow border-t border-zinc-900"></div>
                </div>

                {/* Account Tabs */}
                <div className="flex border-b border-zinc-900 bg-zinc-950 p-1 rounded-lg">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthTab("signin");
                      setLocalAuthError(null);
                      clearAuthError();
                    }}
                    className={`flex-1 py-2 text-center text-xs font-mono font-bold tracking-wider uppercase rounded-md transition-all cursor-pointer ${
                      authTab === "signin"
                        ? "bg-zinc-900 text-brand-lime font-black"
                        : "text-zinc-500 hover:text-white"
                    }`}
                  >
                    SIGN IN PROFILE
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthTab("signup");
                      setLocalAuthError(null);
                      clearAuthError();
                    }}
                    className={`flex-1 py-2 text-center text-xs font-mono font-bold tracking-wider uppercase rounded-md transition-all cursor-pointer ${
                      authTab === "signup"
                        ? "bg-zinc-900 text-brand-lime font-black"
                        : "text-zinc-500 hover:text-white"
                    }`}
                  >
                    CREATE ATHLETE ID
                  </button>
                </div>

                {/* Form Elements */}
                <form onSubmit={handleEmailAuthSubmit} className="space-y-4">
                  {authTab === "signup" && (
                    <>
                      <div>
                        <label className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase font-black block mb-1.5">
                          Athletic Full Name
                        </label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                          <input
                            type="text"
                            placeholder="e.g. Dominic Reyes"
                            required
                            value={signUpName}
                            onChange={(e) => setSignUpName(e.target.value)}
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-lg pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-brand-lime transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase font-black block mb-1.5">
                          Contact Phone Number
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                          <input
                            type="tel"
                            placeholder="e.g. (555) 0123-456"
                            value={signUpPhone}
                            onChange={(e) => setSignUpPhone(e.target.value)}
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-lg pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-brand-lime transition-all"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  <div>
                    <label className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase font-black block mb-1.5">
                      Electronic Mail Location
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                      <input
                        type="email"
                        placeholder="dominic@gladiator.com"
                        required
                        value={authTab === "signin" ? loginEmail : signUpEmail}
                        onChange={(e) =>
                          authTab === "signin" ? setLoginEmail(e.target.value) : setSignUpEmail(e.target.value)
                        }
                        className="w-full bg-zinc-900/60 border border-zinc-850 rounded-lg pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-brand-lime transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase font-black block mb-1.5">
                      Security Passphrase
                    </label>
                    <div className="relative">
                      <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                      <input
                        type="password"
                        placeholder="••••••••"
                        required
                        value={authTab === "signin" ? loginPassword : signUpPassword}
                        onChange={(e) =>
                          authTab === "signin" ? setLoginPassword(e.target.value) : setSignUpPassword(e.target.value)
                        }
                        className="w-full bg-zinc-900/60 border border-zinc-850 rounded-lg pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-brand-lime transition-all"
                      />
                    </div>
                  </div>

                  {/* Auth Errors message display */}
                  {(localAuthError || authError) && (
                    <div className="bg-red-950/40 border border-red-900/60 rounded-lg p-3 text-red-400 text-xs flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{localAuthError || authError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-brand-lime hover:bg-brand-lime-hover text-black font-display font-extrabold text-xs tracking-wider uppercase py-3.5 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-brand-lime/10 cursor-pointer"
                  >
                    <Zap className="w-4 h-4 fill-black" />
                    <span>{authTab === "signin" ? "AUTHENTICATE ATHLETE PROFILE" : "CREATE DISCIPLINE PROFILE"}</span>
                  </button>
                </form>

                <p className="text-[9.5px] text-zinc-500 text-center leading-normal">
                  Note: Email auth requires Email/Password enabled inside Gymleder Firebase Console context.
                </p>
              </div>
            ) : showBookingsView ? (
              /* BOOKINGS LIST VIEW */
              <div className="space-y-6 text-left">
                <div className="flex justify-between items-center pr-6">
                  <div>
                    <span className="text-[#ccff00] font-mono text-[9px] tracking-widest uppercase font-black flex items-center gap-1.5">
                      <ClipboardList className="w-3.5 h-3.5" />
                      <span>CLAN DICTIONARY LOG</span>
                    </span>
                    <h3 className="font-display font-black text-2xl text-white uppercase tracking-tight">
                      MY BOOKINGS
                    </h3>
                  </div>
                  <button
                    onClick={() => setShowBookingsView(false)}
                    className="text-xs font-mono font-bold hover:text-brand-lime border border-zinc-800 hover:border-brand-lime/30 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                  >
                    BACK
                  </button>
                </div>

                <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-1">
                  {bookings.length === 0 ? (
                    <div className="py-12 text-center border border-dashed border-zinc-900 rounded-xl space-y-3">
                      <Calendar className="w-8 h-8 text-zinc-700 mx-auto" />
                      <p className="text-xs text-zinc-500">No synchronized appointment slots stored under your athlete ID.</p>
                      <button
                        onClick={() => setShowBookingsView(false)}
                        className="text-xs text-brand-lime font-mono font-bold underline"
                      >
                        Secure a pass now
                      </button>
                    </div>
                  ) : (
                    bookings.map((booking) => (
                      <div key={booking.id} className="bg-zinc-900/60 border border-zinc-900 rounded-xl p-4 space-y-3">
                        <div className="flex justify-between items-center border-b border-zinc-850 pb-2">
                          <span className="font-mono text-xs font-bold text-brand-lime">{booking.ticketNumber}</span>
                          <span className="text-[10px] font-mono text-zinc-500">
                            {new Date(booking.createdAt).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric"
                            })}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          {booking.preselectedClass && (
                            <div>
                              <span className="text-zinc-550 block">Squad Session:</span>
                              <span className="text-white font-medium">{booking.preselectedClass}</span>
                            </div>
                          )}
                          {booking.preselectedTrainer && (
                            <div>
                              <span className="text-zinc-550 block">Trainer Master:</span>
                              <span className="text-white font-medium">{booking.preselectedTrainer}</span>
                            </div>
                          )}
                          {booking.preselectedPlan && (
                            <div>
                              <span className="text-zinc-550 block">Selected Tier:</span>
                              <span className="text-white font-medium">{booking.preselectedPlan}</span>
                            </div>
                          )}
                          <div>
                            <span className="text-zinc-550 block">Assigned Goal:</span>
                            <span className="text-white font-medium capitalize">{booking.goal}</span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="pt-4 border-t border-zinc-900 flex justify-between items-center">
                  <span className="text-[10px] font-mono text-zinc-500">Logged in as: {user.email}</span>
                  <button
                    onClick={() => logout()}
                    className="text-[10px] font-mono text-red-400 hover:text-red-300 flex items-center gap-1 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>LOGOUT</span>
                  </button>
                </div>
              </div>
            ) : isSubmitted ? (
              /* SUCCESS STATE SCREEN */
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-10 text-center space-y-6"
              >
                <div className="mx-auto w-16 h-16 bg-brand-lime/10 rounded-full border-2 border-brand-lime flex items-center justify-center text-brand-lime animate-bounce">
                  <ShieldCheck className="w-8 h-8 stroke-[2.5]" />
                </div>

                <div className="space-y-2">
                  <span className="font-mono text-[#ccff00] text-[10px] tracking-widest uppercase block font-black">
                    GLADIATOR TICKET PROVISIONED SUCCESSFULLY
                  </span>
                  <h3 className="font-display font-black text-2.5xl sm:text-3xl text-white uppercase tracking-tight">
                    SLOT LATCH LOCK SECURED
                  </h3>
                  <p className="text-zinc-400 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                    Excellent choice, <span className="text-white font-semibold">{fullName}</span>. Your active reservation is logged and synchronized directly inside Firestore Gymleder.
                  </p>
                </div>

                {/* Ticket Receipt Box */}
                <div className="bg-zinc-900 border border-zinc-900 rounded-xl p-5 text-left space-y-3 max-w-sm mx-auto">
                  <div className="flex justify-between items-center border-b border-zinc-800 pb-2.5">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">ENTRY MATCH CODE</span>
                    <span className="font-mono text-xs font-bold text-brand-lime">{ticketNumber}</span>
                  </div>
                  
                  {preselectedClass && (
                    <div className="flex justify-between text-xs">
                      <span className="text-zinc-500">Reserved Squad Class:</span>
                      <span className="text-white font-medium">{preselectedClass}</span>
                    </div>
                  )}

                  {preselectedTrainer && (
                    <div className="flex justify-between text-xs">
                      <span className="text-zinc-500">Supervisor:</span>
                      <span className="text-white font-medium">{preselectedTrainer}</span>
                    </div>
                  )}

                  {preselectedPlan && (
                    <div className="flex justify-between text-xs">
                      <span className="text-zinc-500">Selected Plan:</span>
                      <span className="text-brand-lime font-bold">{preselectedPlan}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-xs">
                    <span className="text-zinc-500">Callback Contact:</span>
                    <span className="text-white font-medium">{phone}</span>
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center items-center">
                  <button
                    onClick={() => setShowBookingsView(true)}
                    className="w-full sm:w-auto bg-zinc-900 hover:bg-zinc-805 text-white font-mono font-bold text-xs tracking-wider uppercase px-6 py-3.5 border border-zinc-800 rounded-lg transition-colors cursor-pointer"
                  >
                    VIEW ALL MY BOOKINGS
                  </button>
                  <button
                    onClick={onClose}
                    className="w-full sm:w-auto bg-brand-lime text-black font-display font-extrabold text-xs tracking-wider uppercase px-8 py-3.5 rounded-lg transition-colors hover:bg-brand-lime-hover cursor-pointer"
                  >
                    RETURN TO ARENA
                  </button>
                </div>
              </motion.div>
            ) : (
              /* CORE INTAKE FORM SCREEN */
              <form onSubmit={handleBookingSubmit} className="space-y-6 text-left">
                
                {/* Visual Header */}
                <div className="flex justify-between items-start gap-4 pr-6">
                  <div className="space-y-1.5">
                    <span className="text-[#ccff00] font-mono text-[9px] tracking-widest uppercase font-black flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 fill-[#ccff00]" />
                      <span>SECURE FIELD PROTOCOL</span>
                    </span>
                    <h3 className="font-display font-black text-2xl text-white uppercase tracking-tight">
                      SECURE TRIAL PASS
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowBookingsView(true)}
                    className="text-[10px] font-mono border border-zinc-850 hover:border-brand-lime/30 text-zinc-400 hover:text-brand-lime px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <ClipboardList className="w-3.5 h-3.5" />
                    <span>MY PASSES ({bookings.length})</span>
                  </button>
                </div>

                <p className="text-xs text-zinc-400 leading-normal font-normal">
                  {preselectedClass
                    ? `Locking in your requested "${preselectedClass}" session. Pack your training gear; we handle the rest.`
                    : preselectedTrainer
                    ? `Scheduling a physical biometrics evaluation under the supervision of Coach ${preselectedTrainer}.`
                    : preselectedPlan
                    ? `Activating your selection match for the "${preselectedPlan}" pricing system tier.`
                    : "Confirm your credentials and active configuration details to secure your gladiator pass."}
                </p>

                {/* Form Fields */}
                <div className="space-y-4 pt-2">
                  
                  {/* Name field */}
                  <div>
                    <label className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase font-black block mb-1.5">
                      Athlete Name (First & Last)
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-650" />
                      <input
                        type="text"
                        placeholder="e.g. Dominic Reyes"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className={`w-full bg-zinc-900 border rounded-lg pl-10 pr-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-brand-lime transition-all ${
                          errors.fullName ? "border-red-400" : "border-zinc-900"
                        }`}
                      />
                    </div>
                    {errors.fullName && (
                      <p className="text-[10px] text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Email & Phone grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <div>
                      <label className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase font-black block mb-1.5">
                        Electronic Mail Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-650" />
                        <input
                          type="email"
                          disabled
                          placeholder="dominic@gladiator.com"
                          value={email}
                          className="w-full bg-zinc-900/40 border border-zinc-950 rounded-lg pl-10 pr-4 py-3 text-sm text-zinc-400 cursor-not-allowed"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase font-black block mb-1.5">
                        Active Contact Mobile
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-650" />
                        <input
                          type="tel"
                          placeholder="(555) 0192-384"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className={`w-full bg-zinc-900 border rounded-lg pl-10 pr-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-brand-lime transition-all ${
                            errors.phone ? "border-red-400" : "border-zinc-900"
                          }`}
                        />
                      </div>
                      {errors.phone && (
                        <p className="text-[10px] text-red-400 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Goal Dropdown */}
                  <div>
                    <label className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase font-black block mb-1.5">
                      Main Focus Category Objective
                    </label>
                    <div className="relative">
                      <Target className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-650" />
                      <select
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-900 rounded-lg pl-10 pr-8 py-3 text-sm text-white focus:outline-none focus:border-brand-lime transition-all appearance-none cursor-pointer"
                      >
                        <option value="strength">Heavy Hypertrophy & Strength Mechanics</option>
                        <option value="classes">Scheduled Classes (Muay Thai / Valkyrie HIIT)</option>
                        <option value="mobility">Restoration, Joint Alignment & Posture</option>
                        <option value="vip">Full Executive Black Suite Experience</option>
                      </select>
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none text-xs">▼</span>
                    </div>
                  </div>

                  {/* Terms checkbox */}
                  <div>
                    <label className="flex items-start space-x-3 text-zinc-400 text-xs leading-normal select-none relative cursor-pointer pt-1">
                      <input
                        type="checkbox"
                        checked={terms}
                        onChange={(e) => setTerms(e.target.checked)}
                        className="mt-0.5 accent-brand-lime h-4 w-4 bg-zinc-900 rounded border-zinc-900 cursor-pointer"
                      />
                      <span>
                        I understand that Gymdons operates under a strict, heavy-athletic ethos, and I declare myself ready to break mental barriers and challenge my body.
                      </span>
                    </label>
                    {errors.terms && (
                      <p className="text-[10px] text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.terms}</span>
                      </p>
                    )}
                  </div>

                </div>

                {errors.submit && (
                  <div className="bg-red-950/40 border border-red-900/60 rounded-lg p-3 text-red-400 text-xs">
                    {errors.submit}
                  </div>
                )}

                {/* Submission CTA Button */}
                <div className="pt-4 border-t border-zinc-900">
                  <button
                    type="submit"
                    disabled={isSubmittingBooking}
                    className="w-full bg-brand-lime hover:bg-brand-lime-hover disabled:bg-zinc-800 disabled:text-zinc-500 text-black font-display font-extrabold text-sm tracking-wider uppercase py-4 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-brand-lime/10 cursor-pointer"
                  >
                    <Dumbbell className="w-5 h-5 stroke-[2.5] animate-spin" style={{ display: isSubmittingBooking ? 'block' : 'none' }} />
                    <Dumbbell className="w-5 h-5 stroke-[2.5]" style={{ display: !isSubmittingBooking ? 'block' : 'none' }} />
                    <span>{isSubmittingBooking ? "SYNCHRONIZING SLOTS..." : "SECURE MY BOOKING Slot"}</span>
                  </button>

                  <div className="mt-4 flex justify-between items-center text-[10px] font-mono text-zinc-500">
                    <span>Logged in as: {user.email}</span>
                    <button
                      type="button"
                      onClick={() => logout()}
                      className="text-red-400 hover:text-red-300 flex items-center gap-1 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>LOGOUT</span>
                    </button>
                  </div>
                </div>

              </form>
            )}

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
