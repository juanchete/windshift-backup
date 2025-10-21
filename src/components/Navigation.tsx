import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "./MagneticButton";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import windshiftWordmark from "@/assets/windshift-wordmark-white.png";

const navLinks = [
  { label: "Platform", href: "/platform" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Customers", href: "/customers" },
  { label: "About", href: "/about" },
  { label: "Investors", href: "/investors" },
  { label: "Contact", href: "/contact" },
];

export const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Optional Promo Bar */}
      <div className="bg-secondary text-secondary-foreground py-2 px-4 text-center text-sm font-medium">
        Early Access is live — start the demo today
      </div>

      {/* Main Navigation */}
      <nav className="sticky top-0 z-50 bg-primary backdrop-blur-sm border-b border-neutral/20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <img src={windshiftWordmark} alt="WindShift" className="h-8" />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-sm font-medium transition-colors hover:text-accent ${
                    isActive(link.href)
                      ? "text-accent"
                      : "text-white/90"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop CTAs */}
            <div className="hidden md:flex items-center gap-4">
              <Link
                to="/signin"
                className="text-sm font-medium text-white/90 hover:text-accent transition-colors"
              >
                Sign in
              </Link>
              <a href="https://windshift-landing.vercel.app/" target="_blank" rel="noopener noreferrer">
                <MagneticButton
                  size="sm"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                  magneticStrength={0.3}
                >
                  Try It
                </MagneticButton>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-white/90"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden border-t border-neutral/20 overflow-hidden bg-primary"
            >
              <div className="container mx-auto px-4 py-4 space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block py-2 text-sm font-medium transition-colors ${
                      isActive(link.href)
                        ? "text-accent"
                        : "text-white/90 hover:text-accent"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-4 space-y-3">
                  <Link
                    to="/signin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-sm font-medium text-white/90 hover:text-accent transition-colors"
                  >
                    Sign in
                  </Link>
                  <a href="https://windshift-landing.vercel.app/" target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full bg-neutral hover:bg-neutral/90 text-primary font-semibold">
                      Try It
                    </Button>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};
