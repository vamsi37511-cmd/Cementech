import { useState } from "react";
import Comparison from "@/components/sections/Comparison";
import Stats from "@/components/sections/Stats";
import ParallelAxisView from "@/components/ParallelAxisView";

type TimeWindow = "daily" | "weekly" | "monthly";
type SiteType = "all" | "urban" | "highway" | "remote";

export default function AnalyticsPage() {
  const [timeWindow, setTimeWindow] = useState<TimeWindow>("weekly");
  const [siteType, setSiteType] = useState<SiteType>("all");

  return (
    <main className="pt-24 md:pt-28">
      <section className="container mx-auto px-4 md:px-8 py-10 md:py-16">
        <h1 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tight">
          Performance <span className="text-gradient">Analytics</span>
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground text-lg leading-relaxed">
          Monitor production behavior across key metrics and compare mixer profiles before dispatch.
        </p>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
          <label className="flex flex-col gap-2 text-xs uppercase tracking-wider text-muted-foreground">
            Time Window
            <select
              value={timeWindow}
              onChange={(event) => setTimeWindow(event.target.value as TimeWindow)}
              className="h-11 border border-border bg-card px-3 text-sm text-foreground"
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </label>
          <label className="flex flex-col gap-2 text-xs uppercase tracking-wider text-muted-foreground">
            Site Type
            <select
              value={siteType}
              onChange={(event) => setSiteType(event.target.value as SiteType)}
              className="h-11 border border-border bg-card px-3 text-sm text-foreground"
            >
              <option value="all">All Sites</option>
              <option value="urban">Urban</option>
              <option value="highway">Highway</option>
              <option value="remote">Remote</option>
            </select>
          </label>
        </div>
      </section>
      <ParallelAxisView timeWindow={timeWindow} siteType={siteType} />
      <Stats />
      <Comparison />
    </main>
  );
}
