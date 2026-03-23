import { Card, CardContent } from "@/components/ui/card";
import { BadgeDollarSign, Cpu, ShieldCheck, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: <ShieldCheck size={28} />,
    title: "Safe & Hygienic",
    description:
      "We maintain the highest standards of hygiene and safety in all our procedures and facilities.",
  },
  {
    icon: <Cpu size={28} />,
    title: "Modern Technology",
    description:
      "Cutting-edge equipment and the latest medical technology for precise, effective treatments.",
  },
  {
    icon: <BadgeDollarSign size={28} />,
    title: "Affordable Care",
    description:
      "Quality dermatological care at accessible prices, making expert treatment available to everyone.",
  },
  {
    icon: <TrendingUp size={28} />,
    title: "Result-Oriented",
    description:
      "Evidence-based protocols focused on delivering real, measurable results for every patient.",
  },
];

export default function WhyUsSection() {
  return (
    <section
      id="why-us"
      className="py-20 lg:py-28 bg-background"
      data-ocid="whyus.section"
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
            Our Promise
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            Why Choose Skinorita?
          </h2>
          <p className="mt-3 font-sans text-muted-foreground max-w-lg mx-auto text-sm leading-relaxed">
            Your trust is our priority. Here is what sets us apart as the
            region's leading skin and hair clinic.
          </p>
        </motion.div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          data-ocid="whyus.list"
        >
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              data-ocid={`whyus.item.${i + 1}`}
            >
              <Card className="h-full border-border shadow-card hover:shadow-md transition-all duration-300 hover:-translate-y-1 bg-card">
                <CardContent className="p-6">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-teal mb-4"
                    style={{ background: "oklch(0.895 0.04 162 / 0.4)" }}
                  >
                    {feature.icon}
                  </div>
                  <h3 className="font-sans font-bold text-base text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Contact Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6"
          style={{ background: "oklch(0.35 0.065 175)" }}
        >
          <div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
              Ready to Transform Your Skin?
            </h3>
            <p className="font-sans text-sm text-white/80 mt-1">
              New Barrackpur, Kolkata — Serving patients with care and precision
            </p>
          </div>
          <a
            href="tel:9038834120"
            className="flex-shrink-0 bg-white text-teal font-sans font-semibold text-sm px-6 py-3 rounded-xl hover:bg-mint transition-colors"
            data-ocid="whyus.primary_button"
          >
            📞 9038834120
          </a>
        </motion.div>
      </div>
    </section>
  );
}
