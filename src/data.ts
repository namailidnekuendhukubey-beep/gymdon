import { Trainer, Program, ClassSession, MembershipPlan, Testimonial } from "./types";

export const trainers: Trainer[] = [
  {
    id: "t1",
    name: "Marcus 'The Dread' Vance",
    role: "Head Strength Coach",
    image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&q=80&w=500",
    specialty: ["Olympic Lifting", "Powerlifting", "Hypertrophy Specialist"],
    certifications: ["CSCS *D", "USAW Level 2", "B.S. Kinesiology"],
    bio: "Marcus has trained NFL cornerbacks and world-class powerlifters. He believes that lifting is 90% mental mechanics and 10% pure, honest grit.",
    instagram: "@marcus_vance_lifts",
    rating: 4.9,
  },
  {
    id: "t2",
    name: "Sienna Martinez",
    role: "Cardio & HIIT Director",
    image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=500",
    specialty: ["Metabolic Conditioning", "Athletic Speed", "Nutritional Design"],
    certifications: ["NASM-PES", "Precision Nutrition L2", "FMS Level 1"],
    bio: "Sienna's high-octane metabolic burnouts are legendary. She is dedicated to showing people that their lungs can expand further than their doubts.",
    instagram: "@sienna_moves_fast",
    rating: 5.0,
  },
  {
    id: "t3",
    name: "Viktor Petrov",
    role: "Combat Arts Master",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=500",
    specialty: ["Muay Thai Boxing", "Functional Mobility", "Core Integrity"],
    certifications: ["WMC Certified Kru", "CSCS", "Black Belt Judo"],
    bio: "Born into combat sports, Viktor teaches elite self-defense and tactical agility. He combines explosive striking with deeply intentional physical recovery.",
    instagram: "@petrov_striking",
    rating: 4.8,
  },
  {
    id: "t4",
    name: "Aria Thorne",
    role: "Restorative Alignment Coach",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=500",
    specialty: ["Mobility & Flow", "Postural Restoration", "Mindful Breathwork"],
    certifications: ["RYT-500 Yoga Alliance", "Functional Range Conditioning (FRC)"],
    bio: "Aria works at the intersection of strength and flexibility. She designs restorative pathways that eliminate chronic injury, restoring full primal movement.",
    instagram: "@aria_flow_state",
    rating: 4.9,
  }
];

export const programs: Program[] = [
  {
    id: "p1",
    title: "Iron Discipline",
    tagline: "Uncompromising Strength & Power Evolution",
    description: "Our signature heavy-athletics program. Dive into precise barbell mechanics, progressive overload layouts, and Olympic lifts centered on boosting explosive muscle recruitment.",
    icon: "Dumbbell",
    intensityString: "Extreme",
    caloriesBurnEstimate: "500 - 700 kcal/hr"
  },
  {
    id: "p2",
    title: "Valkyrie Cardio / HIIT",
    tagline: "Ultimate Metabolic Afterburn Circuit",
    description: "High-octane intervals using curved air-runners, battle ropes, ski-ergs, and weighted sleds. Programmed to spike metabolic rate and trigger massive fat oxidation for up to 36 hours post-class.",
    icon: "Flame",
    intensityString: "High",
    caloriesBurnEstimate: "700 - 950 kcal/hr"
  },
  {
    id: "p3",
    title: "Dons Strike Force",
    tagline: "Authentic Athletic Combat & Conditioning",
    description: "Muay Thai pad-work, heavy-bag combinations, and defensive footwork drills coupled with explosive core conditioning. Learn functional fighting mechanics while shredding calories.",
    icon: "ShieldAlert",
    intensityString: "Extreme",
    caloriesBurnEstimate: "600 - 800 kcal/hr"
  },
  {
    id: "p4",
    title: "Primal Alignment & Flow",
    tagline: "Advanced Mobility, Core & Deep Restoration",
    description: "A crucial fusion of yoga, functional joint range optimization, and active physical therapy protocols. Releases fascial tension, builds deep core protection, and unlocks full body mobility.",
    icon: "Sparkles",
    intensityString: "Flexible",
    caloriesBurnEstimate: "300 - 450 kcal/hr"
  }
];

