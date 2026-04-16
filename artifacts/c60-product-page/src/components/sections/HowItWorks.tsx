import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Load Materials",
    description: "Sand, stone, cement, and water are loaded into separate compartments at the yard. Materials remain dry and unmixed during transit.",
    bars: [
      { label: "Cement", color: "bg-primary", value: 100 },
      { label: "Aggregate", color: "bg-orange-300", value: 85 },
      { label: "Water", color: "bg-sky-400", value: 70 },
    ],
  },
  {
    number: "02",
    title: "Select Mix Design",
    description: "Arrive at the site and select the pre-programmed mix design. The system automatically calibrates gates and valves in seconds.",
    bars: [
      { label: "Strength", color: "bg-primary", value: 90 },
      { label: "Slump", color: "bg-orange-300", value: 60 },
      { label: "Ratio", color: "bg-sky-400", value: 75 },
    ],
  },
  {
    number: "03",
    title: "Continuous Pour",
    description: "Materials are metered into the mixing auger. Concrete is produced continuously on demand — exact amounts, zero waste.",
    bars: [
      { label: "Output", color: "bg-primary", value: 100 },
      { label: "Quality", color: "bg-orange-300", value: 100 },
      { label: "Efficiency", color: "bg-sky-400", value: 95 },
    ],
  },
];

function SystemPanel({ step }: { step: typeof steps[0] }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1200);
    return () => clearInterval(id);
  }, []);

  return (
    <div ref={ref} className="w-full h-full bg-background border border-primary/20 p-8 flex flex-col gap-6 relative overflow-hidden">
      {/* grid bg */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* Header row */}
      <div className="flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="font-mono text-xs text-primary uppercase tracking-widest">System Active</span>
        </div>
        <span className="font-mono text-xs text-muted-foreground">MIX-{String(tick % 99 + 1).padStart(3, "0")}</span>
      </div>

      <div className="w-full h-px bg-border z-10" />

      {/* Animated bars */}
      <div className="flex flex-col gap-5 z-10 flex-1 justify-center">
        {step.bars.map((bar, i) => (
          <div key={bar.label}>
            <div className="flex justify-between font-mono text-xs uppercase tracking-widest mb-2">
              <span className="text-muted-foreground">{bar.label}</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={`${bar.label}-${isInView}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-foreground"
                >
                  {bar.value}%
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="w-full h-2 bg-border/60 relative overflow-hidden">
              <motion.div
                className={`absolute inset-y-0 left-0 ${bar.color}`}
                initial={{ width: "0%" }}
                animate={isInView ? { width: `${bar.value}%` } : { width: "0%" }}
                transition={{ duration: 1.1, delay: i * 0.18, ease: "easeOut" }}
              />
              {/* shimmer */}
              <motion.div
                className="absolute inset-y-0 w-8 bg-white/20"
                animate={isInView ? { x: [-32, 300] } : { x: -32 }}
                transition={{ duration: 1.4, delay: i * 0.18 + 0.5, ease: "easeInOut" }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="w-full h-px bg-border z-10" />

      {/* Status row */}
      <div className="flex justify-between font-mono text-xs text-muted-foreground uppercase tracking-widest z-10">
        <span>Rate: 60 yd³/hr</span>
        <motion.span
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
          className="text-primary"
        >
          Mixing...
        </motion.span>
      </div>

      {/* Corner glow */}
      <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
    </div>
  );
}

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="py-28 bg-card border-y border-border">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-start">

          {/* Left: text steps */}
          <div className="lg:w-1/2 w-full lg:sticky lg:top-28">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <h2 className="text-5xl md:text-6xl font-display font-bold uppercase tracking-tight mb-5">
                Control the <br /><span className="text-gradient">Formula.</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-14 max-w-xl leading-relaxed">
                Unlike traditional drum mixers that begin hydrating at the plant, the C60 carries raw materials to the site and mixes them continuously in the auger.
              </p>
            </motion.div>

            <div className="space-y-8">
              {steps.map((step, index) => (
                <motion.button
                  key={index}
                  onClick={() => setActiveStep(index)}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4, ease: "easeInOut" }}
                  className={`relative flex gap-6 w-full text-left transition-all duration-300 group ${
                    activeStep === index ? "opacity-100" : "opacity-50 hover:opacity-75"
                  }`}
                >
                  {index !== steps.length - 1 && (
                    <div className="absolute left-5 top-12 bottom-[-32px] w-px bg-border z-0" />
                  )}
                  <div
                    className={`w-10 h-10 shrink-0 flex items-center justify-center font-mono font-bold text-sm z-10 border-2 transition-all duration-300 ${
                      activeStep === index
                        ? "border-primary text-primary bg-background shadow-[0_0_12px_rgba(255,90,0,0.35)]"
                        : "border-border text-muted-foreground bg-background"
                    }`}
                  >
                    {step.number}
                  </div>
                  <div className="pt-1">
                    <h3 className={`font-display text-lg font-bold uppercase tracking-wider mb-1 transition-colors duration-300 ${
                      activeStep === index ? "text-foreground" : "text-muted-foreground"
                    }`}>
                      {step.title}
                    </h3>
                    <AnimatePresence>
                      {activeStep === index && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="text-muted-foreground text-sm leading-relaxed overflow-hidden"
                        >
                          {step.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Right: animated panel */}
          <div className="lg:w-1/2 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square border border-border"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-0"
                >
                  <SystemPanel step={steps[activeStep]} />
                </motion.div>
              </AnimatePresence>
            </motion.div>
            {/* Step dots */}
            <div className="flex justify-center gap-3 mt-4">
              {steps.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveStep(i)}
                  className={`transition-all duration-300 ${
                    activeStep === i ? "w-8 h-1 bg-primary" : "w-4 h-1 bg-border"
                  }`}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
