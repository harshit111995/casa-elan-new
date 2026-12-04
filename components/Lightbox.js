'use client';
import { BASE } from '@/lib/base';
import { useEffect, useRef } from 'react';

/* Full-screen image viewer: arrows, keyboard, swipe. */
export default function Lightbox({ list, i, setI, onClose }) {
  const x = list[i];
  const tx = useRef(null);
  const close = useRef(null);
  const many = list.length > 1;
  const step = (d) => setI((i + d + list.length) % list.length);

  useEffect(() => { close.current?.focus({ preventScroll: true }); }, []);

  return (
    <div className="lb show" role="dialog" aria-modal="true" aria-label="Image viewer"
      onClick={(e) => { if (e.target === e.currentTarget || e.target.tagName === 'FIGURE') onClose(); }}
      onTouchStart={(e) => { tx.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { if (tx.current == null) return; const d = e.changedTouches[0].clientX - tx.current; if (Math.abs(d) > 50 && many) step(d < 0 ? 1 : -1); tx.current = null; }}>
      <button ref={close} className="x" aria-label="Close image" onClick={onClose}>×</button>
      <figure><img key={x[0]} src={`${BASE}/img/${x[0]}.jpg`} alt={x[1]} /></figure>
      <div className="bar">
        <span>{x[1]} · {i + 1} / {list.length}</span>
        <button aria-label="Previous image" style={{ visibility: many ? 'visible' : 'hidden' }} onClick={() => step(-1)}>←</button>
        <button aria-label="Next image" style={{ visibility: many ? 'visible' : 'hidden' }} onClick={() => step(1)}>→</button>
      </div>
    </div>
  );
}
