import { motion } from "framer-motion";

type MixProfile = {
  name: string;
  outputRate: number;
  efficiency: number;
  consistency: number;
  crewLoad: number;
};

type TimeWindow = "daily" | "weekly" | "monthly";
type SiteType = "all" | "urban" | "highway" | "remote";

const dimensions = [
  { key: "outputRate", label: "Output Rate", unit: "yd/hr" },
  { key: "efficiency", label: "Fuel Efficiency", unit: "%" },
  { key: "consistency", label: "Mix Consistency", unit: "%" },
  { key: "crewLoad", label: "Crew Load", unit: "%" },
] as const;

const profileData: Record<Exclude<SiteType, "all">, Record<TimeWindow, MixProfile[]>> = {
  urban: {
    daily: [
      { name: "C60 Smart", outputRate: 58, efficiency: 87, consistency: 94, crewLoad: 34 },
      { name: "Legacy Drum", outputRate: 44, efficiency: 63, consistency: 72, crewLoad: 70 },
      { name: "Urban Flex", outputRate: 56, efficiency: 82, consistency: 91, crewLoad: 42 },
    ],
    weekly: [
      { name: "C60 Smart", outputRate: 60, efficiency: 88, consistency: 95, crewLoad: 35 },
      { name: "Legacy Drum", outputRate: 42, efficiency: 62, consistency: 71, crewLoad: 73 },
      { name: "Urban Flex", outputRate: 54, efficiency: 80, consistency: 90, crewLoad: 44 },
    ],
    monthly: [
      { name: "C60 Smart", outputRate: 62, efficiency: 89, consistency: 96, crewLoad: 33 },
      { name: "Legacy Drum", outputRate: 41, efficiency: 61, consistency: 70, crewLoad: 74 },
      { name: "Urban Flex", outputRate: 55, efficiency: 81, consistency: 91, crewLoad: 43 },
    ],
  },
  highway: {
    daily: [
      { name: "C60 Smart", outputRate: 61, efficiency: 86, consistency: 94, crewLoad: 36 },
      { name: "Legacy Drum", outputRate: 43, efficiency: 60, consistency: 69, crewLoad: 75 },
      { name: "Urban Flex", outputRate: 53, efficiency: 78, consistency: 88, crewLoad: 46 },
    ],
    weekly: [
      { name: "C60 Smart", outputRate: 63, efficiency: 87, consistency: 95, crewLoad: 35 },
      { name: "Legacy Drum", outputRate: 42, efficiency: 59, consistency: 68, crewLoad: 76 },
      { name: "Urban Flex", outputRate: 54, efficiency: 79, consistency: 89, crewLoad: 45 },
    ],
    monthly: [
      { name: "C60 Smart", outputRate: 64, efficiency: 88, consistency: 95, crewLoad: 34 },
      { name: "Legacy Drum", outputRate: 40, efficiency: 58, consistency: 67, crewLoad: 77 },
      { name: "Urban Flex", outputRate: 55, efficiency: 79, consistency: 90, crewLoad: 44 },
    ],
  },
  remote: {
    daily: [
      { name: "C60 Smart", outputRate: 56, efficiency: 84, consistency: 92, crewLoad: 37 },
      { name: "Legacy Drum", outputRate: 38, efficiency: 57, consistency: 65, crewLoad: 78 },
      { name: "Urban Flex", outputRate: 49, efficiency: 74, consistency: 84, crewLoad: 51 },
    ],
    weekly: [
      { name: "C60 Smart", outputRate: 58, efficiency: 85, consistency: 93, crewLoad: 36 },
      { name: "Legacy Drum", outputRate: 39, efficiency: 58, consistency: 66, crewLoad: 77 },
      { name: "Urban Flex", outputRate: 50, efficiency: 75, consistency: 85, crewLoad: 50 },
    ],
    monthly: [
      { name: "C60 Smart", outputRate: 59, efficiency: 86, consistency: 94, crewLoad: 35 },
      { name: "Legacy Drum", outputRate: 40, efficiency: 58, consistency: 66, crewLoad: 76 },
      { name: "Urban Flex", outputRate: 51, efficiency: 76, consistency: 86, crewLoad: 49 },
    ],
  },
};

