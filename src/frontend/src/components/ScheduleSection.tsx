import { Clock, MapPin } from "lucide-react";
import { motion } from "motion/react";

const branches = [
  {
    name: "Sanskriti Park Clubhouse",
    address: "Cultural Society Back Road, Wakad Sanskriti, Wakad, Pune 411057",
    batches: [
      {
        label: "1st Batch",
        days: "Mon, Tue, Fri",
        time: "6:30 PM – 7:30 PM",
      },
      {
        label: "2nd Batch",
        days: "Tue, Thu, Fri",
        time: "5:00 PM – 8:30 PM",
      },
    ],
  },
  {
    name: "Anshul Casa",
    address: "",
    batches: [
      {
        label: "Batch",
        days: "Mon, Tue, Thu",
        time: "6:00 PM – 8:30 PM",
      },
    ],
  },
];

export default function ScheduleSection() {
  return (
    <section id="schedule" className="py-24 lg:py-32 bg-background">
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
            Class Schedule
          </p>
          <div className="section-divider" />
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight">
            Weekly
            <br />
            <span style={{ color: "oklch(0.58 0.22 25)" }}>Timetable</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {branches.map((branch, bi) => (
            <motion.div
              key={branch.name}
              data-ocid={`schedule.item.${bi + 1}`}
              className="bg-card border border-border rounded-sm overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: bi * 0.12 }}
            >
              {/* Branch header */}
              <div
                className="px-6 py-4"
                style={{ background: "oklch(0.58 0.22 25 / 0.15)" }}
              >
                <div className="flex items-center gap-3">
                  <MapPin size={18} style={{ color: "oklch(0.58 0.22 25)" }} />
                  <h3
                    className="font-display font-extrabold text-base tracking-widest uppercase"
                    style={{ color: "oklch(0.58 0.22 25)" }}
                  >
                    {branch.name}
                  </h3>
                </div>
                {branch.address && (
                  <p className="text-xs text-muted-foreground mt-1 ml-7">
                    {branch.address}
                  </p>
                )}
              </div>

              {/* Batches */}
              <div className="p-6 space-y-5">
                {branch.batches.map((batch, _bti) => (
                  <div
                    key={batch.label}
                    className="border border-border rounded-sm p-5 relative overflow-hidden group"
                  >
                    <div
                      className="absolute left-0 top-0 bottom-0 w-1"
                      style={{ background: "oklch(0.58 0.22 25)" }}
                    />
                    <p
                      className="text-xs font-bold tracking-widest uppercase mb-3"
                      style={{ color: "oklch(0.58 0.22 25)" }}
                    >
                      {batch.label}
                    </p>
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-foreground">
                          {batch.days}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock size={14} />
                        <span className="text-sm font-medium">
                          {batch.time}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-center text-sm text-muted-foreground mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          Schedule subject to change. Contact us for the latest updates.
        </motion.p>
      </div>
    </section>
  );
}
