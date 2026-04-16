import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroImg from "@assets/C-Series_06-768x510_1776176053684.jpg";
import TechVisual from "@/components/TechVisual";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section ref={ref} className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden">
      {/* Background Image with parallax */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
        <motion.div
          style={{ scale: imgScale, y: imgY }}
          className="w-full h-full origin-center"
        >
          <img
            src={heroImg}
            alt="C60 Volumetric Concrete Mixer on forest highway"
            loading="eager"
            className="w-full h-full object-cover object-center opacity-40"
          />
        </motion.div>
      </div>

      {/* Technical visual — right side, desktop only */}
      <div className="absolute right-0 top-0 bottom-0 w-[55%] z-10 hidden lg:flex items-center justify-center pointer-events-none">
        <TechVisual />
      </div>

      {/* Content */}
      <motion.div
        style={{ y: contentY }}
        className="container relative z-20 mx-auto px-4 md:px-8"
      >
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="inline-flex items-center gap-2 border border-primary/40 bg-primary/10 px-3 py-1 mb-8">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-primary font-mono text-xs uppercase tracking-widest font-bold">Volumetric Technology</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25 }}
            className="text-7xl md:text-[100px] font-display font-bold leading-[0.88] tracking-tighter mb-8 uppercase"
          >
            Command <br />
            <span className="text-gradient">Every Pour.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-lg leading-relaxed"
          >
            The world's best-selling fully-automated volumetric concrete mixer. Batch, mix, pour, and track fresh concrete on-site with a single button press.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Button
                size="lg"
                className="rounded-none font-display text-lg font-bold uppercase tracking-wider h-14 px-10 bg-primary hover:bg-primary/90 text-primary-foreground border border-primary shadow-[0_0_20px_rgba(255,90,0,0.3)] hover:shadow-[0_0_36px_rgba(255,90,0,0.6)] transition-shadow duration-300"
              >
                Request ROI Review
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Button
                size="lg"
                variant="outline"
                className="rounded-none font-display text-lg font-bold uppercase tracking-wider h-14 px-10 border-border hover:border-primary/60 hover:bg-primary/5 transition-all duration-300"
              >
                Search Inventory
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Decorative HUD */}
      <div className="absolute bottom-0 right-0 p-8 hidden md:flex items-end gap-12 z-20 opacity-40">
        <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest flex flex-col gap-1">
          <span>Sys_Status: Online</span>
          <span>Mix_Profile: Active</span>
        </div>
        <div className="w-px h-16 bg-border" />
        <div className="font-display text-4xl font-bold text-muted-foreground">C60</div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-primary to-transparent"
        />
      </motion.div>
    </section>
  );
}
