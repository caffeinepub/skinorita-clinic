import { Card, CardContent } from "@/components/ui/card";
import { motion } from "motion/react";

const services = [
  {
    icon: "✨",
    title: "Acne Treatment",
    description:
      "Advanced solutions for acne, breakouts, and post-acne scarring using medical-grade protocols.",
  },
  {
    icon: "🌿",
    title: "Pigmentation",
    description:
      "Targeted treatments for dark spots, melasma, uneven skin tone and hyperpigmentation.",
  },
  {
    icon: "💆",
    title: "Hair Fall Treatment",
    description:
      "Effective therapies for hair thinning, alopecia, and scalp conditions to restore hair growth.",
  },
  {
    icon: "⏳",
    title: "Anti-Aging",
    description:
      "Modern anti-aging procedures to reduce wrinkles, fine lines and restore youthful radiance.",
  },
  {
    icon: "🧪",
    title: "Chemical Peels",
    description:
      "Professional chemical peel treatments for skin renewal, texture improvement, and glow.",
  },
  {
    icon: "🔬",
    title: "Laser Treatment",
    description:
      "State-of-the-art laser therapies for hair removal, skin resurfacing, and rejuvenation.",
  },
  {
    icon: "🌸",
    title: "Skin Rejuvenation",
    description:
      "Comprehensive skin revitalization treatments to restore elasticity, hydration and brightness.",
  },
  {
    icon: "🌱",
    title: "Scalp Care",
    description:
      "Specialized scalp treatments addressing dandruff, scalp conditions, and follicle health.",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="py-20 lg:py-28 bg-background"
      data-ocid="services.section"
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
            What We Offer
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            Our Services
          </h2>
          <p className="mt-3 font-sans text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed">
            Comprehensive skin and hair care solutions using the latest
            technology and evidence-based treatments.
          </p>
        </motion.div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          data-ocid="services.list"
        >
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              data-ocid={`services.item.${i + 1}`}
            >
              <Card className="h-full border-border shadow-card hover:shadow-md transition-shadow duration-300 bg-card group cursor-default">
                <CardContent className="p-6">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300"
                    style={{ background: "oklch(0.91 0.03 32)" }}
                  >
                    {service.icon}
                  </div>
                  <h3 className="font-sans font-bold text-base text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
