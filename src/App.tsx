import { About } from "./components/About";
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

export function App() {
  useScrollReveal();

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#09090B] text-[#F4F4F5]">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Process />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <CursorAvatar />
    </div>
  );
}

export default App;
