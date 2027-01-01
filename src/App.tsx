import { lazy, Suspense } from "react";
import { About } from "./components/About";
import { BlueprintGrid } from "./components/BlueprintGrid";
import { Contact } from "./components/Contact";
import { CursorAvatar } from "./components/CursorAvatar";
import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Process } from "./components/Process";
import { Projects } from "./components/Projects";
import { Services } from "./components/Services";
import { useScrollReveal } from "./hooks/useScrollReveal";
import { useSmoothScroll } from "./hooks/useSmoothScroll";

const HeroParticles = lazy(() => import("./components/HeroParticles"));

export function App() {
  useSmoothScroll();
  useScrollReveal();

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#09090B] text-[#F4F4F5]">
      {/* z-index: 0 background layers (Three.js Hero particles + Blueprint 1px grid) */}
      <Suspense fallback={null}>
        <HeroParticles />
      </Suspense>
      <BlueprintGrid />

      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Services />
        <Projects />
        <Process />
        <About />
        <Faq />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
      <CursorAvatar />
    </div>
  );
}

export default App;
