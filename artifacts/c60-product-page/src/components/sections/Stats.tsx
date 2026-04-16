import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface CounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

function Counter({ end, suffix = "", prefix = "", duration = 2 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!isInView) return;
    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));
      if (progress < 1) animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, end, duration]);

  return (
    <span ref={ref}>
      {prefix}{count}{suffix}
    </span>
  );
}

const stats = [
  { end: 40, suffix: "%", label: "Less Material Waste", accent: true },
  { end: 60, suffix: "", label: "yd³/hr Production Rate", accent: false },
  { end: 510, suffix: "", label: "Gal Water Tank", accent: false },
  { end: 10, suffix: "+", label: "yd³ Carrying Capacity", accent: false },
];

export default function Stats() {
  return (
    <section className="py-24 bg-card border-y border-border relative overflow-hidden">
      {/* subtle bg glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(255,90,0,0.05),transparent)] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y-2 lg:divide-y-0 lg:divide-x divide-border/60">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.55 }}
              className="flex flex-col items-center text-center px-4 py-10 md:p-8 group"
            >
              <div className={`text-6xl md:text-7xl font-display font-bold mb-3 tabular-nums transition-all duration-300 ${
                stat.accent ? "text-primary drop-shadow-[0_0_20px_rgba(255,90,0,0.45)]" : "text-foreground group-hover:text-primary/80"
              }`}>
                <Counter end={stat.end} suffix={stat.suffix} duration={2.2} />
              </div>
              <p className="text-xs md:text-sm font-mono uppercase tracking-widest text-muted-foreground leading-relaxed">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
