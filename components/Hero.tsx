"use client";

import { motion, Variants, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import React, { useRef } from "react";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

function MagneticButton({ children, href, className }: { children: React.ReactNode, href: string, className: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    x.set(middleX * 0.2);
    y.set(middleY * 0.2);
  };

  const handleMouseLeave = () => {
    x.set(0); y.set(0);
  };

  return (
    <motion.div style={{ x: springX, y: springY }} className="w-full sm:w-auto">
      <Link href={href} ref={ref} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className={className}>
        {children}
      </Link>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 md:pt-40 pb-12 overflow-hidden bg-[#0A0A0A]">
      <div 
        className="absolute inset-0 z-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
          backgroundPosition: 'center center',
          maskImage: 'radial-gradient(ellipse at center, black 10%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 10%, transparent 70%)',
        }}
      />

      <motion.div animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }} className="absolute top-[20%] left-[2%] md:left-[10%] w-24 md:w-40 lg:w-56 z-10 pointer-events-none drop-shadow-[0_0_20px_rgba(255,255,255,0.08)] opacity-60 md:opacity-90">
        <Image src="/assets/shape-1.webp" alt="3D Shape" width={250} height={250} className="w-full h-auto object-contain" priority />
      </motion.div>
      <motion.div animate={{ y: [0, 25, 0], rotate: [0, -8, 8, 0] }} transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute bottom-[18%] right-[2%] md:right-[8%] w-28 md:w-48 lg:w-64 z-10 pointer-events-none drop-shadow-[0_0_30px_rgba(255,255,255,0.06)] opacity-60 md:opacity-90">
        <Image src="/assets/shape-2.webp" alt="3D Shape" width={300} height={300} className="w-full h-auto object-contain" priority />
      </motion.div>
      
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="relative z-20 flex flex-col items-center text-center max-w-5xl px-5 md:px-6">
        <motion.div variants={itemVariants} className="mb-6 flex items-center p-1 pr-4 md:pr-5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md cursor-default shadow-lg scale-90 md:scale-100">
          <span className="px-3 py-1 bg-white text-black text-[10px] md:text-xs font-bold rounded-full mr-2.5 md:mr-3">New</span>
          <span className="text-[11px] md:text-xs font-medium text-gray-300">Ready to engineer your ideas</span>
        </motion.div>

        <motion.h1 variants={itemVariants} className="text-[11vw] md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 text-white cursor-default">
          <span className="leading-tight block">Engineering</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 leading-tight block pr-2 pb-2">
            Premium Presence
          </span>
        </motion.h1>

        <motion.p variants={itemVariants} className="text-base md:text-lg lg:text-xl text-gray-400 mb-10 md:mb-12 max-w-2xl font-normal leading-relaxed cursor-default px-2 md:px-0">
          I'm Kanzul Fikri. A Full-Stack Developer leveraging Graphic Design and Motion to build high-performance, aesthetically pleasing web applications.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto px-12 sm:px-0">
          <MagneticButton href="#work" className="inline-flex items-center justify-center px-8 sm:px-10 py-3.5 sm:py-4 bg-white text-black font-semibold text-sm sm:text-base rounded-full hover:bg-gray-200 transition-colors w-full sm:w-auto shadow-[0_0_20px_rgba(255,255,255,0.1)] whitespace-nowrap">
            View My Work
          </MagneticButton>
          <MagneticButton href="#contact" className="inline-flex items-center justify-center px-8 sm:px-10 py-3.5 sm:py-4 bg-transparent text-white font-semibold text-sm sm:text-base rounded-full border border-white/20 hover:bg-white/5 transition-colors w-full sm:w-auto whitespace-nowrap">
            Let's Talk
          </MagneticButton>
        </motion.div>
      </motion.div>
    </section>
  );
}