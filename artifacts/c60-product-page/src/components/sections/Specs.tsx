import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const specsData = {
  capacity: [
    { label: "Carrying Capacity", value: "8-10 cu yd (6.12-7.65 m³)" },
    { label: "Cement Bin Capacity", value: "115-140 cu ft (3.26-3.96 m³)" },
    { label: "Water Tank Capacity", value: "510 gal (1,930 L)" },
    { label: "Production Rate", value: "60 cu yd/hr (45.87 m³/hr)" }
  ],
  dimensions: [
    { label: "Overall Length", value: "24' 6\" (7.47 m)" },
    { label: "Overall Width", value: "8' 2\" (2.49 m)" },
    { label: "Overall Height", value: "8' 6\" (2.59 m)" },
    { label: "Empty Weight", value: "14,500 lbs (6,577 kg)" }
  ],
  system: [
    { label: "Mixing Auger", value: "12\" Diameter, Ni-Hard Wear Blades" },
    { label: "Controls", value: "ACCU-POUR™ Electronic Control System" },
    { label: "Hydraulic System", value: "Load Sensing, Variable Displacement" },
    { label: "Admixture Systems", value: "Dual High/Low Flow (Optional)" }
  ]
};

export default function Specs() {
  return (
    <section id="specs" className="py-24 bg-card border-y border-border">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          
          <div className="lg:w-1/3">
            <h2 className="text-4xl font-display font-bold uppercase tracking-tight mb-4">
              Technical <br /><span className="text-primary">Specifications</span>
            </h2>
            <p className="text-muted-foreground mb-8">
              Engineered for maximum output and extreme durability. The C60 is built with premium components to withstand the harshest job sites.
            </p>
            <div className="w-16 h-1 bg-primary mb-8" />
          </div>

          <div className="lg:w-2/3">
            <Tabs defaultValue="capacity" className="w-full">
              <TabsList className="w-full justify-start border-b border-border bg-transparent p-0 rounded-none mb-8 h-auto flex-wrap gap-x-8 gap-y-2">
                <TabsTrigger 
                  value="capacity" 
                  className="data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 py-2 font-display font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
                >
                  Capacity & Output
                </TabsTrigger>
                <TabsTrigger 
                  value="dimensions"
                  className="data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 py-2 font-display font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
                >
                  Dimensions
                </TabsTrigger>
                <TabsTrigger 
                  value="system"
                  className="data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 py-2 font-display font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
                >
                  Systems
                </TabsTrigger>
              </TabsList>
              
              {Object.entries(specsData).map(([key, specs]) => (
                <TabsContent key={key} value={key}>
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6"
                  >
                    {specs.map((spec, index) => (
                      <div key={index} className="border-b border-border pb-4">
                        <dt className="text-sm font-mono text-muted-foreground uppercase tracking-widest mb-1">{spec.label}</dt>
                        <dd className="text-lg font-bold">{spec.value}</dd>
                      </div>
                    ))}
                  </motion.div>
                </TabsContent>
              ))}
            </Tabs>
          </div>

        </div>
      </div>
    </section>
  );
}
