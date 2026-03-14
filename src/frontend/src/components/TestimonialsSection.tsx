import { Quote } from "lucide-react";
import { motion } from "motion/react";

const testimonials = [
  {
    name: "Smita Pawar",
    rank: "2nd Dan Black Belt",
    years: "8 years at XtremeKarateKa",
    quote:
      "Joining XtremeKarateKa at 14 completely changed my life. Sensei Rivera didn't just teach me how to fight — he taught me how to think, how to persist, and how to lead. I'm now a regional champion and university scholarship recipient.",
    initials: "SP",
  },
  {
    name: "Kirti Mote",
    rank: "1st Dan Black Belt",
    years: "5 years at XtremeKarateKa",
    quote:
      "I came in as a stressed, out-of-shape adult with zero martial arts experience. The instructors met me exactly where I was. Two years later, I won my first tournament. This dojo builds champions of every background.",
    initials: "KM",
  },
  {
    name: "Yogesh Kore",
    rank: "Brown Belt (Parent's Testimonial)",
    years: "3 years at XtremeKarateKa",
    quote:
      "My 8-year-old daughter was shy and struggled with focus at school. Within six months in the Little Dragons program, her confidence soared and her grades improved. The discipline they teach here is extraordinary.",
    initials: "YK",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ background: "oklch(0.12 0.006 20)" }}
    >
      <div
        className="absolute top-12 right-12 font-display text-[20rem] font-extrabold leading-none select-none pointer-events-none opacity-[0.025]"
        style={{
          color: "oklch(0.58 0.22 25)",
          fontFamily: "'Bricolage Grotesque', sans-serif",
        }}
      >
        &ldquo;&rdquo;
      </div>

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
            Student Stories
          </p>
          <div className="section-divider" />
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight">
            Real Results,
            <br />
            <span style={{ color: "oklch(0.58 0.22 25)" }}>Real Lives</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.article
              key={t.name}
              data-ocid={`testimonials.item.${i + 1}`}
              className="bg-card border border-border rounded-sm p-8 flex flex-col"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -4 }}
            >
              <Quote
                size={32}
                className="mb-6 shrink-0"
                style={{ color: "oklch(0.58 0.22 25)" }}
              />

              <p className="text-foreground leading-relaxed mb-8 flex-1 italic">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-display font-extrabold text-white text-sm shrink-0"
                  style={{ background: "oklch(0.58 0.22 25)" }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-bold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.rank}</p>
                  <p className="text-xs text-muted-foreground">{t.years}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
