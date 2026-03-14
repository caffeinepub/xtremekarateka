import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import { CheckCircle, Loader2, Sword } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const SANSKRITI_BATCHES = [
  "1st Batch – Mon/Tue/Fri, 6:30–7:30 PM",
  "2nd Batch – Tue/Thu/Fri, 5:00–6:00 PM",
];
const ANSHUL_BATCHES = ["Mon/Tue/Thu, 6:00–7:00 PM"];

export default function RegisterSection() {
  const { actor } = useActor();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [branch, setBranch] = useState("");
  const [batch, setBatch] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const batches =
    branch === "Sanskriti Park Clubhouse"
      ? SANSKRITI_BATCHES
      : branch === "Anshul Casa"
        ? ANSHUL_BATCHES
        : [];

  const handleBranchChange = (val: string) => {
    setBranch(val);
    setBatch("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) return;
    setLoading(true);
    setError("");
    try {
      const message = `REGISTRATION: Phone: ${phone}, Age: ${age}, Branch: ${branch}, Batch: ${batch}, Notes: ${notes}`;
      await actor.submitContactForm(name, email, message);
      setSuccess(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="register" className="py-24 relative overflow-hidden">
      {/* Background atmosphere */}
      <div className="absolute inset-0 bg-background" />
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, oklch(0.58 0.22 25) 0, oklch(0.58 0.22 25) 1px, transparent 0, transparent 50%)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ background: "oklch(0.58 0.22 25)" }}
      />

      <div className="relative z-10 container mx-auto px-6 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p
            className="text-xs font-bold tracking-[0.4em] uppercase mb-3"
            style={{ color: "oklch(0.58 0.22 25)" }}
          >
            Begin Your Journey
          </p>
          <h2 className="font-display text-5xl md:text-6xl font-extrabold tracking-tight text-white uppercase">
            Register Now
          </h2>
          <p className="mt-4 text-muted-foreground tracking-wider uppercase text-sm font-semibold">
            Start Your Warrior Journey
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {success ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16 px-8 border border-border rounded-lg bg-card"
              data-ocid="register.success_state"
            >
              <CheckCircle
                className="mx-auto mb-6"
                size={64}
                style={{ color: "oklch(0.58 0.22 25)" }}
              />
              <h3 className="font-display text-3xl font-extrabold text-white uppercase mb-4">
                Welcome, Warrior!
              </h3>
              <p className="text-muted-foreground text-lg">
                Your registration has been received. Sensei Navnath will reach
                out to confirm your enrollment shortly.
              </p>
              <p
                className="mt-6 text-sm font-bold tracking-widest uppercase"
                style={{ color: "oklch(0.58 0.22 25)" }}
              >
                Discipline · Strength · Excellence
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="space-y-6 bg-card border border-border rounded-lg p-8"
            >
              {/* Name + Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label
                    htmlFor="reg-name"
                    className="text-xs font-bold tracking-widest uppercase text-muted-foreground"
                  >
                    Full Name *
                  </Label>
                  <Input
                    id="reg-name"
                    data-ocid="register.input"
                    required
                    placeholder="e.g. Arjun Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-background border-border text-foreground placeholder:text-muted-foreground/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="reg-phone"
                    className="text-xs font-bold tracking-widest uppercase text-muted-foreground"
                  >
                    Phone Number *
                  </Label>
                  <Input
                    id="reg-phone"
                    type="tel"
                    data-ocid="register.input"
                    required
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="bg-background border-border text-foreground placeholder:text-muted-foreground/50"
                  />
                </div>
              </div>

              {/* Email + Age */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label
                    htmlFor="reg-email"
                    className="text-xs font-bold tracking-widest uppercase text-muted-foreground"
                  >
                    Email Address *
                  </Label>
                  <Input
                    id="reg-email"
                    type="email"
                    data-ocid="register.input"
                    required
                    placeholder="you@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-background border-border text-foreground placeholder:text-muted-foreground/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="reg-age"
                    className="text-xs font-bold tracking-widest uppercase text-muted-foreground"
                  >
                    Age *
                  </Label>
                  <Input
                    id="reg-age"
                    type="number"
                    data-ocid="register.input"
                    required
                    min={4}
                    max={80}
                    placeholder="12"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="bg-background border-border text-foreground placeholder:text-muted-foreground/50"
                  />
                </div>
              </div>

              {/* Branch */}
              <div className="space-y-2">
                <Label className="text-xs font-bold tracking-widest uppercase text-muted-foreground">
                  Branch *
                </Label>
                <Select
                  required
                  value={branch}
                  onValueChange={handleBranchChange}
                >
                  <SelectTrigger
                    data-ocid="register.select"
                    className="bg-background border-border text-foreground"
                  >
                    <SelectValue placeholder="Select a branch" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Sanskriti Park Clubhouse">
                      Sanskriti Park Clubhouse
                    </SelectItem>
                    <SelectItem value="Anshul Casa">Anshul Casa</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Preferred Batch */}
              <div className="space-y-2">
                <Label className="text-xs font-bold tracking-widest uppercase text-muted-foreground">
                  Preferred Batch *
                </Label>
                <Select
                  required
                  value={batch}
                  onValueChange={setBatch}
                  disabled={!branch}
                >
                  <SelectTrigger
                    data-ocid="register.select"
                    className="bg-background border-border text-foreground disabled:opacity-50"
                  >
                    <SelectValue
                      placeholder={
                        branch ? "Select a batch" : "Select branch first"
                      }
                    />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    {batches.map((b) => (
                      <SelectItem key={b} value={b}>
                        {b}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Notes */}
              <div className="space-y-2">
                <Label
                  htmlFor="reg-notes"
                  className="text-xs font-bold tracking-widest uppercase text-muted-foreground"
                >
                  Additional Notes
                </Label>
                <Textarea
                  id="reg-notes"
                  data-ocid="register.textarea"
                  placeholder="Any questions, medical info, or special requirements..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  className="bg-background border-border text-foreground placeholder:text-muted-foreground/50 resize-none"
                />
              </div>

              {error && (
                <p
                  className="text-sm font-semibold text-center"
                  data-ocid="register.error_state"
                  style={{ color: "oklch(0.58 0.22 25)" }}
                >
                  {error}
                </p>
              )}

              <Button
                type="submit"
                disabled={loading || !actor}
                data-ocid="register.submit_button"
                size="lg"
                className="w-full font-bold text-sm tracking-widest uppercase text-white py-6"
                style={{
                  background: "oklch(0.58 0.22 25)",
                  boxShadow: "0 0 24px oklch(0.58 0.22 25 / 0.4)",
                }}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Sword className="mr-2 h-4 w-4" />
                    Register Now
                  </>
                )}
              </Button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
