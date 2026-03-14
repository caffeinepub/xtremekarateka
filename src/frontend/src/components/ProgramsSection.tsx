import { Button } from "@/components/ui/button";
import { Award, Trophy, Users, Zap } from "lucide-react";
import { motion } from "motion/react";

const programs = [
  {
    icon: Users,
    title: "Little Dragons",
    age: "Ages 6–12",
    description:
      "Our foundational kids program builds confidence, coordination, and focus through age-appropriate karate fundamentals. Classes are energetic, fun, and structured to nurture young warriors.",
    highlights: [
      "Basic kata & stances",
      "Motor skills development",
      "Anti-bullying awareness",
      "Belt progression system",
    ],
  },
  {
    icon: Zap,
    title: "Teen Warriors",
    age: "Ages 13–17",
    description:
      "Teenagers thrive in our intensive teen program, developing leadership skills, physical fitness, and mental resilience during a critical period of growth.",
    highlights: [
      "Advanced sparring techniques",
      "Leadership training",
      "Competition preparation",
      "Strength & conditioning",
    ],
  },
  {
    icon: Award,
    title: "Adult Karate",
    age: "Ages 18+",
    description:
      "Our adult program welcomes everyone — beginners seeking fitness and self-defense, or experienced practitioners advancing their rank and technical mastery.",
    highlights: [
      "All skill levels welcome",
      "Self-defense applications",
      "Kata & kumite",
      "Flexible scheduling",
    ],
  },
  {
    icon: Trophy,
    title: "Competition Team",
    age: "Selective Entry",
    description:
      "Elite training for competitive athletes. Our competition team has claimed regional and national titles with intensive one-on-one mentorship and strategy sessions.",
    highlights: [
      "Tournament strategy",
      "Peak performance coaching",
      "Nutrition & recovery",
      "National-level exposure",
    ],
  },
];

export default function ProgramsSection() {
  return (
    <section
      id="programs"
      className="py-24 lg:py-32 relative"
      style={{ background: "oklch(0.12 0.006 20)" }}
    >
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, oklch(0.58 0.22 25) 0px, oklch(0.58 0.22 25) 1px, transparent 1px, transparent 40px)",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p
            className="text-xs font-bold tracking-[0.4em] uppercase mb-4"
            style={{ color: "oklch(0.58 0.22 25)" }}
          >
            What We Offer
          </p>
          <div className="section-divider" />
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight">
            Training
            <br />
            <span style={{ color: "oklch(0.58 0.22 25)" }}>Programs</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {programs.map((program, i) => {
            const Icon = program.icon;
            return (
              <motion.div
                key={program.title}
                data-ocid={`programs.item.${i + 1}`}
                className="bg-card border border-border rounded-sm p-7 flex flex-col group hover:border-primary transition-colors duration-300"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
              >
                <div
                  className="w-14 h-14 flex items-center justify-center rounded-sm mb-5"
                  style={{ background: "oklch(0.58 0.22 25 / 0.12)" }}
                >
                  <Icon size={28} style={{ color: "oklch(0.58 0.22 25)" }} />
                </div>

                <div className="mb-4">
                  <span
                    className="text-xs font-bold tracking-widest uppercase"
                    style={{ color: "oklch(0.58 0.22 25)" }}
                  >
                    {program.age}
                  </span>
                  <h3 className="font-display text-xl font-extrabold text-foreground mt-1 mb-3">
                    {program.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {program.description}
                  </p>
                </div>

                <ul className="mt-auto mb-6 space-y-2">
                  {program.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ background: "oklch(0.58 0.22 25)" }}
                      />
                      {h}
                    </li>
                  ))}
                </ul>

                <Button
                  variant="outline"
                  size="sm"
                  className="w-full font-bold tracking-wider uppercase text-xs border-border hover:border-primary hover:text-primary transition-colors"
                  data-ocid={`programs.secondary_button.${i + 1}`}
                  onClick={() =>
                    document
                      .querySelector("#contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Learn More
                </Button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
