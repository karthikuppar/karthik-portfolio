import { PageTransition } from "@/components/PageTransition";
import { motion } from "framer-motion";

const experiences = [
  {
    company: "Freelance / Projects",
    role: "Full Stack Developer",
    period: "2022 - 2026",
    desc: "I am a full stack developer and I know and built full stack websites. Proficient in integrating complex backends with dynamic frontends.",
    tech: ["React", "Node.js", "MongoDB", "Express"]
  },
  {
    company: "AI Labs",
    role: "Data Science Intern",
    period: "2023 - 2024",
    desc: "Worked on predictive models and data analysis pipelines using Python and TensorFlow.",
    tech: ["Python", "TensorFlow", "Pandas", "Scikit-learn"]
  }
];

export default function Experience() {
  return (
    <PageTransition>
      <div className="space-y-12">
        <header className="border-b border-white/10 pb-8">
          <h1 className="text-5xl md:text-8xl font-display font-black uppercase text-transparent bg-clip-text bg-gradient-to-r from-white to-white/20">
            Experience
          </h1>
        </header>

        <div className="space-y-20 relative">
          <div className="absolute left-0 md:left-[300px] top-0 bottom-0 w-px bg-white/10 hidden md:block" />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative md:pl-[350px]"
            >
              {/* Timeline dot */}
              <div className="absolute left-[300px] top-2 w-3 h-3 bg-neon-green -translate-x-1.5 hidden md:block shadow-[0_0_10px_#ccff00]" />

              <div className="md:absolute left-0 top-0 w-[250px] mb-4 md:mb-0 md:text-right">
                <h3 className="text-2xl font-bold text-white">{exp.company}</h3>
                <p className="font-mono text-sm text-neon-pink mt-1">{exp.period}</p>
              </div>

              <div className="bg-white/5 border border-white/10 p-6 md:p-8 hover:bg-white/10 hover:border-neon-blue transition-colors group">
                <h4 className="text-xl font-display font-bold mb-4 uppercase text-neon-blue group-hover:translate-x-2 transition-transform">{exp.role}</h4>
                <p className="text-gray-400 font-mono text-sm leading-relaxed mb-6">
                  {exp.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span key={t} className="px-3 py-1 bg-black border border-white/20 text-xs font-mono uppercase text-white/70">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
