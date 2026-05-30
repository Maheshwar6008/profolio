import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import ParticlesBackground from "@/components/ParticlesBackground";

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <ParticlesBackground />
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      
      <footer className="py-8 text-center text-sm text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 backdrop-blur-md">
        <p>© {new Date().getFullYear()} Maheshwar Kumar Priy. All rights reserved.</p>
      </footer>
    </main>
  );
}
