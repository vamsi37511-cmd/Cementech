import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const links = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Analytics", href: "/analytics" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled
          ? "bg-background/85 backdrop-blur-lg border-b border-border/60 py-3 shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary transform -skew-x-12 flex items-center justify-center">
            <span className="font-display font-bold text-background text-xl">C</span>
          </div>
          <span className="font-display font-bold text-2xl tracking-wider">CEMENTECH</span>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => {
            const isActive = location === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm font-medium transition-colors uppercase tracking-widest group ${
                  isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-px bg-primary transition-all duration-300 ${
                  isActive ? "w-full" : "w-0 group-hover:w-full"
                }`} />
              </Link>
            );
          })}
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
            <Button
              variant="default"
              className="rounded-none font-display font-bold uppercase tracking-wider text-md bg-primary hover:bg-primary/90 text-primary-foreground h-11 px-7 shadow-[0_0_14px_rgba(255,90,0,0.25)] hover:shadow-[0_0_22px_rgba(255,90,0,0.45)] transition-shadow duration-300"
            >
              Request ROI Review
            </Button>
          </motion.div>
        </nav>

        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild>
            <button className="md:hidden text-foreground" aria-label="Open navigation menu">
              <Menu size={24} />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[82%] sm:max-w-sm border-border bg-card p-6">
            <SheetHeader className="text-left">
              <SheetTitle className="font-display text-2xl uppercase tracking-wider">Menu</SheetTitle>
              <SheetDescription>Navigate across pages and sections.</SheetDescription>
            </SheetHeader>
            <nav className="mt-8 flex flex-col gap-2">
              {links.map((link) => {
                const isActive = location === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`border px-4 py-3 text-lg font-display font-bold uppercase tracking-wider transition-colors ${
                      isActive
                        ? "border-primary bg-primary/10 text-foreground"
                        : "border-border text-muted-foreground hover:border-primary/60 hover:text-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
            <Button
              variant="default"
              className="mt-8 rounded-none font-display font-bold uppercase tracking-wider bg-primary text-primary-foreground"
            >
              Request ROI Review
            </Button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute right-4 top-4 text-muted-foreground"
              aria-label="Close navigation menu"
            >
              <X size={18} />
            </button>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
