import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Doctor", href: "#doctor" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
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
      d="M12 20 C12 20 15 17 20 17 C25 17 28 20 28 20"
      stroke="oklch(0.35 0.065 175)"
      strokeWidth="1.2"
      strokeLinecap="round"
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

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-sm shadow-card" : "bg-white/90"
      }`}
      data-ocid="nav.panel"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleNav("#home")}
            className="flex items-center gap-3 group"
            data-ocid="nav.link"
          >
            <div className="w-10 h-10 flex-shrink-0">
              <LogoSvg />
            </div>
            <div className="leading-tight">
              <div className="font-serif font-bold text-lg text-teal tracking-wide">
                SKINORITA
              </div>
              <div className="text-[9px] font-sans text-muted-foreground tracking-widest uppercase">
                Skin Hair &amp; Cosmetology
              </div>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav
            className="hidden lg:flex items-center gap-6"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="text-sm font-sans font-medium text-foreground hover:text-teal transition-colors"
                data-ocid="nav.link"
              >
                {link.label}
              </button>
            ))}
            <Button
              onClick={() => handleNav("#contact")}
              className="bg-mint text-foreground hover:bg-mint/80 font-medium text-sm px-5 border-0 shadow-none"
              data-ocid="nav.primary_button"
            >
              Book Appointment
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-md text-foreground hover:text-teal"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-border"
          >
            <div className="px-4 py-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className="text-left text-sm font-medium text-foreground hover:text-teal transition-colors py-2"
                  data-ocid="nav.link"
                >
                  {link.label}
                </button>
              ))}
              <Button
                onClick={() => handleNav("#contact")}
                className="bg-mint text-foreground hover:bg-mint/80 mt-2"
                data-ocid="nav.primary_button"
              >
                Book Appointment
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
