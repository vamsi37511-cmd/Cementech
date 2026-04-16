import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-8">

        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-16 mb-16 pb-16 border-b border-border">

          {/* Brand block */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary transform -skew-x-12 flex items-center justify-center">
                <span className="font-display font-bold text-background text-xl">C</span>
              </div>
              <span className="font-display font-bold text-2xl tracking-wider">CEMENTECH</span>
            </div>
            <p className="text-muted-foreground max-w-sm leading-relaxed mb-8">
              The world leader in volumetric concrete mixing technology. Empowering contractors to take control of their concrete supply.
            </p>
            {/* Divider */}
            <div className="w-12 h-px bg-primary/40" />
          </div>

          {/* Headquarters */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-widest text-primary mb-5">
              Headquarters
            </h4>
            <address className="text-muted-foreground not-italic space-y-1.5 text-sm leading-relaxed">
              <p>1700 N. 14th St.</p>
              <p>Indianola, IA 50125</p>
            </address>
            <div className="mt-5 pt-5 border-t border-border/60">
              <a
                href="tel:18002472464"
                className="font-display font-bold text-base text-primary hover:text-primary/80 transition-colors duration-300 tracking-wider"
              >
                1-800-247-2464
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-widest text-primary mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "Features", href: "/features" },
                { label: "Analytics", href: "/analytics" },
                { label: "Contact Sales", href: "/contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-300 uppercase tracking-wider text-sm font-medium group flex items-center gap-2"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-primary transition-all duration-300 ease-in-out" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p className="uppercase tracking-widest">
            &copy; {new Date().getFullYear()} CemenTech Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-primary transition-colors duration-300 uppercase tracking-wider">Privacy Policy</a>
            <div className="w-px h-3 bg-border" />
            <a href="#" className="hover:text-primary transition-colors duration-300 uppercase tracking-wider">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
