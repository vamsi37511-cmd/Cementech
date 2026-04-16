import CTA from "@/components/sections/CTA";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <main className="pt-24 md:pt-28">
      <section className="container mx-auto px-4 md:px-8 py-10 md:py-16">
        <h1 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tight">
          Contact <span className="text-gradient">Sales</span>
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground text-lg leading-relaxed">
          Share your job-site needs and our team will map the best C60 configuration for your crew.
        </p>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="border border-border bg-card p-6 md:p-8">
            <h2 className="font-display text-2xl uppercase tracking-wide mb-5">Request Callback</h2>
            <form className="space-y-4">
              <input
                className="w-full bg-background border border-border px-4 py-3 text-sm"
                placeholder="Full name"
                aria-label="Full name"
              />
              <input
                className="w-full bg-background border border-border px-4 py-3 text-sm"
                placeholder="Company email"
                aria-label="Company email"
              />
              <input
                className="w-full bg-background border border-border px-4 py-3 text-sm"
                placeholder="Phone number"
                aria-label="Phone number"
              />
              <textarea
                className="w-full bg-background border border-border px-4 py-3 text-sm min-h-28"
                placeholder="Tell us about your project volume and timeline."
                aria-label="Project details"
              />
              <Button className="rounded-none uppercase font-display font-bold tracking-wider px-7">
                Submit Request
              </Button>
            </form>
          </div>

          <div className="border border-border bg-card p-6 md:p-8">
            <h2 className="font-display text-2xl uppercase tracking-wide mb-5">Direct Contact</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Prefer to speak now? Our support team can walk through inventory and financing options.
            </p>
            <div className="space-y-2 text-sm uppercase tracking-wider">
              <p>Phone: 1-800-247-2464</p>
              <p>Location: Indianola, IA</p>
              <p>Hours: Mon-Fri 8:00AM - 5:00PM CST</p>
            </div>
          </div>
        </div>
      </section>
      <CTA />
    </main>
  );
}
