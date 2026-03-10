"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-8 py-3 md:py-4 backdrop-blur-md bg-black/30 border-b border-white/[0.05]"
    >
      <div className="flex items-center gap-2">
        <Link href="/" className="relative h-8 w-8 md:h-10 md:w-10 rounded-lg md:rounded-xl overflow-hidden">
          <Image src="/logo.svg" alt="KF Logo" fill className="object-contain" priority />
        </Link>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
        <Link href="#work" className="hover:text-white transition-colors">Our Work</Link>
        <Link href="#skills" className="hover:text-white transition-colors">Expertise</Link>
        <Link href="#about" className="hover:text-white transition-colors">About</Link>
        <Link href="#contact" className="hover:text-white transition-colors">Contact us</Link>
      </div>
      <div className="flex items-center gap-4">
        <Link href="#contact" className="text-xs md:text-sm font-medium text-black bg-white px-4 md:px-5 py-2 rounded-full hover:bg-gray-200 transition-colors whitespace-nowrap">
          Let's Talk
        </Link>
      </div>
    </motion.nav>
  );
}