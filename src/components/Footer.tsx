import logoHorizontal from "@/assets/logo-horizontal.svg";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <img 
              src={logoHorizontal} 
              alt="WindShift" 
              className="h-8 mb-6 brightness-0 invert"
            />
            <p className="text-primary-foreground/80 mb-6 max-w-md">
              Full-scope diligence platform for decisive teams. From intake to IC -- one workspace for sourcing, analysis, and board-ready outputs.
            </p>
            <p className="text-sm text-primary-foreground/60">
              © 2025 WindShift. All rights reserved.
            </p>
          </div>

          {/* Platform Column */}
          <div>
            <h3 className="font-heading font-semibold mb-4">Platform</h3>
            <ul className="space-y-3">
              <li>
                <a href="/platform" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Platform Overview
                </a>
              </li>
              <li>
                <a href="/capabilities" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Capabilities
                </a>
              </li>
              <li>
                <a href="/customers" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Customers
                </a>
              </li>
              <li>
                <a href="/signin" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Start Demo
                </a>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="font-heading font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              <li>
                <a href="/about" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="/investors" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Investors
                </a>
              </li>
              <li>
                <a href="/contact" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="/security" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Security
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex gap-6 text-sm">
              <a href="/privacy" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="/terms" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                Terms of Service
              </a>
              <a href="/pricing" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                Pricing
              </a>
            </div>
            <div className="text-sm text-primary-foreground/60">
              Early Access
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
