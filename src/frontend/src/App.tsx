import { Toaster } from "@/components/ui/sonner";
import AboutSection from "./components/AboutSection";
import AchievementsSection from "./components/AchievementsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import InstructorSection from "./components/InstructorSection";
import Navbar from "./components/Navbar";
import ProgramsSection from "./components/ProgramsSection";
import RegisterSection from "./components/RegisterSection";
import ScheduleSection from "./components/ScheduleSection";
import TestimonialsSection from "./components/TestimonialsSection";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster position="top-right" richColors />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <InstructorSection />
        <ProgramsSection />
        <ScheduleSection />
        <AchievementsSection />
        <RegisterSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
