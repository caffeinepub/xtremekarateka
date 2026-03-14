import { Shield, Star, Target } from "lucide-react";
import { motion } from "motion/react";

const values = [
  {
    icon: Shield,
    title: "Discipline",
    description:
      "We forge mental fortitude through rigorous training, teaching students that discipline is the foundation of all achievement.",
  },
  {
    icon: Target,
    title: "Respect",
    description:
      "The dojo is built on mutual respect — for instructors, fellow students, and oneself. This extends far beyond the mat.",
  },
  {
    icon: Star,
    title: "Excellence",
    description:
      "We don't just train athletes — we develop champions. Excellence is a habit we build through consistent effort and dedication.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 lg:py-32 bg-background relative overflow-hidden"
    >
      <div
        className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: "oklch(0.58 0.22 25)" }}
      />

      <div className="container mx-auto px-6">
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
            Our Story
          </p>
          <div className="section-divider" />
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight">
            Forging Warriors
            <br />
            <span style={{ color: "oklch(0.58 0.22 25)" }}>Since 2010</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              XtremeKarateKa was founded with a singular vision: to build not
              just skilled fighters, but resilient human beings. What began as a
              small dojo has grown into a thriving academy with active members
              across all age groups.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Under the leadership of Sensei Navnath Renuse, a 3rd DAN Black
              Belt certified by KMSKA, the academy has become a cornerstone of
              martial arts excellence in the region.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We've produced regional champions and national title contenders —
              but our greatest pride is the transformation we see in students
              every single day.
            </p>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div
              className="absolute -inset-2 rounded-sm opacity-20"
              style={{ background: "oklch(0.58 0.22 25)" }}
            />
            <img
              src="/assets/generated/about-dojo.dim_600x400.jpg"
              alt="Students training at XtremeKarateKa dojo"
              className="relative w-full h-80 lg:h-96 object-cover rounded-sm"
            />
            <div
              className="absolute -bottom-6 -left-6 px-6 py-4 rounded-sm"
              style={{ background: "oklch(0.58 0.22 25)" }}
            >
              <p className="font-display text-3xl font-extrabold text-white">
                2010
              </p>
              <p className="text-xs font-bold tracking-widest uppercase text-white/80">
                Est. Year
              </p>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {values.map((value, i) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                className="p-8 bg-card border border-border rounded-sm relative overflow-hidden group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: "oklch(0.58 0.22 25)" }}
                />
                <div
                  className="w-12 h-12 flex items-center justify-center rounded-sm mb-5"
                  style={{ background: "oklch(0.58 0.22 25 / 0.15)" }}
                >
                  <Icon size={24} style={{ color: "oklch(0.58 0.22 25)" }} />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
