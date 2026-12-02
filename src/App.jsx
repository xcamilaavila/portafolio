import { useCallback, useEffect, useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Tools from './components/Tools';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Modal from './components/Modal';

/* Aparecer suavemente al desplazarse */
const REVEAL = '.hero__text, .hero__board, .section__eyebrow, .section__title, .about__photo, .about__text, .about__stats, .skills__label, .skill-card, .filters, .stage, .tool-group, .contact__text, .contact__links';

export default function App() {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll(REVEAL));
    els.forEach((el) => el.classList.add('reveal'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if ('IntersectionObserver' in window && !reduce) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { threshold: 0.12 });
      els.forEach((el) => io.observe(el));
      return () => io.disconnect();
    }
    els.forEach((el) => el.classList.add('in'));
  }, []);

  return (
    <>
      <div className="grain"></div>
      <Nav />
      <main id="top">
        <Hero />
        <About />
        <Projects onOpen={setOpen} />
        <Tools />
        <Contact />
      </main>
      <Footer />
      {open && <Modal project={open} onClose={close} />}
    </>
  );
}
