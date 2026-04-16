import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="py-36 bg-primary relative overflow-hidden">
      {/* Dot texture */}
      <div className="absolute inset-0 opacity-[0.08] bg-[radial-gradient(circle_at_center,_black_1px,_transparent_1px)] bg-[size:10px_10px]" />
      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(255,255,255,0.08),transparent)]" />

      <div className="container relative z-10 mx-auto px-4 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tighter text-background mb-6 leading-[0.9]"
        >
          Ready to<br />Take Control?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-xl text-background/80 mb-12 max-w-2xl mx-auto font-medium leading-relaxed"
        >
          Stop waiting on delivery tickets. Start pouring exactly what you need, exactly when you need it.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.28 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Button
              size="lg"
              className="rounded-none font-display text-lg font-bold uppercase tracking-wider h-14 px-12 bg-background text-primary hover:bg-background/90 border-2 border-background shadow-[0_0_30px_rgba(0,0,0,0.2)] hover:shadow-[0_0_40px_rgba(0,0,0,0.35)] transition-shadow duration-300"
            >
              Request ROI Review
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Button
              size="lg"
              variant="outline"
              className="rounded-none font-display text-lg font-bold uppercase tracking-wider h-14 px-12 border-2 border-background text-background hover:bg-background/15 transition-colors duration-300"
            >
              Search Inventory
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
