import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Zap, Settings, Truck, Droplets } from "lucide-react";

const features = [
  {
    title: "On-Demand Mixing",
    description: "Never waste concrete again. Mix exactly what you need, when you need it, directly on the job site.",
    icon: Droplets,
  },
  {
    title: "One-Button Operation",
    description: "Fully automated system allows for single-operator control. Start, stop, and adjust from a unified command center.",
    icon: Zap,
  },
  {
    title: "Electronic Mix Designs",
    description: "Pre-program and store exact mix specifications to guarantee strength, slump, and consistency every time.",
    icon: Settings,
  },
  {
    title: "Real-Time Adjustments",
    description: "Adjust water and admixture ratios instantly based on environmental conditions and slump requirements.",
    icon: CheckCircle2,
  },
  {
    title: "Extreme Location Ready",
    description: "Built for the most demanding environments where traditional drum mixers fail to deliver fresh concrete.",
    icon: Truck,
  },
  {
    title: "DOT Certified Quality",
    description: "Meets or exceeds all Department of Transportation requirements for structural concrete applications.",
    icon: ShieldCheck,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Features() {
  return (
    <section id="features" className="py-28 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: [0.42, 0, 0.58, 1] }}
          className="max-w-3xl mx-auto text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-display font-bold uppercase tracking-tight mb-5">
            Industrial <span className="text-gradient">Precision.</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            The C60 replaces unpredictable delivery logistics with total on-site control. Engineered to reduce waste, increase efficiency, and deliver the exact mix design every time.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.3, ease: [0.42, 0, 0.58, 1] } }}
                transition={{ duration: 0.4 }}
                className="group relative bg-card border border-border hover:border-primary/60 transition-all duration-300 p-8 overflow-hidden cursor-default"
                style={{
                  boxShadow: undefined,
                }}
              >
                {/* Hover glow overlay */}
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/[0.05] transition-colors duration-300" />
                {/* Bottom border accent */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-primary/0 group-hover:bg-primary/50 transition-all duration-300" />
                {/* Top-left corner accent */}
                <div className="absolute top-0 left-0 w-8 h-px bg-primary/0 group-hover:bg-primary/60 transition-all duration-300" />
                <div className="absolute top-0 left-0 w-px h-8 bg-primary/0 group-hover:bg-primary/60 transition-all duration-300" />
                {/* Drop shadow via pseudo-element trick using a wrapper */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_8px_32px_rgba(255,90,0,0.12)] pointer-events-none" />

                <div className="relative z-10">
                  <div className="mb-5 w-14 h-14 bg-background border border-border group-hover:border-primary/50 flex items-center justify-center transition-all duration-300 group-hover:shadow-[0_0_12px_rgba(255,90,0,0.2)]">
                    <motion.div
                      whileHover={{ scale: 1.15, rotate: 5 }}
                      transition={{ duration: 0.2, ease: [0.42, 0, 0.58, 1] }}
                    >
                      <Icon className="w-7 h-7 text-primary" />
                    </motion.div>
                  </div>
                  <h3 className="font-display text-xl font-bold uppercase tracking-wider mb-3 group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
