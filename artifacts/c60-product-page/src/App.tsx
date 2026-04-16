import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import FeaturesPage from "@/pages/FeaturesPage";
import AnalyticsPage from "@/pages/AnalyticsPage";
import ContactPage from "@/pages/ContactPage";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

const queryClient = new QueryClient();

const routeMetadata: Record<string, { title: string; description: string }> = {
  "/": {
    title: "CemenTech C60 | On-Site Concrete Control",
    description:
      "Explore the C60 volumetric concrete mixer for precision batch control, reduced waste, and reliable on-site concrete production.",
  },
  "/features": {
    title: "C60 Features | Automated Volumetric Mixing",
    description:
      "Review key C60 capabilities including one-button operation, digital mix design control, and DOT-ready quality output.",
  },
  "/analytics": {
    title: "C60 Analytics | Parallel Axis Performance View",
    description:
      "Analyze concrete production with a parallel-axis dashboard, comparing output, efficiency, consistency, and crew load.",
  },
  "/contact": {
    title: "Contact CemenTech Sales | Request ROI Review",
    description:
      "Connect with the CemenTech team for inventory guidance, ROI analysis, and configuration recommendations for your projects.",
  },
};

function upsertMeta(name: string, content: string) {
  let meta = document.querySelector(`meta[name="${name}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("name", name);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
}

function applyRouteMetadata(pathname: string) {
  const metadata = routeMetadata[pathname] ?? {
    title: "CemenTech | Concrete Technology",
    description: "CemenTech concrete mixing technology and product information.",
  };
  document.title = metadata.title;
  upsertMeta("description", metadata.description);
}

function Router() {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    applyRouteMetadata(location);
  }, [location]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
      >
        <Switch location={location}>
          <Route path="/" component={Home} />
          <Route path="/features" component={FeaturesPage} />
          <Route path="/analytics" component={AnalyticsPage} />
          <Route path="/contact" component={ContactPage} />
          <Route component={NotFound} />
        </Switch>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <main className="min-h-[100dvh] w-full bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-primary-foreground">
            <Navbar />
            <Router />
            <Footer />
          </main>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
