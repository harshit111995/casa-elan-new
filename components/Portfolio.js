'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import useEngine from '@/hooks/useEngine';
import ProjectPage from './ProjectPage';
import Lightbox from './Lightbox';
import { Chrome, Nav, Hero, Portal, About, Marquee, Projects, Experience, Skills, Studio, Contact, Footer } from './Sections';

export default function Portfolio() {
  const activeRef = useRef(0);
  const lastFocus = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [project, setProject] = useState(null); // { k, from }
  const [lightbox, setLightbox] = useState(null); // { list, i }

  useEngine(activeRef);

  const openProject = useCallback((k, from = null) => {
    if (!lastFocus.current) lastFocus.current = document.activeElement;
    setProject({ k, from });
  }, []);
  const closeProject = useCallback(() => {
    setProject(null);
    lastFocus.current?.focus?.({ preventScroll: true }); lastFocus.current = null;
  }, []);
  const openLightbox = useCallback((list, i) => setLightbox({ list, i }), []);

  // lock page scroll under overlays; menu state on body for the CSS
  useEffect(() => {
    document.documentElement.style.overflow = project || lightbox ? 'hidden' : '';
    document.getElementById('ring')?.classList.remove('big');
  }, [project, lightbox]);
  useEffect(() => { document.body.classList.toggle('menu-open', menuOpen); }, [menuOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (lightbox) {
        const L = lightbox.list.length;
        if (e.key === 'Escape') setLightbox(null);
        if (e.key === 'ArrowRight') setLightbox({ ...lightbox, i: (lightbox.i + 1) % L });
        if (e.key === 'ArrowLeft') setLightbox({ ...lightbox, i: (lightbox.i - 1 + L) % L });
        return;
      }
      if (e.key !== 'Escape') return;
      if (project) closeProject(); else if (menuOpen) setMenuOpen(false);
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [lightbox, project, menuOpen, closeProject]);

  return (
    <>
      <Chrome />
      <Nav menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <Hero />
        <Portal />
        <About />
        <Marquee words={['Residential', <em key="c">Commercial</em>, 'Interiors', <em key="l">Landscape</em>, 'Technical drawing']} dir={1} />
        <Projects openProject={openProject} activeRef={activeRef} />
        <Experience openLightbox={openLightbox} />
        <Skills />
        <Studio openLightbox={openLightbox} />
        <Marquee words={['Sketch', <em key="m">Model</em>, 'Paint', <em key="p">Photograph</em>, 'Build']} dir={-1} />
        <Contact />
      </main>
      <Footer />
      {project && (
        <ProjectPage k={project.k} from={project.from} onClose={closeProject}
          onNav={(k) => setProject({ k, from: null })} onZoom={openLightbox} />
      )}
      {lightbox && (
        <Lightbox list={lightbox.list} i={lightbox.i} setI={(i) => setLightbox({ ...lightbox, i })} onClose={() => setLightbox(null)} />
      )}
    </>
  );
}
