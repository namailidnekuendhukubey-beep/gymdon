import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Programs from "./components/Programs";
import Schedule from "./components/Schedule";
import Trainers from "./components/Trainers";
import GymdonsCalculator from "./components/Calculator";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import LeadModal from "./components/LeadModal";
import Footer from "./components/Footer";

export default function App() {
  // Modal states
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  
  // High-fidelity prefill context variables
  const [preselectedClass, setPreselectedClass] = useState("");
  const [preselectedTrainer, setPreselectedTrainer] = useState("");
  const [preselectedPlan, setPreselectedPlan] = useState("");

  const handleOpenGeneralJoin = () => {
    setPreselectedClass("");
    setPreselectedTrainer("");
    setPreselectedPlan("");
    setIsLeadModalOpen(true);
  };

  const handleSelectProgram = (programTitle: string) => {
    setPreselectedClass(programTitle);
    setPreselectedTrainer("");
    setPreselectedPlan("");
    setIsLeadModalOpen(true);
  };

  const handleBookSlotFromSchedule = (className: string, trainer: string, time: string) => {
    setPreselectedClass(`${className} (${time})`);
    setPreselectedTrainer(trainer);
    setPreselectedPlan("");
    setIsLeadModalOpen(true);
  };

  const handleBookTrainerFromProfile = (trainerName: string) => {
    setPreselectedClass("");
    setPreselectedTrainer(trainerName);
    setPreselectedPlan("");
    setIsLeadModalOpen(true);
  };

  const handleSelectPlanFromPricing = (planName: string, price: number) => {
    setPreselectedClass("");
    setPreselectedTrainer("");
    setPreselectedPlan(`${planName} ($${price}/mo)`);
    setIsLeadModalOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-brand-black text-white font-sans overflow-x-hidden selection:bg-brand-lime selection:text-black">
      
      {/* 1. Global Navigation Bar Header */}
      <Header onJoinClick={handleOpenGeneralJoin} />

      {/* 2. Hero Action Landing Area */}
      <Hero onJoinClick={handleOpenGeneralJoin} />

      {/* 3. Selective Athletic Programs & Benefits */}
      <Programs onSelectProgram={handleSelectProgram} />

      {/* 4. Interactive Class Schedule Timetable */}
      <Schedule onBookSlot={handleBookSlotFromSchedule} />

      {/* 5. Master Instructors Showcase Grid */}
      <Trainers onBookTrainer={handleBookTrainerFromProfile} />

      {/* 6. Axiom Biometric & Metabolic Telemetry Calculator */}
      <GymdonsCalculator />

      {/* 7. Investment Packages and Goal Interactive Matchfinder */}
      <Pricing onSelectPlan={handleSelectPlanFromPricing} />

      {/* 8. Verified Transformation Comparison Drag Slider */}
      <Testimonials />

      {/* 9. Unified Location Blueprint Map, Newsletter & Contacts Footer */}
      <Footer />

      {/* 10. Stateful Intake Booking Portal Modal Overlay */}
      <LeadModal
        isOpen={isLeadModalOpen}
        onClose={() => setIsLeadModalOpen(false)}
        preselectedClass={preselectedClass}
        preselectedTrainer={preselectedTrainer}
        preselectedPlan={preselectedPlan}
      />

    </div>
  );
}
