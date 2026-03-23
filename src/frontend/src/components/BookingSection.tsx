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
import { CheckCircle2, Loader2, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useBookAppointment } from "../hooks/useQueries";

const services = [
  "Acne Treatment",
  "Pigmentation",
  "Hair Fall Treatment",
  "Anti-Aging",
  "Chemical Peels",
  "Laser Treatment",
  "Skin Rejuvenation",
  "Scalp Care",
  "General Consultation",
];

const timeSlots = [
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
  "05:00 PM",
  "05:30 PM",
  "06:00 PM",
  "06:30 PM",
  "07:00 PM",
  "07:30 PM",
];

export default function BookingSection() {
  const { mutateAsync, isPending } = useBookAppointment();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    preferredDate: "",
    preferredTime: "",
    message: "",
  });

  const set =
    (field: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.name ||
      !form.phone ||
      !form.service ||
      !form.preferredDate ||
      !form.preferredTime
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }
    try {
      await mutateAsync(form);
      setSubmitted(true);
      toast.success("Appointment booked! We will contact you shortly.");
    } catch {
      toast.error("Failed to book appointment. Please try again or call us.");
    }
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28"
      style={{ background: "oklch(0.956 0.015 67)" }}
      data-ocid="booking.section"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="font-sans text-sm font-medium text-teal tracking-widest uppercase mb-3">
            Get in Touch
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            Book Your Appointment
          </h2>
          <p className="mt-3 font-sans text-muted-foreground text-sm max-w-md mx-auto">
            Fill the form below and we will confirm your appointment. Or call us
            directly.
          </p>
          <a
            href="tel:9038834120"
            className="inline-flex items-center gap-2 mt-4 font-sans text-teal font-semibold text-lg hover:underline"
            data-ocid="booking.primary_button"
          >
            <Phone size={18} />
            9038834120
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-card rounded-2xl shadow-card border border-border p-8"
          data-ocid="booking.panel"
        >
          {submitted ? (
            <div
              className="flex flex-col items-center justify-center py-16 gap-4"
              data-ocid="booking.success_state"
            >
              <CheckCircle2 size={56} className="text-teal" />
              <h3 className="font-serif text-2xl font-bold text-foreground">
                Appointment Booked!
              </h3>
              <p className="font-sans text-sm text-muted-foreground text-center max-w-sm">
                Thank you! We have received your appointment request and will
                contact you shortly to confirm.
              </p>
              <Button
                variant="outline"
                onClick={() => setSubmitted(false)}
                className="mt-2 border-teal text-teal hover:bg-mint/30"
                data-ocid="booking.secondary_button"
              >
                Book Another Appointment
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="name"
                    className="font-sans text-xs font-semibold text-foreground uppercase tracking-wide"
                  >
                    Full Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={set("name")}
                    required
                    className="font-sans text-sm"
                    data-ocid="booking.input"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="phone"
                    className="font-sans text-xs font-semibold text-foreground uppercase tracking-wide"
                  >
                    Phone <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="10-digit mobile number"
                    value={form.phone}
                    onChange={set("phone")}
                    required
                    className="font-sans text-sm"
                    data-ocid="booking.input"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="email"
                    className="font-sans text-xs font-semibold text-foreground uppercase tracking-wide"
                  >
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={set("email")}
                    className="font-sans text-sm"
                    data-ocid="booking.input"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="font-sans text-xs font-semibold text-foreground uppercase tracking-wide">
                    Service <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={form.service}
                    onValueChange={(v) =>
                      setForm((prev) => ({ ...prev, service: v }))
                    }
                  >
                    <SelectTrigger
                      className="font-sans text-sm"
                      data-ocid="booking.select"
                    >
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((s) => (
                        <SelectItem
                          key={s}
                          value={s}
                          className="font-sans text-sm"
                        >
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="date"
                    className="font-sans text-xs font-semibold text-foreground uppercase tracking-wide"
                  >
                    Preferred Date <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    value={form.preferredDate}
                    onChange={set("preferredDate")}
                    min={new Date().toISOString().split("T")[0]}
                    required
                    className="font-sans text-sm"
                    data-ocid="booking.input"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="font-sans text-xs font-semibold text-foreground uppercase tracking-wide">
                    Preferred Time <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={form.preferredTime}
                    onValueChange={(v) =>
                      setForm((prev) => ({ ...prev, preferredTime: v }))
                    }
                  >
                    <SelectTrigger
                      className="font-sans text-sm"
                      data-ocid="booking.select"
                    >
                      <SelectValue placeholder="Select a time slot" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((t) => (
                        <SelectItem
                          key={t}
                          value={t}
                          className="font-sans text-sm"
                        >
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <Label
                    htmlFor="message"
                    className="font-sans text-xs font-semibold text-foreground uppercase tracking-wide"
                  >
                    Message / Concern
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Describe your skin or hair concern (optional)"
                    value={form.message}
                    onChange={set("message")}
                    rows={3}
                    className="font-sans text-sm resize-none"
                    data-ocid="booking.textarea"
                  />
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={isPending}
                className="w-full mt-6 bg-teal text-white hover:bg-teal/90 font-medium"
                data-ocid="booking.submit_button"
              >
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isPending ? "Booking..." : "Confirm Appointment"}
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