export const classSessions: ClassSession[] = [
  // Monday
  { id: "c1", className: "Olympic Barbell Drill", trainerName: "Marcus 'The Dread' Vance", timeStart: "07:00", timeEnd: "08:15", category: "strength", capacity: 16, availableSlots: 4, room: "Zone Alpha (Floor A)" },
  { id: "c2", className: "Valkyrie HIIT Circuit", trainerName: "Sienna Martinez", timeStart: "09:00", timeEnd: "10:00", category: "cardio", capacity: 20, availableSlots: 0, room: "High-Octane Meadow" },
  { id: "c3", className: "Muay Thai Heavy Hitters", trainerName: "Viktor Petrov", timeStart: "17:00", timeEnd: "18:15", category: "combat", capacity: 15, availableSlots: 7, room: "Dons Ring & Canvas" },
  { id: "c4", className: "Primal Flow Restorative", trainerName: "Aria Thorne", timeStart: "18:30", timeEnd: "19:45", category: "mind-body", capacity: 25, availableSlots: 14, room: "The Zen Loft" },

  // Tuesday
  { id: "c5", className: "Hypertrophy Mechanics", trainerName: "Marcus 'The Dread' Vance", timeStart: "08:15", timeEnd: "09:30", category: "strength", capacity: 18, availableSlots: 5, room: "Zone Alpha (Floor A)" },
  { id: "c6", className: "Metabolic Afterburn Grid", trainerName: "Sienna Martinez", timeStart: "11:00", timeEnd: "12:00", category: "cardio", capacity: 20, availableSlots: 10, room: "High-Octane Meadow" },
  { id: "c7", className: "Tactical Krav & Strike", trainerName: "Viktor Petrov", timeStart: "18:00", timeEnd: "19:15", category: "combat", capacity: 12, availableSlots: 1, room: "Dons Ring & Canvas" },

  // Wednesday
  { id: "c8", className: "Deadlift & Chain Overload", trainerName: "Marcus 'The Dread' Vance", timeStart: "07:00", timeEnd: "08:15", category: "strength", capacity: 14, availableSlots: 0, room: "Zone Alpha (Floor A)" },
  { id: "c9", className: "Athletic Mobility & Core", trainerName: "Aria Thorne", timeStart: "09:30", timeEnd: "10:45", category: "mind-body", capacity: 22, availableSlots: 8, room: "The Zen Loft" },
  { id: "c10", className: "Sled & Rope Tornado", trainerName: "Sienna Martinez", timeStart: "17:35", timeEnd: "18:35", category: "cardio", capacity: 18, availableSlots: 3, room: "High-Octane Meadow" },

  // Thursday
  { id: "c11", className: "Olympic Clean & Jerk", trainerName: "Marcus 'The Dread' Vance", timeStart: "08:00", timeEnd: "09:15", category: "strength", capacity: 15, availableSlots: 6, room: "Zone Alpha (Floor A)" },
  { id: "c12", className: "Saber Striking Padwork", trainerName: "Viktor Petrov", timeStart: "17:30", timeEnd: "18:45", category: "combat", capacity: 16, availableSlots: 4, room: "Dons Ring & Canvas" },
  { id: "c13", className: "Deep Tissue Release Flow", trainerName: "Aria Thorne", timeStart: "19:00", timeEnd: "20:00", category: "mind-body", capacity: 25, availableSlots: 15, room: "The Zen Loft" },

  // Friday
  { id: "c14", className: "Primal Core & Glute Integration", trainerName: "Aria Thorne", timeStart: "08:30", timeEnd: "09:30", category: "mind-body", capacity: 20, availableSlots: 2, room: "The Zen Loft" },
  { id: "c15", className: "Full-Body Power Decimation", trainerName: "Marcus 'The Dread' Vance", timeStart: "16:30", timeEnd: "17:45", category: "strength", capacity: 18, availableSlots: 8, room: "Zone Alpha (Floor A)" },
  { id: "c16", className: "Friday Night Sparring Club", trainerName: "Viktor Petrov", timeStart: "18:00", timeEnd: "19:30", category: "combat", capacity: 14, availableSlots: 0, room: "Dons Ring & Canvas" }
];

export const membershipPlans: MembershipPlan[] = [
  {
    id: "m1",
    name: "Iron Tier",
    priceMonthly: 59,
    priceAnnually: 45,
    tagline: "Essential Access for Self-Motivated Lifters",
    features: [
      "Access to premium selectorized weights & free weight colosseum",
      "Sleek visual dashboard to log weights & progress streaks",
      "High-speed locker rooms, rainforest showers, & recovery steam",
      "Full locker allocation during workouts",
      "2 complimentary guest passes per calendar month"
    ],
    colorClass: "border-zinc-800 text-slate-300 bg-brand-zinc/50"
  },
  {
    id: "m2",
    name: "Dons Elite",
    priceMonthly: 119,
    priceAnnually: 89,
    tagline: "Most Popular: The Full Class Experience & Personal Tracker",
    features: [
      "UNLIMITED access to all group classes & specialized sessions",
      "Access to multi-disciplined cardio decks & custom power racks",
      "1 detailed personal custom assessment & physical review per quarter",
      "Daily access to premium recovery infrastructure (sauna & cold plunges)",
      "Dedicated mobile locker & personalized digital performance journal",
      "5 complimentary guest passes per calendar month"
    ],
    popular: true,
    colorClass: "border-brand-lime text-[#fff] bg-zinc-900 shadow-xl shadow-brand-lime/10"
  },
  {
    id: "m3",
    name: "Colosseum Black",
    priceMonthly: 249,
    priceAnnually: 189,
    tagline: "All-Inclusive Premium Lifestyle and Master Coaching Club",
    features: [
      "All features of Elite Tier with continuous VIP access to any Zone",
      "4 specialized 1-on-1 private coaching hours per month with any coach",
      "Daily nutritional delivery advisory & macro balance catering plan",
      "Unlimited guest privileges (1 guest per day)",
      "Complimentary organic pre-workout, BCAAs, & premium shake bar access",
      "Annual custom gear bag, weighted vest, & personal performance tracker"
    ],
    colorClass: "border-zinc-700 text-white bg-gradient-to-b from-zinc-900 to-[#121216] relative overflow-hidden"
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "q1",
    name: "Dominic Reyes",
    age: 31,
    achievement: "Slashed Body Fat by 14% & Added 20 lbs onto Clean & Jerk",
    quote: "Gymdons completely dismantled my old routine. The level of coaches here is unmatched; Sienna Martinez pushed my conditioning threshold past what I thought was physically possible, while Marcus redesigned my lifting mechanics.",
    beforeImage: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=400&blur=4",
    afterImage: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=400",
    programUsed: "Iron Discipline & Valkyrie HIIT",
    weeks: 12
  },
  {
    id: "q2",
    name: "Elena Rostova",
    age: 26,
    achievement: "Reversed Back Compression & Healed Hip Rotation Mobility",
    quote: "After months of shoulder impingement from poor heavy powerlifting form, I joined Aria's Primal Alignment. Within two cycles, my joints feel fully lubricated, pain-free, allowing me to lift heavier weights than before, safely.",
    beforeImage: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=400&blur=4",
    afterImage: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400",
    programUsed: "Primal Alignment & Flow",
    weeks: 8
  }
];
