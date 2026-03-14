import { Award, Medal, Star } from "lucide-react";
import { motion } from "motion/react";

const credentials = [
  { icon: Award, label: "3rd DAN Black Belt" },
  { icon: Medal, label: "KMSKA Certified" },
  { icon: Star, label: "Forging Warriors Since 2010" },
];

export default function InstructorSection() {
  return (
    <section
      id="instructor"
      className="py-24 lg:py-32 bg-card relative overflow-hidden"
    >
      <div
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-5 blur-3xl pointer-events-none"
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
            Meet Your Sensei
          </p>
          <div className="section-divider" />
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight">
            The Master
            <br />
            <span style={{ color: "oklch(0.58 0.22 25)" }}>
              Behind the Dojo
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Photo */}
          <motion.div
            className="relative flex justify-center"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative">
              <div
                className="absolute -inset-3 rounded-sm opacity-25"
                style={{ background: "oklch(0.58 0.22 25)" }}
              />
              <img
                src="/assets/uploads/WhatsApp-Image-2026-03-13-at-11.24.25-1.jpeg"
                alt="Sensei Navnath Renuse"
                className="relative w-80 h-96 object-cover object-top rounded-sm"
              />
              <div
                className="absolute -bottom-5 -right-5 px-5 py-3 rounded-sm"
                style={{ background: "oklch(0.58 0.22 25)" }}
              >
                <p className="font-display text-sm font-extrabold text-white uppercase tracking-widest">
                  3rd DAN
                </p>
                <p className="text-xs text-white/80 tracking-wider">
                  Black Belt
                </p>
              </div>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <h3 className="font-display text-3xl md:text-4xl font-extrabold text-foreground mb-2">
              Sensei Navnath Renuse
            </h3>
            <p
              className="text-sm font-bold tracking-widest uppercase mb-8"
              style={{ color: "oklch(0.58 0.22 25)" }}
            >
              Head Instructor &bull; XtremeKarateKa
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Sensei Navnath Renuse holds a 3rd DAN Black Belt certified by
              KMSKA and has dedicated over a decade to cultivating disciplined,
              confident martial artists. His coaching philosophy blends
              traditional karate values with modern athletic training.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-10">
              Since founding XtremeKarateKa in 2010, he has transformed hundreds
              of students -- shaping not just fighters, but resilient
              individuals ready for every challenge life presents.
            </p>

            <div className="flex flex-col gap-4">
              {credentials.map((c, i) => {
                const Icon = c.icon;
                return (
                  <motion.div
                    key={c.label}
                    className="flex items-center gap-4"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  >
                    <div
                      className="w-10 h-10 flex items-center justify-center rounded-sm flex-shrink-0"
                      style={{ background: "oklch(0.58 0.22 25 / 0.15)" }}
                    >
                      <Icon
                        size={20}
                        style={{ color: "oklch(0.58 0.22 25)" }}
                      />
                    </div>
                    <span className="text-foreground font-semibold">
                      {c.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
