import { PageTransition } from "@/components/PageTransition";
import { motion } from "framer-motion";

const skills = [
  { category: "Full Stack", items: ["React", "Node.js", "Express", "MongoDB", "Full Stack Development"] },
  { category: "Data Science", items: ["Python", "TensorFlow", "Pandas", "NumPy", "Data Science"] },
  { category: "Deployment", items: ["Docker", "AWS", "Vercel", "App Deployment", "CI/CD"] },
  { category: "Creative", items: ["Three.js", "WebGL", "Figma", "UI/UX"] }
];

export default function Skills() {
  return (
    <PageTransition>
      <div className="space-y-12">
        <h1 className="text-5xl md:text-8xl font-display font-black uppercase tracking-tighter text-center md:text-left">
          Tech Stack
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((section, idx) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-black border border-white/10 p-8 hover:border-neon-pink transition-colors group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 font-display text-6xl font-black group-hover:text-neon-pink transition-colors select-none">
                0{idx + 1}
              </div>

              <h2 className="text-2xl font-bold uppercase mb-8 text-neon-green font-mono border-b border-white/10 pb-4 inline-block">
                {section.category}
              </h2>

              <div className="flex flex-wrap gap-3">
                {section.items.map((skill) => (
                  <div
                    key={skill}
                    className="relative px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-neon-blue transition-all cursor-crosshair group/skill"
                  >
                    <span className="font-mono text-sm">{skill}</span>
                    <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-neon-blue group-hover/skill:w-full transition-all duration-300" />
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Decorative footer element */}
        <div className="h-24 w-full bg-grid-pattern opacity-20 border-t border-b border-white/10 mt-12" />
      </div>
    </PageTransition>
  );
}