const mixColors = ["#ff5a00", "#a1a1aa", "#22c55e"];
const chartHeight = 320;

function normalizeValue(key: (typeof dimensions)[number]["key"], value: number) {
  if (key === "outputRate") {
    return value / 70;
  }
  return value / 100;
}

interface ParallelAxisViewProps {
  timeWindow: TimeWindow;
  siteType: SiteType;
}

function getMixes(timeWindow: TimeWindow, siteType: SiteType): MixProfile[] {
  if (siteType === "all") {
    return profileData.urban[timeWindow];
  }
  return profileData[siteType][timeWindow];
}

export default function ParallelAxisView({ timeWindow, siteType }: ParallelAxisViewProps) {
  const mixes = getMixes(timeWindow, siteType);

  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-10 max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold uppercase tracking-tight">
            Parallel Axis <span className="text-gradient">Performance View</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-base md:text-lg leading-relaxed">
            Compare output, consistency, and crew demand in one view. Animated line paths make
            transitions smoother while preserving readability on smaller screens.
          </p>
          <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">
            Showing {timeWindow} trends for {siteType === "all" ? "all sites" : `${siteType} sites`}
          </p>
        </div>

        <div className="overflow-x-auto rounded-none border border-border bg-card p-4 md:p-8">
          <svg
            viewBox={`0 0 ${dimensions.length * 220} ${chartHeight + 70}`}
            role="img"
            aria-label="Parallel axis concrete mixer performance chart"
            className="min-w-[760px] w-full"
          >
            {dimensions.map((dimension, index) => {
              const x = 110 + index * 220;
              return (
                <g key={dimension.key}>
                  <line
                    x1={x}
                    y1={40}
                    x2={x}
                    y2={chartHeight}
                    stroke="#2e2e30"
                    strokeWidth="2"
                  />
                  <text
                    x={x}
                    y={chartHeight + 26}
                    fill="#a1a1aa"
                    textAnchor="middle"
                    fontSize="14"
                  >
                    {dimension.label}
                  </text>
                  <text x={x} y={chartHeight + 44} fill="#71717a" textAnchor="middle" fontSize="12">
                    {dimension.unit}
                  </text>
                </g>
              );
            })}

            {mixes.map((mix, mixIndex) => {
              const points = dimensions.map((dimension, dimensionIndex) => {
                const x = 110 + dimensionIndex * 220;
                const normalized = normalizeValue(dimension.key, mix[dimension.key]);
                const y = chartHeight - normalized * (chartHeight - 50);
                return `${x},${y}`;
              });

              return (
                <g key={mix.name}>
                  <motion.polyline
                    points={points.join(" ")}
                    fill="none"
                    stroke={mixColors[mixIndex]}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: mixIndex * 0.2 }}
                  />
                  {dimensions.map((dimension, dimensionIndex) => {
                    const x = 110 + dimensionIndex * 220;
                    const normalized = normalizeValue(dimension.key, mix[dimension.key]);
                    const y = chartHeight - normalized * (chartHeight - 50);
                    return (
                      <motion.circle
                        key={`${mix.name}-${dimension.key}`}
                        cx={x}
                        cy={y}
                        r="5"
                        fill={mixColors[mixIndex]}
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.25, delay: 0.2 + mixIndex * 0.15 + dimensionIndex * 0.05 }}
                      />
                    );
                  })}
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mt-6 flex flex-wrap gap-4">
          {mixes.map((mix, idx) => (
            <div key={mix.name} className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="h-2.5 w-2.5" style={{ backgroundColor: mixColors[idx] }} />
              {mix.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
