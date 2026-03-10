"use client";

import { motion } from "framer-motion";

const skills = [
  { title: "Full-Stack Web Engineering", desc: "Building scalable, high-performance web applications using modern stacks like Next.js, TypeScript, and Supabase. Clean code architecture meets seamless visual performance." },
  { title: "Visual & UI/UX Design", desc: "Crafting intuitive digital products and premium brand identities. Bridging the gap between cutting-edge aesthetic appeal and user conversion metrics." },
  { title: "Motion Graphics & Interaction", desc: "Elevating digital experiences with fluid micro-interactions, motion design, and video editing that feel natural and highly responsive to user input." },
];

export default function Expertise() {
  return (
    <section id="skills" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto min-h-screen z-10 relative bg-[#0A0A0A] overflow-hidden">
      <div 
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 1) 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
          maskImage: 'linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)',
        }}
      />
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-indigo-500/5 rounded-full blur-[80px] md:blur-[100px] pointer-events-none z-0" />

      <div className="relative z-10 flex flex-col md:flex-row gap-12 md:gap-16 items-start">
        <div className="md:w-1/3 md:sticky md:top-32 flex flex-col items-center md:items-start text-center md:text-left mb-10 md:mb-0">
          <h2 className="text-4xl md:text-5xl font-bold mb-5 md:mb-6 tracking-tight">Expertise</h2>
          <p className="text-gray-400 text-base md:text-lg max-w-md md:max-w-none">
            A multi-disciplinary approach to digital product creation. I don't just write code; I engineer comprehensive digital experiences.
          </p>
        </div>

        <div className="md:w-2/3 flex flex-col gap-8 w-full">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="p-8 md:p-12 rounded-[2rem] bg-[#0F0F0F] border border-white/[0.03] hover:border-indigo-500/30 transition-all duration-500 group relative overflow-hidden flex flex-col gap-5 hover:shadow-[0_0_40px_rgba(99,102,241,0.1)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 to-indigo-500/0 group-hover:from-indigo-500/5 group-hover:to-transparent transition-all duration-500 z-0" />
              
              <div className="absolute -bottom-16 -right-8 text-[12rem] md:text-[16rem] font-bold text-white/[0.02] group-hover:text-white/[0.04] group-hover:-translate-y-4 group-hover:-translate-x-4 transition-all duration-700 font-sans select-none pointer-events-none z-0 tracking-tighter leading-none">
                0{index + 1}
              </div>

              <div className="relative z-10 flex flex-col gap-4">
                <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight flex items-center gap-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-indigo-500/10 text-indigo-400 font-mono text-sm border border-indigo-500/20">
                    {index + 1}
                  </span>
                  {skill.title}
                </h3>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed group-hover:text-gray-200 transition-colors max-w-xl pl-14">
                  {skill.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}