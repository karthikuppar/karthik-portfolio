import { PageTransition } from "@/components/PageTransition";
import { GlitchText } from "@/components/GlitchText";
import { motion } from "framer-motion";

export default function About() {
  return (
    <PageTransition>
      <div className="grid md:grid-cols-2 gap-12 items-center min-h-[60vh]">
        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl font-display font-black uppercase text-neon-blue">
            <GlitchText text="WHO AM I?" />
          </h1>
          <div className="h-1 w-24 bg-neon-pink" />

          <div className="prose prose-invert max-w-none font-mono text-sm md:text-base leading-relaxed text-gray-300">
            <p>
              I am Karthik and I am an AIML student. My background in AI and machine learning combined with modern web engineering allows me to build intelligent, adaptive digital experiences.
            </p>
            <p>
              Currently specializing in Full Stack Development and Data Science. I focus on bridging the gap between complex algorithms and intuitive user interfaces.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="border border-white/20 p-4 hover:border-neon-green transition-colors">
              <h3 className="text-neon-green text-2xl font-bold mb-1">3+</h3>
              <p className="text-xs text-muted-foreground uppercase tracking-widest">Years Experience</p>
            </div>
            <div className="border border-white/20 p-4 hover:border-neon-blue transition-colors">
              <h3 className="text-neon-blue text-2xl font-bold mb-1">50+</h3>
              <p className="text-xs text-muted-foreground uppercase tracking-widest">Projects Shipped</p>
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-tr from-neon-pink to-neon-blue opacity-20 blur-2xl group-hover:opacity-40 transition-opacity" />
          {/* Using a placeholder div instead of image to keep it pure code, but styled as a frame */}
          <motion.div
            className="relative aspect-square bg-white/5 border border-white/10 p-8 flex items-center justify-center overflow-hidden"
            whileHover={{ scale: 1.02, rotate: 1 }}
          >
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-20">
              {Array.from({ length: 36 }).map((_, i) => (
                <div key={i} className="border border-white/10" />
              ))}
            </div>
            <h2 className="text-9xl font-display font-black text-white/5 uppercase rotate-[-45deg] whitespace-nowrap select-none">
              Developer
            </h2>

            {/* Unsplash placeholder with comment as requested */}
            {/* Brutalist architecture placeholder */}
            <img
              src="https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&q=80&w=1000"
              alt="Profile Aesthetic"
              className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60 grayscale hover:grayscale-0 transition-all duration-500"
            />
          </motion.div>

          <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-neon-green -z-10" />
        </div>
      </div>
    </PageTransition>
  );
}
