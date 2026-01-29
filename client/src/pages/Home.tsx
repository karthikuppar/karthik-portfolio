import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { RippleButton } from "@/components/RippleButton";
import { Scene3D } from "@/components/Scene3D";
import { GlitchText } from "@/components/GlitchText";
import { ArrowRight, ArrowDown } from "lucide-react";
import { useRef } from "react";

const skills = [
  { category: "Full Stack", items: ["React", "Node.js", "Express", "Django", "FastAPI", "HTML", "CSS", "JavaScript"] },
  { category: "Data Science", items: ["Python", "TensorFlow", "Pandas", "NumPy", "Data Science"] },
  { category: "AI SKILLS", items: ["Generative AI", "Agentic AI", "AIML"] }
];

const experiences = [
  {
    company: "Portfolio Highlights",
    role: "Key Achievements",
    period: "2023 - Present",
    desc: (
      <ul className="list-disc pl-4 space-y-4 text-sm md:text-base">
        <li><strong className="text-white">Agentic AI & Intelligent Agents:</strong> Engineered a high-performance AI agent on the Energi Intelligent Agent platform; recognized as a Top Performing Team for innovation and execution.</li>
        <li><strong className="text-white">Botnet Detection System:</strong> Developed a machine learning model designed to identify and neutralize harmful network messages and malicious botnet activity.</li>
        <li><strong className="text-white">Departmental Web Platform:</strong> Architected and deployed an official website for my college department, streamlining digital communication and resource access.</li>
        <li><strong className="text-white">AIML Research Project:</strong> Built a specialized AI/ML application focusing on predictive analytics to solve real-world data challenges.</li>
      </ul>
    ),
    tech: ["AI Agents", "Machine Learning", "Web Dev", "Research"]
  }
];

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.8]);
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -100]);

  return (
    <div ref={containerRef} className="relative min-h-[200vh] w-full">
      <div className="fixed inset-0 z-0">
        <Scene3D />
      </div>

      <motion.section
        className="h-screen w-full flex items-center justify-center sticky top-0"
        style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
      >
        <div className="z-10 flex flex-col items-center text-center space-y-8 p-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >

            <p className="text-neon-green font-mono text-sm md:text-base mb-4 tracking-widest">
              // AIML_STUDENT_MITM_MYSORE
            </p>
            <h1 className="text-6xl md:text-9xl font-display font-black uppercase tracking-tighter leading-[0.85]">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0DE5FF] via-white to-[#AA55FF]">
                karthik.u
              </span>
            </h1>
          </motion.div>





          <motion.div
            className="absolute bottom-12 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, repeat: Infinity, repeatType: "reverse", duration: 1.5 }}
          >
            <ArrowDown className="w-8 h-8 text-white" />
          </motion.div>
        </div>
      </motion.section>

      {/* About Section */}
      <section className="w-full relative z-10 px-4 py-20">
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="max-w-4xl mx-auto items-center min-h-[60vh]">
            <div className="space-y-6 flex flex-col items-center">
              <h1 className="text-3xl md:text-5xl font-display font-black uppercase text-white text-center">
                <GlitchText text="WHO AM I?" />
              </h1>
              <div className="h-1 w-24 bg-neon-pink" />

              <div className="bg-black/90 backdrop-blur-md border border-white/20 p-8">
                <div className="prose prose-invert max-w-none font-mono text-sm md:text-base leading-relaxed text-gray-400 font-light">
                  <p>
                    I am Karthik, an AIML student at MITM Mysore originally from Ballari, driven by a relentless curiosity for how complex systems operate. By synthesizing my expertise in Full Stack Development with Artificial Intelligence, I engineer intelligent, data-driven applications that bridge the gap between sophisticated algorithms and intuitive user interfaces.
                  </p>
                  <p>
                    I am dedicated to deconstructing technical challenges and transforming them into seamless, high-performance digital experiences. My goal is to not just write code, but to craft digital ecosystems that live, breathe, and evolve.
                  </p>
                </div>
              </div>


            </div>


          </div>
        </motion.div>
      </section>

      {/* Education Section */}
      <section className="w-full relative z-10 px-4 py-20">
        <div className="max-w-4xl mx-auto space-y-16">
          <motion.div
            className="text-center space-y-4"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h1 className="text-3xl md:text-5xl font-display font-black uppercase text-white">
              ACADEMIC BACKGROUND & CERTIFICATIONS
            </h1>
          </motion.div>

          <div className="relative border-l-2 border-white/10 ml-4 md:ml-0 space-y-12 pl-8 md:pl-12">
            {[
              {
                degree: "ACADEMIC BACKGROUND",
                school: "MITM Mysore | 6th Semester",
                year: "2023 - Present",
                details: "I am currently a 3rd-year Artificial Intelligence & Machine Learning student at MITM Mysore. My academic journey is defined by a rigorous focus on the mathematical foundations of AI and the engineering of scalable full-stack systems. By maintaining a balance between university research and professional industry certifications, I have developed a comprehensive technical toolkit that spans from raw data analysis to cloud-native application deployment."
              },
              {
                degree: "CERTIFICATIONS",
                school: "Industry Recognized Credentials",
                year: "2022 - Present",
                details: (
                  <ul className="list-disc pl-4 space-y-2 text-sm md:text-base">
                    <li>IBM: Data Science & AI Specialization</li>
                    <li>Google: Python Full Stack & Software Engineering</li>
                    <li>IBM: Introduction to AWS</li>
                    <li>IBM: Mathematics for AIML</li>
                    <li>etc...</li>
                  </ul>
                )
              }
            ].map((edu, i) => (
              <motion.div
                key={i}
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="absolute -left-[41px] md:-left-[57px] top-0 w-5 h-5 bg-black border-2 border-neon-pink rounded-full" />

                <div className="bg-black/90 border border-white/20 p-8 hover:border-neon-green transition-colors relative overflow-hidden group backdrop-blur-md">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-neon-blue/10 rounded-bl-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500" />

                  <h2 className="text-3xl font-display font-bold uppercase mb-2">{edu.degree}</h2>

                  <p className="text-gray-400 font-light">
                    {edu.details}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="w-full relative z-10 px-4 py-20">
        <div className="max-w-6xl mx-auto space-y-12">
          <motion.h1
            className="text-3xl md:text-5xl font-display font-black uppercase text-white text-center md:text-left"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            SKILLS
          </motion.h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.map((section, idx) => (
              <motion.div
                key={section.category}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className={`bg-black/90 backdrop-blur-md border border-white/10 p-8 hover:border-neon-pink transition-colors group relative overflow-hidden ${idx === 2 ? 'md:col-span-2 md:w-2/3 md:mx-auto' : ''}`}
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

          <div className="h-24 w-full bg-grid-pattern opacity-20 border-t border-b border-white/10 mt-12" />
        </div>
      </section>

      {/* Experience Section */}
      <section className="w-full relative z-10 px-4 py-20">
        <div className="max-w-4xl mx-auto space-y-16">
          <motion.div
            className="text-center space-y-4"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h1 className="text-3xl md:text-5xl font-display font-black uppercase text-white">
              FEATURED PROJECTS & ACHIEVEMENTS
            </h1>
          </motion.div>

          <div className="relative border-l-2 border-white/10 ml-4 md:ml-0 space-y-12 pl-8 md:pl-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="absolute -left-[41px] md:-left-[57px] top-0 w-5 h-5 bg-black border-2 border-neon-pink rounded-full" />

                <div className="bg-black/90 border border-white/20 p-8 hover:border-neon-green transition-colors relative overflow-hidden group backdrop-blur-md">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-neon-blue/10 rounded-bl-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500" />

                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white">{exp.company}</h3>
                      <h4 className="text-xl font-display font-bold uppercase text-neon-blue">{exp.role}</h4>
                    </div>
                    <p className="font-mono text-sm text-neon-pink mt-2 md:mt-0">{exp.period}</p>
                  </div>

                  <p className="text-gray-400 font-light mb-6">
                    {exp.desc}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span key={t} className="px-3 py-1 bg-white/5 border border-white/10 text-xs font-mono uppercase text-neon-green">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What I Do Section (Existing) */}
      <section className="min-h-screen w-full flex items-center justify-center px-4 py-20 relative z-10">
        <motion.div
          className="max-w-4xl mx-auto text-center space-y-12"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-3xl md:text-5xl font-display font-black uppercase text-white">
            <span className="text-neon-green">{"<"}</span>
            What I Do
            <span className="text-neon-pink">{" />"}</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Frontend",
                desc: "React, Next.js, Three.js, immersive realms",
                color: "#0DE5FF",
                icon: "{"
              },
              {
                title: "Backend",
                desc: "Node.js, PostgreSQL, robust architecture",
                color: "#26D962",
                icon: "<>"
              },
              {
                title: "Creative",
                desc: "3D, WebGL, digital artistry",
                color: "#AA55FF",
                icon: "*"
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                className="p-6 border border-white/10 bg-black/90 backdrop-blur-md group hover:border-white/30 transition-colors"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              >
                <div
                  className="text-4xl font-mono mb-4 transition-transform group-hover:scale-110"
                  style={{ color: item.color, textShadow: `0 0 20px ${item.color}` }}
                >
                  {item.icon}
                </div>
                <h3 className="text-xl font-display uppercase mb-2">{item.title}</h3>
                <p className="text-muted-foreground font-mono text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>


        </motion.div>
      </section>

      <div className="fixed bottom-8 left-8 hidden md:block z-20">
        <div className="font-mono text-xs text-muted-foreground flex flex-col gap-1">
          <span className="text-neon-green">STATUS: ONLINE</span>
        </div>
      </div>


    </div>
  );
}
