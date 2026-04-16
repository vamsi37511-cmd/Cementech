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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.getAttribute("aria-label")]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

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

    alert("Submitted successfully!");
  };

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
            <h2 className="font-display text-2xl uppercase tracking-wide mb-5">
              Request Callback
            </h2>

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
              <Button className="rounded-none uppercase font-display font-bold tracking-wider px-7">
                Submit Request
              </Button>
            </form>
          </div>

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
