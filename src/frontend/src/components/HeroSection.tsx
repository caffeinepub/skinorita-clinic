import { Button } from "@/components/ui/button";
import { DollarSign, Shield, Sparkles } from "lucide-react";
import { motion } from "motion/react";

const badges = [
  { icon: <Shield size={14} />, label: "Expert Care" },
  { icon: <Sparkles size={14} />, label: "Modern Technology" },
  { icon: <DollarSign size={14} />, label: "Affordable" },
];

export default function HeroSection() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-20 overflow-hidden"
      style={{ background: "oklch(0.976 0.003 85)" }}
      data-ocid="hero.section"
    >
      {/* Background clinic image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "url('/assets/generated/clinic-interior.dim_800x500.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center right",
          opacity: 0.12,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-80px)] flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full py-16">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="order-2 lg:order-1"
          >
            <div className="flex flex-wrap gap-2 mb-6">
              {badges.map((b) => (
                <span
                  key={b.label}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-blush text-foreground border border-border"
                >
                  {b.icon}
                  {b.label}
                </span>
              ))}
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-4">
              Glow with <span className="text-teal italic">Confidence,</span>
              <br />
              Not Filters
            </h1>
            <p className="font-sans text-base sm:text-lg text-muted-foreground mb-8 max-w-md leading-relaxed">
              Advanced Skin &amp; Hair Treatments by Dr. Subhankar Dhar at
              Skinorita Clinic, New Barrackpur.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                onClick={() => scrollTo("#services")}
                className="bg-teal text-white hover:bg-teal/90 font-medium px-8"
                data-ocid="hero.primary_button"
              >
                Our Services
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollTo("#contact")}
                className="border-foreground text-foreground hover:bg-muted font-medium px-8"
                data-ocid="hero.secondary_button"
              >
                Book Consultation
              </Button>
            </div>

            <div className="mt-10 flex items-center gap-6">
              <div className="text-center">
                <div className="font-serif text-3xl font-bold text-teal">
                  500+
                </div>
                <div className="text-xs text-muted-foreground font-sans mt-0.5">
                  Happy Patients
                </div>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="text-center">
                <div className="font-serif text-3xl font-bold text-teal">
                  8+
                </div>
                <div className="text-xs text-muted-foreground font-sans mt-0.5">
                  Treatments
                </div>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="text-center">
                <div className="font-serif text-3xl font-bold text-teal">
                  5★
                </div>
                <div className="text-xs text-muted-foreground font-sans mt-0.5">
                  Patient Rating
                </div>
              </div>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div
                className="absolute -inset-4 rounded-2xl opacity-30"
                style={{ background: "oklch(0.921 0.025 67)" }}
              />
              <img
                src="/assets/generated/hero-model.dim_600x700.jpg"
                alt="Patient with glowing healthy skin at Skinorita Clinic"
                className="relative w-72 sm:w-80 lg:w-96 h-[420px] sm:h-[480px] lg:h-[560px] object-cover rounded-2xl shadow-card"
                loading="eager"
              />
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-3 shadow-card border border-border">
                <div className="font-sans text-xs font-semibold text-teal">
                  📍 New Barrackpur, Kolkata
                </div>
                <div className="font-sans text-xs text-muted-foreground">
                  Trusted Skin &amp; Hair Clinic
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
