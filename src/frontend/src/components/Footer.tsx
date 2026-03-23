import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { SiFacebook, SiGoogle, SiInstagram } from "react-icons/si";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Services", href: "#services" },
  { label: "Doctor Profile", href: "#doctor" },
  { label: "Why Choose Us", href: "#why-us" },
  { label: "Book Appointment", href: "#contact" },
];

const LogoSvg = () => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Skinorita logo"
  >
    <circle
      cx="20"
      cy="20"
      r="19"
      stroke="oklch(0.35 0.065 175)"
      strokeWidth="1.5"
    />
    <path
      d="M20 8 C20 8 14 14 14 20 C14 24 16.5 27 20 27 C23.5 27 26 24 26 20 C26 14 20 8 20 8Z"
      fill="oklch(0.35 0.065 175)"
      opacity="0.85"
    />
    <path
      d="M20 12 C20 12 17 16 17 20 C17 22.2 18.3 24 20 24 C21.7 24 23 22.2 23 20 C23 16 20 12 20 12Z"
      fill="white"
      opacity="0.7"
    />
    <path
      d="M20 27 L20 33"
      stroke="oklch(0.35 0.065 175)"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M17 30 L23 30"
      stroke="oklch(0.35 0.065 175)"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

export default function Footer() {
  const year = new Date().getFullYear();
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="pt-16 pb-0"
      style={{ background: "oklch(0.921 0.025 67)" }}
      data-ocid="footer.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 pb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 flex-shrink-0">
                <LogoSvg />
              </div>
              <div>
                <div className="font-serif font-bold text-base text-teal tracking-wide">
                  SKINORITA
                </div>
                <div className="text-[9px] font-sans text-muted-foreground tracking-widest uppercase">
                  Skin Hair &amp; Cosmetology
                </div>
              </div>
            </div>
            <p className="font-sans text-xs text-muted-foreground leading-relaxed max-w-xs mb-5">
              A trusted destination for advanced skin and hair treatments in New
              Barrackpur, Kolkata. Glow with confidence, not filters.
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-teal hover:bg-mint transition-colors"
                aria-label="Facebook"
                data-ocid="footer.link"
              >
                <SiFacebook size={14} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-teal hover:bg-mint transition-colors"
                aria-label="Instagram"
                data-ocid="footer.link"
              >
                <SiInstagram size={14} />
              </a>
              <a
                href="https://google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-teal hover:bg-mint transition-colors"
                aria-label="Google"
                data-ocid="footer.link"
              >
                <SiGoogle size={14} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sans font-bold text-sm text-foreground uppercase tracking-widest mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.href)}
                    className="font-sans text-xs text-muted-foreground hover:text-teal transition-colors"
                    data-ocid="footer.link"
                  >
                    → {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-sans font-bold text-sm text-foreground uppercase tracking-widest mb-4">
              Contact Info
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin size={14} className="text-teal mt-0.5 flex-shrink-0" />
                <span className="font-sans text-xs text-muted-foreground leading-relaxed">
                  New Barrackpur, Kolkata,
                  <br />
                  West Bengal, India
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={14} className="text-teal flex-shrink-0" />
                <a
                  href="tel:9038834120"
                  className="font-sans text-xs text-muted-foreground hover:text-teal transition-colors"
                  data-ocid="footer.link"
                >
                  9038834120
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={14} className="text-teal flex-shrink-0" />
                <a
                  href="mailto:info@skinorita.com"
                  className="font-sans text-xs text-muted-foreground hover:text-teal transition-colors"
                  data-ocid="footer.link"
                >
                  info@skinorita.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock size={14} className="text-teal mt-0.5 flex-shrink-0" />
                <span className="font-sans text-xs text-muted-foreground leading-relaxed">
                  Mon – Sat: 10:00 AM – 8:00 PM
                  <br />
                  Sunday: By Appointment
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="border-t border-border py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-sans text-xs text-muted-foreground">
            © {year} Skinorita Clinic. All rights reserved.
          </p>
          <p className="font-sans text-xs text-muted-foreground">
            Built with ❤️ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
