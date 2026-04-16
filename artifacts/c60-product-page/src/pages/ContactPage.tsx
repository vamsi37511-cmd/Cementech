"use client";

import { useState } from "react";
import CTA from "@/components/sections/CTA";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    details: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.getAttribute("aria-label")]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    await fetch(
      "https://docs.google.com/forms/d/e/1FAIpQLSdeCCuGB_NNhb4VQIsij6_zfdop5YYEXJevFZhHskMxDiUMiw/formResponse",
      {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          "entry.1917994086": formData["Full name"],
          "entry.1238961631": formData["Company email"],
          "entry.1790201176": formData["Phone number"],
          "entry.465532711": formData["Project details"],
        }),
      }
    );

    setSubmitted(true);
    setLoading(false);
  };

  return (
    <main className="pt-24 md:pt-28">
      <section className="container mx-auto px-4 md:px-8 py-10 md:py-16">
        <h1 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tight">
          Contact <span className="text-gradient">Sales</span>
        </h1>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="border border-border bg-card p-6 md:p-8">
            <h2 className="font-display text-2xl uppercase tracking-wide mb-5">
              Request Callback
            </h2>

            {submitted ? (
              // ✅ THANK YOU UI
              <div className="text-center py-10">
                <h3 className="text-2xl font-bold mb-2">✅ Request Sent!</h3>
                <p className="text-muted-foreground mb-4">
                  Thanks! Our team will contact you soon.
                </p>

                <Button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      details: "",
                    });
                  }}
                >
                  Send Another Request
                </Button>
              </div>
            ) : (
              // ✅ ORIGINAL FORM (UNCHANGED UI)
              <form className="space-y-4" onSubmit={handleSubmit}>
                <input
                  className="w-full bg-background border border-border px-4 py-3 text-sm"
                  placeholder="Full name"
                  aria-label="Full name"
                  onChange={handleChange}
                />
                <input
                  className="w-full bg-background border border-border px-4 py-3 text-sm"
                  placeholder="Company email"
                  aria-label="Company email"
                  onChange={handleChange}
                />
                <input
                  className="w-full bg-background border border-border px-4 py-3 text-sm"
                  placeholder="Phone number"
                  aria-label="Phone number"
                  onChange={handleChange}
                />
                <textarea
                  className="w-full bg-background border border-border px-4 py-3 text-sm min-h-28"
                  placeholder="Tell us about your project volume and timeline."
                  aria-label="Project details"
                  onChange={handleChange}
                />

                <Button
                  type="submit"
                  className="rounded-none uppercase font-display font-bold tracking-wider px-7"
                  disabled={loading}
                >
                  {loading ? "Submitting..." : "Submit Request"}
                </Button>
              </form>
            )}
          </div>

          {/* RIGHT SIDE (UNCHANGED) */}
          <div className="border border-border bg-card p-6 md:p-8">
            <h2 className="font-display text-2xl uppercase tracking-wide mb-5">
              Direct Contact
            </h2>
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
