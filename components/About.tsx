"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto min-h-screen z-10 relative bg-[#0A0A0A] flex items-center">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-[4/5] sm:aspect-[1/1] lg:aspect-[4/5] w-full max-w-xs sm:max-w-sm lg:max-w-md mx-auto rounded-3xl overflow-hidden border border-white/10 bg-zinc-900 group"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-transparent mix-blend-overlay z-10 opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay z-20 pointer-events-none" />
          
          <Image 
            src="/assets/portrait.webp" 
            alt="Kanzul Fikri" 
            fill 
            className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 z-0"
            priority
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center text-center lg:text-left mt-8 lg:mt-0"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 lg:mb-8 tracking-tight">Behind the Code</h2>
          <div className="space-y-5 md:space-y-6 text-base md:text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
            <p>
              I bridge the gap between complex analytical logic and high-end visual aesthetics. My professional journey started with a deep curiosity for how intricate systems operate, studying the preciseness of electrical circuits and translating that same disciplined, logical mindset into premium full-stack web development.
            </p>
            <p>
              I don't view a website as a collection of disjointed divs and functions. I see it as a living complete ecosystem. Whether I'm designing an award-worthy UI, crafting seamless motion graphics, or structuring a robust, scalable backend with Next.js and Supabase, my goal remains singular: 
              <strong className="text-white font-medium"> engineering an unforgettable digital presence that converts.</strong>
            </p>
            <p>
              When I'm not pushed in code or design systems, I'm constantly binging on new tech stacks and refining my creative workflow to stay far ahead of the industry curve.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}