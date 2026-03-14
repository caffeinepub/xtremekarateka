import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";

export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-banner.dim_1200x600.jpg')",
        }}
      />
      <div className="absolute inset-0 hero-overlay" />
      <div
        className="absolute left-0 top-0 bottom-0 w-1.5"
        style={{ background: "oklch(0.58 0.22 25)" }}
      />

      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p
            className="text-xs font-bold tracking-[0.4em] uppercase mb-6"
            style={{ color: "oklch(0.58 0.22 25)" }}
          >
            Forging Warriors Since 2010
          </p>

          <h1 className="font-display font-extrabold leading-none tracking-tight mb-6">
            <span
              className="block text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-white"
              style={{ textShadow: "0 0 60px oklch(0.58 0.22 25 / 0.4)" }}
            >
              XTREME
            </span>
            <span
              className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl"
              style={{ color: "oklch(0.58 0.22 25)" }}
            >
              KARATE<span className="text-white">KA</span>
            </span>
          </h1>

          <motion.p
            className="text-lg md:text-xl font-semibold tracking-[0.25em] uppercase text-white/80 mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Discipline&nbsp;·&nbsp;Strength&nbsp;·&nbsp;Excellence
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            <Button
              size="lg"
              className="font-bold text-sm tracking-widest uppercase px-10 py-6 text-white"
              style={{
                background: "oklch(0.58 0.22 25)",
                boxShadow: "0 0 24px oklch(0.58 0.22 25 / 0.5)",
              }}
              onClick={() => scrollTo("#register")}
              data-ocid="hero.primary_button"
            >
              Register Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="font-bold text-sm tracking-widest uppercase px-10 py-6 border-white/40 text-white hover:bg-white/10"
              onClick={() => scrollTo("#about")}
              data-ocid="hero.secondary_button"
            >
              Learn More
            </Button>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.8 }}
      >
        <ChevronDown size={28} />
      </motion.div>
    </section>
  );
}
