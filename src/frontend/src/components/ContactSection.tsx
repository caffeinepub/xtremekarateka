import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import { Clock, Loader2, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

export default function ContactSection() {
  const { actor } = useActor();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    setSubmitting(true);
    try {
      if (actor) {
        await actor.submitContactForm(form.name, form.email, form.message);
      }
      setSubmitted(true);
      toast.success("Message sent! We'll be in touch soon.");
      setForm({ name: "", email: "", message: "" });
    } catch {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-background">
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
            Get In Touch
          </p>
          <div className="section-divider" />
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight">
            Begin Your
            <br />
            <span style={{ color: "oklch(0.58 0.22 25)" }}>Journey</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-lg text-muted-foreground leading-relaxed mb-10">
              Ready to start your martial arts journey? Whether you're a
              complete beginner or a seasoned practitioner, we welcome you to
              the XtremeKarateKa family. Contact us to schedule a free trial
              class.
            </p>

            <div className="space-y-6">
              {[
                {
                  icon: MapPin,
                  label: "Location",
                  content:
                    "Cultural Society Back Road, Wakad Sanskriti, Wakad, Pune 411057",
                },
                { icon: Phone, label: "Phone", content: "7066007229" },
                {
                  icon: Clock,
                  label: "Dojo Hours",
                  content:
                    "Mon\u2013Fri: 5 PM \u2013 7:30 PM\nSaturday: By Appointment\nSunday: Closed",
                },
              ].map(({ icon: Icon, label, content }) => (
                <div key={label} className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 flex items-center justify-center rounded-sm shrink-0 mt-0.5"
                    style={{ background: "oklch(0.58 0.22 25 / 0.15)" }}
                  >
                    <Icon size={18} style={{ color: "oklch(0.58 0.22 25)" }} />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">{label}</p>
                    <p className="text-muted-foreground whitespace-pre-line">
                      {content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {submitted ? (
              <div
                data-ocid="contact.success_state"
                className="h-full flex flex-col items-center justify-center text-center py-16 border border-border rounded-sm"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6 text-2xl"
                  style={{ background: "oklch(0.58 0.22 25 / 0.15)" }}
                >
                  &#129399;
                </div>
                <h3 className="font-display text-2xl font-extrabold text-foreground mb-3">
                  Message Received!
                </h3>
                <p className="text-muted-foreground mb-6">
                  We&apos;ll reach out within 24 hours to schedule your free
                  trial class.
                </p>
                <Button
                  variant="outline"
                  onClick={() => setSubmitted(false)}
                  data-ocid="contact.secondary_button"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-5 p-8 bg-card border border-border rounded-sm"
                data-ocid="contact.panel"
              >
                <div>
                  <Label
                    htmlFor="contact-name"
                    className="text-sm font-semibold text-foreground mb-2 block"
                  >
                    Full Name
                  </Label>
                  <Input
                    id="contact-name"
                    placeholder="John Smith"
                    value={form.name}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, name: e.target.value }))
                    }
                    className="bg-background border-border"
                    data-ocid="contact.input"
                    required
                  />
                </div>

                <div>
                  <Label
                    htmlFor="contact-email"
                    className="text-sm font-semibold text-foreground mb-2 block"
                  >
                    Email Address
                  </Label>
                  <Input
                    id="contact-email"
                    type="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, email: e.target.value }))
                    }
                    className="bg-background border-border"
                    data-ocid="contact.input"
                    required
                  />
                </div>

                <div>
                  <Label
                    htmlFor="contact-message"
                    className="text-sm font-semibold text-foreground mb-2 block"
                  >
                    Message
                  </Label>
                  <Textarea
                    id="contact-message"
                    placeholder="Tell us about your goals, experience level, or any questions you have..."
                    value={form.message}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, message: e.target.value }))
                    }
                    className="bg-background border-border min-h-[140px] resize-none"
                    data-ocid="contact.textarea"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full font-bold tracking-widest uppercase text-sm py-5 text-white"
                  style={{ background: "oklch(0.58 0.22 25)" }}
                  data-ocid="contact.submit_button"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
