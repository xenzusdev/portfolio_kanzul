"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

interface Project {
  id: string;
  title: string;
  category: string;
  image_url: string;
}

export default function Dashboard() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Web Dev");
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    checkUser();
    fetchProjects();
  }, []);

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      router.push("/admin");
    }
  };

  const fetchProjects = async () => {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });
    
    if (data) setProjects(data);
    setIsLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin");
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !title) return;

    setIsUploading(true);

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('portfolio-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('portfolio-images')
        .getPublicUrl(filePath);

      const { error: dbError } = await supabase
        .from('projects')
        .insert([{ title, category, image_url: publicUrl }]);

      if (dbError) throw dbError;

      setTitle("");
      setFile(null);
      fetchProjects();
    } catch (error) {
      console.error("Error uploading:", error);
      alert("Gagal upload bos. Cek console.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id: string, imageUrl: string) => {
    if (!confirm("Yakin mau hapus project ini?")) return;

    try {
      const fileName = imageUrl.split('/').pop();
      if (fileName) {
        await supabase.storage.from('portfolio-images').remove([fileName]);
      }
      
      await supabase.from('projects').delete().eq('id', id);
      fetchProjects();
    } catch (error) {
      console.error("Error deleting:", error);
    }
  };

  if (isLoading) return <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center text-white">Loading...</div>;

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white p-6 md:p-12 relative overflow-hidden">
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6 bg-white/[0.02] p-6 rounded-3xl border border-white/5 backdrop-blur-xl">
          <div className="flex items-center gap-4">
            <Link href="/" className="w-12 h-12 rounded-xl overflow-hidden relative border border-white/10">
              <Image src="/logo.svg" alt="KF Logo" fill className="object-contain bg-black/50 p-2" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Kanzul's Command Center</h1>
              <p className="text-gray-400 text-sm">Manage your premium portfolio entries</p>
            </div>
          </div>
          <button onClick={handleLogout} className="px-6 py-2.5 bg-red-500/10 text-red-500 hover:bg-red-500/20 rounded-full text-sm font-semibold transition-colors border border-red-500/20">
            Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-1 bg-white/[0.01] border border-white/5 rounded-[2rem] p-8 h-fit shadow-2xl backdrop-blur-3xl">
            <h2 className="text-xl font-bold mb-6">Add New Project</h2>
            <form onSubmit={handleUpload} className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">Project Title</label>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500/50 transition-colors" placeholder="e.g. Fintech Dashboard UI" />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500/50 transition-colors appearance-none">
                  <option value="Web Dev">Full-Stack Web</option>
                  <option value="UI/Graphic">UI/UX & Design</option>
                  <option value="Video">Motion & Video</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">Project Thumbnail</label>
                <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] || null)} required className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-white file:text-black hover:file:bg-gray-200" />
              </div>

              <button type="submit" disabled={isUploading} className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-3.5 rounded-xl transition-colors disabled:opacity-50 mt-4">
                {isUploading ? "Uploading..." : "Publish Project"}
              </button>
            </form>
          </motion.div>

          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold mb-6 px-2">Published Works ({projects.length})</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {projects.map((project) => (
                <motion.div key={project.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="group relative rounded-2xl overflow-hidden border border-white/10 bg-zinc-900 aspect-video">
                  <Image src={project.image_url} alt={project.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-5">
                    <span className="text-[10px] font-bold tracking-wider text-indigo-400 uppercase mb-1">{project.category}</span>
                    <h3 className="text-lg font-bold text-white leading-tight">{project.title}</h3>
                  </div>
                  <button onClick={() => handleDelete(project.id, project.image_url)} className="absolute top-3 right-3 w-8 h-8 bg-red-500/80 hover:bg-red-500 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </motion.div>
              ))}
              
              {projects.length === 0 && (
                <div className="col-span-full py-20 text-center border-2 border-dashed border-white/10 rounded-3xl text-gray-500">
                  No projects uploaded yet. Start engineering your portfolio.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}