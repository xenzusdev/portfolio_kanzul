import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Expertise from "@/components/Expertise";
import Portfolio from "@/components/Portfolio";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col bg-[#0A0A0A]">
      <Navbar />
      <Hero />
      <Expertise />
      <Portfolio />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}