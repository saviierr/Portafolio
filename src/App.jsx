import { useEffect } from 'react';
import Cabecera from './components/Cabecera';
import Portada from './components/Portada';
import Proyectos from './components/Proyectos';
import Footer from './components/layout/Footer';
import About from './components/sections/About';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Contact from './components/sections/Contact';

/* Scroll reveal — mirrors the reference design's useReveal hook */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function App() {
  useReveal();

  return (
    <div className="min-h-full">
      <Cabecera />
      <main>
        <Portada />
        <Proyectos />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
