import { motion } from "framer-motion";
import roadImg from "@assets/C-Series_05-250x250_1776176059104.jpg";
import beachImg from "@assets/C-Series_04-250x250_1776176063553.jpg";
import desertImg from "@assets/C-Series_03-250x250_1776176068513.jpg";

const applications = [
  {
    name: "Infrastructure",
    sub: "Roads, Bridges & Civil",
    img: roadImg,
  },
  {
    name: "Coastal & Extreme",
    sub: "Remote & Marine Projects",
    img: beachImg,
  },
  {
    name: "Arid Environments",
    sub: "Desert & Off-Grid Sites",
    img: desertImg,
  },
];

const list = ["Concrete Delivery", "Gunite", "Infrastructure", "Municipalities", "Paving", "Precast", "Utility"];

export default function UseCases() {
  return (
    <section id="applications" className="py-28 bg-background overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="text-center mb-20 max-w-3xl mx-auto"
        >
          <h2 className="text-5xl md:text-6xl font-display font-bold uppercase tracking-tight mb-5">
            Built for <span className="text-gradient">Every Site.</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            From dense urban infrastructure to remote, austere environments. The C60 delivers high-quality concrete wherever it's needed.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
          {applications.map((app, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4, ease: "easeInOut" }}
              className="group relative aspect-[4/3] overflow-hidden border border-border cursor-default"
            >
              {/* Image with zoom */}
              <img
                src={app.img}
                alt={app.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-[1.12]"
              />

              {/* Base gradient — darkens more on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent transition-opacity duration-400" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

              {/* Hover tint */}
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/12 transition-colors duration-400" />

              {/* Bottom content — slides up on hover */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="w-6 h-px bg-primary mb-3 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-in-out" />
                <motion.h3
                  className="font-display text-xl font-bold uppercase tracking-wider text-white mb-1 translate-y-2 group-hover:translate-y-0 transition-transform duration-300 ease-in-out"
                >
                  {app.name}
                </motion.h3>
                <p className="font-mono text-xs text-primary/90 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out delay-75">
                  {app.sub}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Application tags */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeInOut", delay: 0.15 }}
          className="border-t border-border pt-12"
        >
          <h4 className="text-center font-mono text-xs text-muted-foreground uppercase tracking-widest mb-8">
            Supported Applications
          </h4>
          <div className="flex flex-wrap justify-center gap-3 md:gap-6">
            {list.map((app, i) => (
              <motion.span
                key={i}
                whileHover={{ color: "#FF5A00", y: -2 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="font-display text-lg font-bold text-muted-foreground uppercase tracking-wider cursor-default"
              >
                {app}
              </motion.span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
