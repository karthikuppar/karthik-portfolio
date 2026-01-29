import { PageTransition } from "@/components/PageTransition";
import { motion } from "framer-motion";

export default function Education() {
  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-7xl font-display font-black uppercase text-white">
            Knowledge Base
          </h1>
          <p className="font-mono text-muted-foreground">ACADEMIC BACKGROUND & CERTIFICATIONS</p>
        </div>

        <div className="relative border-l-2 border-white/10 ml-4 md:ml-0 space-y-12 pl-8 md:pl-12">
          {[
            {
              degree: "AIML Student",
              school: "MITM Mysore",
              year: "2023 - Present",
              details: "Specializing in Artificial Intelligence and Machine Learning. Active member of the college coding club."
            },
            {
              degree: "Full Stack Development",
              school: "Self-Taught / Online",
              year: "2022 - Present",
              details: "Built numerous full stack applications and deployed them to production."
            }
          ].map((edu, i) => (
            <motion.div
              key={i}
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.2 }}
              className="relative"
            >
              <div className="absolute -left-[41px] md:-left-[57px] top-0 w-5 h-5 bg-black border-2 border-neon-pink rounded-full" />

              <div className="bg-white/5 border border-white/10 p-8 hover:bg-white/[0.07] transition-colors relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-neon-blue/10 rounded-bl-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500" />

                <h2 className="text-3xl font-display font-bold uppercase mb-2">{edu.degree}</h2>
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 mb-4 font-mono text-sm text-neon-green">
                  <span>{edu.school}</span>
                  <span className="hidden md:block w-1.5 h-1.5 bg-white/30 rounded-full" />
                  <span>{edu.year}</span>
                </div>
                <p className="text-gray-400 font-light">
                  {edu.details}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
