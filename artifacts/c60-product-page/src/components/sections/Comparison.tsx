import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const comparisons = [
  { feature: "On-Site Mixing", drum: false, c60: true },
  { feature: "No Wasted Material", drum: false, c60: true },
  { feature: "Continuous Pour Capability", drum: false, c60: true },
  { feature: "Multi-Mix Designs per Trip", drum: false, c60: true },
  { feature: "Exact Water/Cement Ratio Control", drum: false, c60: true },
  { feature: "No Hot Loads", drum: false, c60: true },
  { feature: "Requires Batch Plant Access", drum: true, c60: false },
  { feature: "Time Sensitive Delivery (90 mins)", drum: true, c60: false },
];

export default function Comparison() {
  return (
    <section className="py-28 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="text-center mb-20 max-w-3xl mx-auto"
        >
          <h2 className="text-5xl md:text-6xl font-display font-bold uppercase tracking-tight mb-5">
            Defy the <span className="text-gradient">Status Quo.</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Traditional drum mixers are constrained by time, distance, and plant availability. The C60 eliminates every bottleneck.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeInOut", delay: 0.08 }}
          className="max-w-4xl mx-auto border border-border bg-card overflow-hidden"
        >
          {/* Header */}
          <div className="grid grid-cols-[1fr_150px_160px] bg-background/60 border-b border-border">
            <div className="p-6 font-display text-lg font-bold uppercase tracking-wider">Capability</div>
            <div className="p-6 text-center font-display text-lg font-bold uppercase tracking-wider text-muted-foreground border-l border-border">
              Drum Mixer
            </div>
            <div className="p-6 text-center font-display text-lg font-bold uppercase tracking-wider text-primary border-l border-border bg-primary/5 relative">
              CemenTech C60
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            </div>
          </div>

          {/* Rows */}
          {comparisons.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.35, ease: "easeInOut" }}
              className="grid grid-cols-[1fr_150px_160px] border-b border-border last:border-0 group transition-colors duration-300 hover:bg-primary/[0.04]"
            >
              <div className="p-5 font-medium text-sm md:text-base group-hover:text-foreground transition-colors duration-300">{item.feature}</div>

              <div className="p-5 flex justify-center items-center border-l border-border">
                {item.drum ? (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 + 0.15, duration: 0.3, ease: "easeInOut" }}
                  >
                    <Check className="text-muted-foreground w-5 h-5" />
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 + 0.15, duration: 0.3, ease: "easeInOut" }}
                  >
                    <X className="text-destructive/40 w-5 h-5" />
                  </motion.div>
                )}
              </div>

              <div className="p-5 flex justify-center items-center border-l border-border bg-primary/[0.04] group-hover:bg-primary/[0.09] transition-colors duration-300">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 + 0.22, type: "spring", stiffness: 280, damping: 20 }}
                >
                  {item.c60 ? (
                    <div className="w-6 h-6 rounded-full bg-primary/15 border border-primary/50 flex items-center justify-center group-hover:bg-primary/25 group-hover:border-primary/70 transition-all duration-300">
                      <Check className="text-primary w-4 h-4" />
                    </div>
                  ) : (
                    <X className="text-muted-foreground/40 w-5 h-5" />
                  )}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
