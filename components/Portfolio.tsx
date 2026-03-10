"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { supabase } from "@/lib/supabase";

interface Project {
  id: string;
  title: string;
  category: string;
  image_url: string;
}

const categories = ["All", "Web Dev", "UI/Graphic", "Video"];

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState("All");
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching projects:", error);
    } else if (data) {
      setProjects(data);
    }
    setIsLoading(false);
  };

  const filteredProjects = projects.filter(
    (p) => activeTab === "All" || p.category === activeTab
  );

  return (
    <section id="work" className="py-32 px-6 md:px-12 max-w-7xl mx-auto min-h-screen z-10 relative bg-[#0A0A0A]">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
        <div>
          <h2 className="text-5xl font-bold mb-4 tracking-tight">Selected Works</h2>
          <p className="text-gray-400 max-w-xl text-lg">
            A showcase of my recent projects blending logic, aesthetics, and motion.
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2 bg-white/5 p-1.5 rounded-full border border-white/10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeTab === cat
                  ? "bg-white text-black shadow-md"
                  : "bg-transparent text-gray-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="w-full flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
        </div>
      ) : projects.length === 0 ? (
        <div className="w-full py-20 text-center border-2 border-dashed border-white/10 rounded-[2rem] text-gray-500 bg-white/[0.01]">
          No projects available yet. Check back soon.
        </div>
      ) : (
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-6">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                key={project.id}
                className="relative w-full rounded-[2rem] overflow-hidden border border-white/5 group cursor-pointer bg-zinc-900 mb-6 inline-block"
              >
                <Image 
                  src={project.image_url} 
                  alt={project.title} 
                  width={0}
                  height={0}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="w-full h-auto group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 z-10 pointer-events-none">
                  <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                    <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-xs font-semibold tracking-wider text-white mb-3 uppercase">
                      {project.category}
                    </span>
                    <h3 className="text-2xl font-bold text-white mb-2 leading-tight drop-shadow-lg">{project.title}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-300 font-medium mt-2">
                      View Project
                      <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
}