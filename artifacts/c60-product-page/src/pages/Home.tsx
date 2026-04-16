import { useEffect } from "react";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Features from "@/components/sections/Features";
import HowItWorks from "@/components/sections/HowItWorks";
import Comparison from "@/components/sections/Comparison";
import Specs from "@/components/sections/Specs";
import UseCases from "@/components/sections/UseCases";
import CTA from "@/components/sections/CTA";

export default function Home() {
  // Force dark mode on
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <main className="w-full">
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <Comparison />
      <Specs />
      <UseCases />
      <CTA />
    </main>
  );
}
