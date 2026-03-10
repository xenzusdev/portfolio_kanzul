"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", service: "web", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSuccess(true);
      setFormData({ name: "", email: "", service: "web", message: "" });
      setIsSubmitting(false);
      setTimeout(() => setIsSuccess(false), 5000);
    }, 2000);
  };

  return (
    <section id="contact" className="pt-24 md:pt-32 pb-16 md:pb-24 px-5 md:px-12 max-w-4xl mx-auto flex flex-col justify-center z-10 relative bg-[#0A0A0A]">
      <div className="text-center mb-10 md:mb-12">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Let's Build Something</h2>
        <p className="text-gray-400 text-base md:text-lg max-w-xl mx-auto">
          Got a project in mind? Drop me a message and let's discuss how I can leverage design and code to elevate your brand.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-white/[0.01] backdrop-blur-3xl border border-white/10 rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-[inset_0_0_20px_rgba(255,255,255,0.02),0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden group"
      >
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-32 bg-indigo-500/10 blur-[50px] pointer-events-none" />
        
        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300 ml-1">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-black/60 border border-white/5 rounded-2xl px-5 py-4 text-white text-base focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-white/20 transition-all duration-300 placeholder:text-gray-700 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)]"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300 ml-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-black/60 border border-white/5 rounded-2xl px-5 py-4 text-white text-base focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-white/20 transition-all duration-300 placeholder:text-gray-700 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)]"
                placeholder="john@agency.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Service Needed</label>
            <div className="relative">
              <select 
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full bg-black/60 border border-white/5 rounded-2xl px-5 py-4 text-white text-base focus:outline-none focus:border-white/20 transition-all duration-300 appearance-none cursor-pointer shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)]"
              >
                <option value="web">Full-Stack Web Engineering</option>
                <option value="design">UI/UX & Premium Design</option>
                <option value="video">Motion & Video Editing</option>
              </select>
              <svg className="w-5 h-5 text-gray-500 absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full bg-black/60 border border-white/5 rounded-2xl px-5 py-4 text-white text-base focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-white/20 transition-all duration-300 placeholder:text-gray-700 resize-none shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)]"
              placeholder="Tell me brief about your premium project ideas..."
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-white text-black font-bold py-4 rounded-2xl hover:bg-gray-200 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4 text-base shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] active:scale-[0.98] transform"
          >
            {isSubmitting ? (
              <span className="animate-pulse">Sending Inquiry...</span>
            ) : isSuccess ? (
              <span className="text-green-600">Message Sent Successfully!</span>
            ) : (
              "Send Inquiry"
            )}
          </button>
        </form>
      </motion.div>
    </section>
  );
}