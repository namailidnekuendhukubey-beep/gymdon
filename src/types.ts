export interface Trainer {
  id: string;
  name: string;
  role: string;
  image: string;
  specialty: string[];
  certifications: string[];
  bio: string;
  instagram: string;
  rating: number;
}

export interface Program {
  id: string;
  title: string;
  description: string;
  icon: string;
  intensityString: "High" | "Medium" | "Extreme" | "Flexible";
  caloriesBurnEstimate: string; // e.g., "600-800 kcal/hr"
  tagline: string;
}

export interface ClassSession {
  id: string;
  className: string;
  trainerName: string;
  timeStart: string; // e.g., "08:00"
  timeEnd: string;   // e.g., "09:00"
  category: "strength" | "cardio" | "combat" | "mind-body";
  capacity: number;
  availableSlots: number;
  room: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  priceMonthly: number;
  priceAnnually: number; // monthly rate if billed annually
  tagline: string;
  features: string[];
  popular?: boolean;
  colorClass: string;
}

export interface Testimonial {
  id: string;
  name: string;
  age: number;
  achievement: string; // e.g. "Lost 25lbs & Built Lean Muscle"
  quote: string;
  beforeImage: string;
  afterImage: string;
  programUsed: string;
  weeks: number;
}
