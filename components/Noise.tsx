"use client";

export default function Noise() {
  return (
    <div 
      className="pointer-events-none fixed inset-0 z-[100] h-full w-full opacity-[0.035]" 
      style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }}
    />
  );
}