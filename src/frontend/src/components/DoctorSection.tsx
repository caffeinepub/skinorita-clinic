import { Badge } from "@/components/ui/badge";
import { Award, Heart, Sparkles } from "lucide-react";
import { motion } from "motion/react";

const specialties = [
  "Acne & Pigmentation",
  "Laser Treatments",
  "Hair Restoration",
  "Chemical Peels",
  "Anti-Aging",
  "Skin Rejuvenation",
];

export default function DoctorSection() {
  return (
    <section
      id="doctor"
      className="py-20 lg:py-28"
      style={{ background: "oklch(0.956 0.015 67)" }}
      data-ocid="doctor.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="font-sans text-sm font-medium text-teal tracking-widest uppercase mb-3">
            Expert Care
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            Doctor Profile
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Doctor Image */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div
                className="absolute -inset-3 rounded-2xl"
                style={{ background: "oklch(0.921 0.025 67)" }}
              />
              <img
                src="/assets/generated/doctor-subhankar.dim_400x500.jpg"
                alt="Dr. Subhankar Dhar - Skin Care Expert at Skinorita Clinic"
                className="relative w-64 sm:w-72 h-80 sm:h-96 object-cover rounded-2xl shadow-card border-2 border-white"
                loading="lazy"
              />
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-teal text-white rounded-full px-4 py-1.5 text-xs font-sans font-semibold whitespace-nowrap shadow-card">
                Experienced Skin Care Expert
              </div>
            </div>
          </motion.div>

          {/* Doctor Info */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-2">
              Meet Dr. Subhankar Dhar
            </h3>
            <p className="font-sans text-sm text-teal font-medium tracking-wide uppercase mb-4">
              Experienced Skin Care Expert · Cosmetologist
            </p>

            <p className="font-sans text-sm text-muted-foreground leading-relaxed mb-4">
              Dr. Subhankar Dhar is a highly experienced skin care expert and
              cosmetologist based in New Barrackpur, Kolkata. With extensive
              knowledge in dermatology and cosmetic procedures, he is dedicated
              to providing safe, effective, and result-oriented treatments.
            </p>
            <p className="font-sans text-sm text-muted-foreground leading-relaxed mb-6">
              His philosophy centers on using modern technology while ensuring
              each patient receives a personalized treatment plan tailored to
              their unique skin and hair needs. Every consultation is conducted
              with the utmost care, professionalism, and compassion.
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {specialties.map((s) => (
                <Badge
                  key={s}
                  variant="outline"
                  className="font-sans text-xs font-medium border-teal/40 text-teal bg-mint/30 hover:bg-mint/50"
                >
                  {s}
                </Badge>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: <Sparkles size={20} />, label: "Skin Care Expert" },
                { icon: <Award size={20} />, label: "Certified Cosmetologist" },
                { icon: <Heart size={20} />, label: "Patient First" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/70 border border-border text-center"
                >
                  <div className="text-teal">{item.icon}</div>
                  <div className="font-sans text-xs text-foreground font-medium leading-tight">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
