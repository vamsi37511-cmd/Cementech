import { motion } from "framer-motion";

export default function TechVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center select-none pointer-events-none">
      {/* Outer slow ring */}
      <motion.div
        className="absolute w-[480px] h-[480px] border border-primary/20 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, ease: "linear", repeat: Infinity }}
      >
        {/* Ring tick marks */}
        {Array.from({ length: 24 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-full h-full"
            style={{ transform: `rotate(${i * 15}deg)` }}
          >
            <div
              className={`absolute top-0 left-1/2 -translate-x-1/2 ${
                i % 6 === 0 ? "w-px h-4 bg-primary/60" : "w-px h-2 bg-primary/20"
              }`}
            />
          </div>
        ))}
      </motion.div>

      {/* Mid ring — opposite direction */}
      <motion.div
        className="absolute w-[360px] h-[360px] border border-primary/30 rounded-full"
        animate={{ rotate: -360 }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
      >
        {/* Dashes on ring */}
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-full h-full"
            style={{ transform: `rotate(${i * 45}deg)` }}
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-px bg-primary/50" />
          </div>
        ))}
        {/* Highlight node */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(255,90,0,0.8)]" />
      </motion.div>

      {/* Inner ring — fast */}
      <motion.div
        className="absolute w-[240px] h-[240px] border border-primary/40 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 18, ease: "linear", repeat: Infinity }}
      >
        {/* 4 nodes */}
        {[0, 90, 180, 270].map((deg, i) => (
          <div
            key={i}
            className="absolute w-full h-full"
            style={{ transform: `rotate(${deg}deg)` }}
          >
            <motion.div
              className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-primary"
              animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.3, 0.8] }}
              transition={{ duration: 2, delay: i * 0.5, repeat: Infinity }}
            />
          </div>
        ))}
      </motion.div>

      {/* Central drum body (CSS 3D cylinder illusion) */}
      <div className="absolute w-28 h-52 flex flex-col items-center justify-between z-10">
        {/* Top ellipse cap */}
        <div className="w-28 h-8 rounded-full border-2 border-primary bg-primary/20 flex items-center justify-center shadow-[0_0_16px_rgba(255,90,0,0.5)]">
          <div className="w-20 h-4 rounded-full bg-primary/10 border border-primary/30" />
        </div>
        {/* Body */}
        <div className="flex-1 w-full border-l-2 border-r-2 border-primary/20 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 flex flex-col justify-around px-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.div
              key={i}
              className="w-full h-px bg-primary/15"
              animate={{ opacity: [0.15, 0.4, 0.15] }}
              transition={{ duration: 3, delay: i * 0.4, repeat: Infinity }}
            />
          ))}
        </div>
        {/* Bottom ellipse cap */}
        <div className="w-28 h-8 rounded-full border-2 border-primary bg-primary/20 flex items-center justify-center shadow-[0_0_16px_rgba(255,90,0,0.5)]">
          <div className="w-20 h-4 rounded-full bg-primary/10 border border-primary/30" />
        </div>
      </div>

      {/* Scanning line */}
      <motion.div
        className="absolute w-[360px] h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
        animate={{ y: [-120, 120, -120] }}
        transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
      />

      {/* Corner data labels */}
      <div className="absolute top-8 right-16 font-mono text-[10px] text-primary/50 uppercase tracking-widest text-right">
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          60 yd³/hr
        </motion.div>
        <div className="text-muted-foreground/40">Production</div>
      </div>
      <div className="absolute bottom-8 left-16 font-mono text-[10px] text-primary/50 uppercase tracking-widest">
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.5, delay: 1, repeat: Infinity }}
        >
          System Active
        </motion.div>
        <div className="text-muted-foreground/40">C60 v2.4</div>
      </div>

      {/* Radial ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(255,90,0,0.06),transparent)] pointer-events-none" />
    </div>
  );
}
