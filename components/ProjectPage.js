'use client';
import { BASE } from '@/lib/base';
import { useLayoutEffect, useRef } from 'react';
import { PROJECTS } from '@/lib/data';

const img = (n) => `${BASE}/img/${n}.jpg`;
const pad = (n) => String(n).padStart(2, '0');
const N = PROJECTS.length;

/* Full project page. When opened from a card, the clicked image expands
   into the page header (a FLIP transition), then the title fades in. */
export default function ProjectPage({ k, from, onClose, onNav, onZoom }) {
  const modal = useRef(null);
  const hero = useRef(null);
  const p = PROJECTS[k];
  const list = p.g.flatMap((g) => g[1]);

  useLayoutEffect(() => {
    const m = modal.current; m.scrollTop = 0; m.classList.remove('live');
    const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hi = hero.current.querySelector('img'), tr = hero.current.getBoundingClientRect();
    const fr = from?.getBoundingClientRect();
    let clone, raf;
    if (fr && fr.width > 20 && !RM && fr.bottom > 0 && fr.top < innerHeight) {
      hi.style.opacity = 0;
      clone = document.createElement('img'); clone.src = from.currentSrc || from.src; clone.className = 'flip';
      Object.assign(clone.style, { left: fr.left + 'px', top: fr.top + 'px', width: fr.width + 'px', height: fr.height + 'px' });
      document.body.appendChild(clone);
      const an = clone.animate(
        [{ left: fr.left + 'px', top: fr.top + 'px', width: fr.width + 'px', height: fr.height + 'px' },
         { left: tr.left + 'px', top: tr.top + 'px', width: tr.width + 'px', height: tr.height + 'px' }],
        { duration: 950, easing: 'cubic-bezier(.77,0,.18,1)', fill: 'forwards' });
      m.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, fill: 'both' });
      an.onfinish = () => { hi.style.opacity = 1; raf = requestAnimationFrame(() => { clone.remove(); m.classList.add('live'); }); };
    } else {
      hi.style.opacity = 1;
      raf = requestAnimationFrame(() => requestAnimationFrame(() => m.classList.add('live')));
    }
    m.querySelector('.close')?.focus({ preventScroll: true });
    return () => { cancelAnimationFrame(raf); clone?.remove(); };
  }, [k, from]);

  let idx = 0;
  return (
    <div className="modal show" ref={modal} role="dialog" aria-modal="true" aria-labelledby="mTitle">
      <button className="close" data-mag aria-label="Close project" onClick={onClose}>×</button>
      <div className="mbox">
        <div className="mhero" ref={hero}>
          <img src={img(p.cover)} alt={p.t} />
          <div className="mtitle"><div className="num">Project {pad(k + 1)} of {pad(N)}</div><h2 id="mTitle">{p.t}</h2></div>
        </div>
        <div className="mbody" key={k}>
          <div className="meta"><span>Type<b>{p.ty}</b></span><span>Context<b>{p.st}</b></span><span>Scale<b>{p.area}</b></span></div>
          <div className="mdesc">{p.d.map((x, i) => <p key={i}>{x}</p>)}</div>
          {p.g.map((g) => (
            <div className="grp" key={g[0]}>
              <h3>{g[0]}</h3>
              <div className="masonry">
                {g[1].map((x) => { const i = idx++; return (
                  <button key={x[0]} className="tile" data-cur="Zoom" onClick={() => onZoom(list, i)}>
                    <figure style={{ margin: 0 }}><div className="mount"><img src={img(x[0])} alt={x[1]} loading="lazy" /></div><figcaption>{x[1]}</figcaption></figure>
                  </button>); })}
              </div>
            </div>
          ))}
          <div className="mnav">
            <button data-mag onClick={() => onNav((k + N - 1) % N)}><small>Previous project</small><span>← {PROJECTS[(k + N - 1) % N].t}</span></button>
            <button data-mag className="nx" onClick={() => onNav((k + 1) % N)}><small>Next project</small><span>{PROJECTS[(k + 1) % N].t} →</span></button>
          </div>
        </div>
      </div>
    </div>
  );
}
