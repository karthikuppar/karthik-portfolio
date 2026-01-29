import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { Navigation } from "@/components/Navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

import Home from "@/pages/Home";
import About from "@/pages/About";
import Experience from "@/pages/Experience";
import Skills from "@/pages/Skills";
import Education from "@/pages/Education";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";

// 2D Background removed in favor of real 3D scene


function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return p + Math.random() * 15;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center"
      style={{
        background: "linear-gradient(135deg, #09090b 0%, #1a0a2e 50%, #09090b 100%)",
      }}
      exit={{
        opacity: 0,
        scale: 1.1,
        filter: "blur(20px)",
      }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        className="text-6xl md:text-8xl font-display font-black uppercase"
        animate={{
          color: ["#26D962", "#AA55FF", "#0DE5FF", "#26D962"],
          textShadow: [
            "0 0 30px #26D962",
            "0 0 30px #AA55FF",
            "0 0 30px #0DE5FF",
            "0 0 30px #26D962",
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        LOADING
      </motion.div>

      <div className="w-64 h-1 bg-white/10 mt-8 overflow-hidden">
        <motion.div
          className="h-full"
          style={{
            background: "linear-gradient(90deg, #26D962, #AA55FF, #0DE5FF)",
            width: `${Math.min(progress, 100)}%`,
          }}
        />
      </div>

      <motion.div
        className="mt-4 font-mono text-sm"
        style={{ color: "#26D962" }}
      >
        {Math.min(Math.floor(progress), 100)}%
      </motion.div>

      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{
            background: i % 3 === 0 ? "#26D962" : i % 3 === 1 ? "#AA55FF" : "#0DE5FF",
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            delay: i * 0.1,
            repeat: Infinity,
          }}
        />
      ))}
    </motion.div>
  );
}

function Router() {
  const [location] = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Switch location={location} key={location}>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/experience" component={Experience} />
        <Route path="/skills" component={Skills} />
        <Route path="/education" component={Education} />
        <Route path="/contact" component={Contact} />
        <Route component={NotFound} />
      </Switch>
    </AnimatePresence>
  );
}

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <QueryClientProvider client={queryClient}>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Navigation />
          <div className="text-foreground min-h-screen selection:bg-[#ff00ff] selection:text-white overflow-hidden relative z-10">


            <div
              className="fixed inset-0 pointer-events-none opacity-[0.03] z-[100]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
              }}
            />

            <Router />
            <Toaster />
          </div>
        </motion.div>
      )}
    </QueryClientProvider>
  );
}

export default App;
