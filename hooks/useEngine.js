'use client';
import { useEffect } from 'react';
import { HERO, PROJECTS } from '@/lib/data';

/*
  The scroll/camera engine. One requestAnimationFrame loop drives:
  - the arrival dolly (hero), gold dust and the intro fly-in
  - the "step inside" arch portal
  - the 3D gallery corridor
  - marquees, progress bar, cursor
  Scroll is smoothed with a frame-rate-independent lerp, and the scene only
  re-renders when scroll or mouse actually change. Objects that reach the
  camera plane are hidden outright — letting them pass through it is what
  causes 3D flicker in browsers.
*/
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const ss = (t) => t * t * (3 - 2 * t);
export const r2 = (v) => Math.round(v * 100) / 100;
const easeOut = (t) => 1 - (1 - t) ** 3;
const pad = (n) => String(n).padStart(2, '0');

export default function useEngine(activeRef) {
  useEffect(() => {
    const $ = (s) => document.querySelector(s);
    const N = PROJECTS.length, D = 1150;
    const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
    const body = document.body;
    let alive = true;

    const home = $('#home'), portal = $('#portal'), walk = $('#walk');
    const hw = $('#hw'), cw = $('#cw'), planObj = $('#planObj');
    const hObjs = [...hw.querySelectorAll('.obj[data-i]')];
    const cards = [...cw.querySelectorAll('.card')];
    const hb = [...document.querySelectorAll('#rail button')];
    const endwall = $('#endwall'), wcap = $('#wcap'), wnum = $('#wnum'), wmeta = $('#wmeta'), wtitle = $('#wtitle'), wlead = $('#wlead');
    const pwin = $('#pwin'), pimg = pwin.querySelector('img');
    const ht = $('#ht'), hint = $('#hint'), hveil = $('#hveil'), bar = $('#bar'), nav = $('#nav');
    const ptop = $('#ptop'), pline = $('#pline'), pcap = $('#pcap'), floor = $('#floor');
    const cur = $('#cur'), ring = $('#ring'), ringT = $('#ringT');

    /* ---------- loader ---------- */
    let ready = false;
    {
      const ims = [...hw.querySelectorAll('img'), ...cards.slice(0, 3).map((c) => c.querySelector('img'))].filter((i) => !i.complete);
      let n = 0; const tot = Math.max(1, ims.length); const fill = $('#lfill');
      let gone = false;
      const go = () => { if (gone || !alive) return; gone = true; fill.style.transform = 'scaleX(1)';
        setTimeout(() => { $('#loader')?.classList.add('done'); body.classList.add('ready'); ready = true; }, RM ? 0 : 400); };
      const step = () => { n++; fill.style.transform = `scaleX(${Math.min(1, n / tot)})`; if (n >= tot) go(); };
      ims.forEach((i) => { i.addEventListener('load', step, { once: true }); i.addEventListener('error', step, { once: true }); });
      if (!ims.length) go();
      setTimeout(go, 3500);
    }

    /* ---------- gold dust ---------- */
    const dc = $('#dust'), dctx = dc.getContext('2d'), DPR = Math.min(2, devicePixelRatio || 1);
    let goldC = '#9f7c3a';
    const DP = Array.from({ length: innerWidth < 600 ? 40 : 80 }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2.2 - 1.1, z: Math.random(), s: Math.random() * 1.5 + .5, v: Math.random() * .05 + .015, a: Math.random() * .5 + .25, ph: Math.random() * 6.3 }));
    const sizeDust = () => { dc.width = Math.round(innerWidth * DPR); dc.height = Math.round(innerHeight * DPR); goldC = getComputedStyle($('#gc')).color; };
    let intro = 0;

    /* ---------- state ---------- */
    let sy = scrollY, cy = scrollY, mx = 0, my = 0, tmx = 0, tmy = 0, vw = innerWidth, vh = innerHeight, active = -1;
    let px = -200, py = -200, rx = -200, ry = -200;
    let heroTop = 0, heroH = 1, walkTop = 0, walkH = 1, portalTop = 0, portalH = 1, lastKey = '';
    const measure = () => {
      vw = innerWidth; vh = innerHeight;
      heroTop = home.getBoundingClientRect().top + scrollY; heroH = home.offsetHeight;
      walkTop = walk.getBoundingClientRect().top + scrollY; walkH = walk.offsetHeight;
      portalTop = portal.getBoundingClientRect().top + scrollY; portalH = portal.offsetHeight;
      sizeDust(); lastKey = '';
    };
    measure();
    let rw = vw;
    const onResize = () => { if (Math.abs(innerWidth - rw) > 2 || Math.abs(innerHeight - vh) > 140) { rw = innerWidth; measure(); } else { vh = innerHeight; } };
    const onScroll = () => { sy = scrollY; };
    const onMove = (e) => { tmx = e.clientX / vw - .5; tmy = e.clientY / vh - .5; px = e.clientX; py = e.clientY; };
    addEventListener('resize', onResize);
    addEventListener('load', measure);
    addEventListener('scroll', onScroll, { passive: true });
    const ro = new ResizeObserver(() => measure()); ro.observe(document.querySelector('main'));
    if (FINE && !RM) { body.classList.add('cursor-on'); addEventListener('pointermove', onMove, { passive: true }); }

    const side = (i) => (i % 2 ? 1 : -1);
    const cardX = (i) => side(i) * (vw < 900 ? vw * .1 : Math.min(vw * .25, 380));
    const cardRY = (i) => side(i) * -(vw < 900 ? 12 : 34);
    const fadeZ = (rel) => (rel > -90 ? 0 : rel < -2600 ? 0 : rel < -2100 ? (rel + 2600) / 500 : rel > -300 ? (-90 - rel) / 210 : 1);
    const put = (el, tf, op) => {
      if (op <= 0.01) { if (el._v !== 0) { el.style.visibility = 'hidden'; el._v = 0; } return; }
      if (el._v !== 1) { el.style.visibility = 'visible'; el._v = 1; }
      el.style.transform = tf; el.style.opacity = r2(op);
    };

    /* ---------- dust ---------- */
    function dust(dt, hp, now) {
      const W = innerWidth, Hh = innerHeight;
      dctx.setTransform(DPR, 0, 0, DPR, 0, 0); dctx.clearRect(0, 0, W, Hh);
      const zoom = 1 + ss(hp) * 2.4, fade = (1 - hp * .9) * easeOut(intro);
      if (fade <= 0) return; dctx.fillStyle = goldC;
      for (const p of DP) {
        p.y -= p.v * dt * (.4 + p.z); if (p.y < -1.15) { p.y = 1.15; p.x = Math.random() * 2 - 1; }
        const k = (.55 + p.z * .9) * zoom;
        const X = W / 2 + p.x * W * .56 * k - mx * 60 * p.z + Math.sin(now / 1700 + p.ph) * 6;
        const Y = Hh / 2 + p.y * Hh * .56 * k - my * 40 * p.z;
        dctx.globalAlpha = p.a * fade * (.6 + .4 * Math.sin(now / 900 + p.ph));
        dctx.beginPath(); dctx.arc(X, Y, p.s * (.5 + p.z * .9), 0, 6.283); dctx.fill();
      }
    }

    /* ---------- marquees ---------- */
    const MQ = [...document.querySelectorAll('.mq')].map((el) => ({ el, x: 0, dir: +el.dataset.dir, vis: false, w: 0 }));
    const mqIO = new IntersectionObserver((es) => es.forEach((e) => { const m = MQ.find((q) => q.el.parentElement === e.target); if (m) { m.vis = e.isIntersecting; m.w = m.el.scrollWidth / 2; } }));
    MQ.forEach((m) => mqIO.observe(m.el.parentElement));
    let lastSy = scrollY, vel = 0;
    function marquee(dt) {
      const d = scrollY - lastSy; lastSy = scrollY; vel += (Math.abs(d) / Math.max(dt, .001) - vel) * .1;
      for (const m of MQ) {
        if (!m.vis || !m.w) continue;
        m.x -= m.dir * (40 + Math.min(vel, 4000) * .25) * dt * (RM ? 0 : 1);
        if (m.x < -m.w) m.x += m.w; if (m.x > 0) m.x -= m.w;
        m.el.style.transform = `translate3d(${r2(m.x)}px,0,0)`;
      }
    }

    /* ---------- render ---------- */
    function render() {
      const mxr = RM ? 0 : mx, myr = RM ? 0 : my;
      if (cy < heroTop + heroH) {
        const hp = clamp((cy - heroTop) / (heroH - vh), 0, 1), camZ = ss(hp) * 1420, small = vw < 600;
        const fly = 1 - easeOut(intro);
        hw.style.transform = `rotateX(${r2(myr * -4 + fly * 10)}deg) rotateY(${r2(mxr * 6 + hp * 4 - fly * 22)}deg) translate3d(${r2(mxr * -30)}px,${r2(myr * -20)}px,${r2(camZ - fly * 1700)}px)`;
        put(planObj, `translate(-50%,-50%) translate3d(0,0,-2300px) rotateX(${r2(8 - hp * 8)}deg) scale(${small ? 1.9 : 1})`, (small ? .28 : .55) * clamp(1 - hp * 1.4, 0, 1));
        hObjs.forEach((o, i) => {
          const h = HERO[i], rel = h[3] + camZ, k = small ? 1.9 : 1, w = h[4] * k;
          const sc = 1100 / Math.max(60, 1100 - rel), half = w * sc / 2;
          const cen = Math.abs(h[1] * sc) - half < (small ? 44 : 34) && Math.abs(h[2] * sc) < 26;
          const gate = cen ? clamp(hp * 5 - .25, 0, 1) : 1;
          if (o._w !== w) { o.style.width = w + 'vw'; o._w = w; }
          put(o, `translate(-50%,-50%) translate3d(${r2(h[1] * vw / 100)}px,${r2(h[2] * vh / 100)}px,${h[3]}px) rotateY(${h[5]}deg)`,
            (i === 0 ? clamp(1 - (rel + 140) / 200, 0, 1) : fadeZ(rel)) * gate);
        });
        ht.style.opacity = r2(clamp(1 - hp * 4, 0, 1));
        ht.style.transform = `translate3d(0,${r2(-hp * 110)}px,0) scale(${r2(1 + hp * .5)})`;
        hint.style.opacity = r2(clamp(1 - hp * 8, 0, 1));
        hveil.style.opacity = r2(clamp((hp - .84) / .16, 0, 1));
      }
      if (cy + vh > portalTop && cy < portalTop + portalH) {
        const pp = clamp((cy - portalTop) / (portalH - vh), 0, 1), e = ss(clamp(pp * 1.35, 0, 1));
        const w0 = vw < 600 ? vw * .62 : Math.min(vw * .3, 360), h0 = Math.min(w0 * 1.5, vh * .58);
        const w = w0 + (vw - w0) * e, h = h0 + (vh - h0) * e, sx = (vw - w) / 2, t = (vh - h) / 2, b = vh - t - h, rr = (w0 / 2) * (1 - e);
        pwin.style.clipPath = `inset(${r2(t)}px ${r2(sx)}px ${r2(b)}px ${r2(sx)}px round ${r2(rr)}px ${r2(rr)}px 0 0)`;
        pimg.style.transform = `scale(${r2(1.4 - .4 * e)}) translate3d(${r2(mxr * -14)}px,${r2(myr * -10)}px,0)`;
        const o = r2(clamp(1 - e * 2.4, 0, 1)); ptop.style.opacity = o; pline.style.opacity = o;
        const pc = clamp((e - .82) / .18, 0, 1); pcap.style.opacity = r2(pc); pcap.style.transform = `translate3d(0,${r2((1 - pc) * 24)}px,0)`;
      }
      if (cy + vh > walkTop && cy < walkTop + walkH) {
        const wp = clamp((cy - walkTop) / (walkH - vh), 0, 1), f = wp * N, i0 = Math.floor(f), t = ss(f - i0), i1 = i0 + 1;
        // camera aim per stop: turn toward the piece and frame it just right of centre (opposite the caption);
        // the stop after the last piece is the end wall, straight ahead
        const near = vw < 600 ? 300 : 390, small = vw < 900;
        const aim = (i) => {
          if (i >= N) return [0, 0];
          const th = side(i) * (small ? 10 : 28) * Math.PI / 180, T = (small ? 0 : vw * .13) * (1000 + near) / 1000;
          return [(T + near * Math.sin(th)) / Math.cos(th) - cardX(i), th];
        };
        const A = aim(i0), B = aim(i1), tx = A[0] + (B[0] - A[0]) * t, th = A[1] + (B[1] - A[1]) * t, camZ = f * D - near;
        cw.style.transform = `rotateX(${r2(myr * -3 + 2)}deg) rotateY(${r2(th * 180 / Math.PI + mxr * 5)}deg) translate3d(${r2(tx + mxr * -36)}px,${r2(myr * -20 + 30)}px,${r2(camZ)}px)`;
        floor.style.backgroundPosition = `0 ${r2(camZ * .35)}px`;
        wcap.style.opacity = r2(clamp((N - .45 - f) / .25, 0, 1)); wcap.style.pointerEvents = f > N - .5 ? 'none' : '';
        cards.forEach((c, i) => {
          const z = -i * D, rel = z + camZ, o = fadeZ(rel);
          put(c, `translate(-50%,-50%) translate3d(${r2(cardX(i))}px,0,${z}px) rotateY(${cardRY(i)}deg)`, o);
          c.style.pointerEvents = o > .6 ? 'auto' : 'none';
        });
        { const z = -N * D - 200; put(endwall, `translate(-50%,-50%) translate3d(0,-20px,${z}px)`, fadeZ(z + camZ)); endwall.style.pointerEvents = f > N - .4 ? 'auto' : 'none'; }
        const a = Math.min(N - 1, Math.round(f));
        if (a !== active) {
          active = a; activeRef.current = a;
          hb.forEach((b, j) => b.classList.toggle('on', j === a));
          cards.forEach((c, j) => c.classList.toggle('lit', j === a));
          const P = PROJECTS[a];
          wnum.textContent = pad(a + 1); wmeta.textContent = `${P.ty} · ${P.st} · ${P.area}`; wtitle.textContent = P.t; wlead.textContent = P.lead;
          wcap.classList.remove('swap'); void wcap.offsetWidth; wcap.classList.add('swap');
        }
      }
      bar.style.transform = `scaleX(${r2(cy / Math.max(1, document.documentElement.scrollHeight - vh))})`;
      nav.classList.toggle('solid', cy > heroTop + heroH - vh * 1.1);
    }

    let last = performance.now(), raf = 0;
    function frame(now) {
      if (!alive) return;
      const dt = Math.min(.1, (now - last) / 1000) || .016; last = now;
      cy += (sy - cy) * (RM ? 1 : 1 - Math.exp(-dt * 6)); if (Math.abs(sy - cy) < .3) cy = sy;
      const km = 1 - Math.exp(-dt * 3.2); mx += (tmx - mx) * km; my += (tmy - my) * km;
      if (FINE && !RM) {
        const kc = 1 - Math.exp(-dt * 12); rx += (px - rx) * kc; ry += (py - ry) * kc;
        cur.style.transform = `translate3d(${px}px,${py}px,0)`; ring.style.transform = `translate3d(${r2(rx)}px,${r2(ry)}px,0)`;
      }
      if (ready && intro < 1) intro = RM ? 1 : Math.min(1, intro + dt / 2.8);
      if (cy < heroTop + heroH && !RM) dust(dt, clamp((cy - heroTop) / (heroH - vh), 0, 1), now);
      marquee(dt);
      const key = Math.round(cy) + '|' + r2(mx) + '|' + r2(my) + '|' + vw + '|' + vh + '|' + r2(intro);
      if (key !== lastKey) { lastKey = key; render(); }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    /* ---------- reveal on scroll (also for content added later) ---------- */
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .06, rootMargin: '0px 0px -5% 0px' });
    const watch = (root) => root.querySelectorAll?.('.rise:not(.in),.tile:not(.in)').forEach((el) => io.observe(el));
    watch(document);
    const mo = new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) { if (n.matches?.('.rise,.tile')) io.observe(n); watch(n); } })));
    mo.observe(document.body, { childList: true, subtree: true });

    /* ---------- count-up ---------- */
    const cuIO = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return; cuIO.unobserve(e.target);
      const el = e.target, to = +el.dataset.to, dec = String(to).includes('.') ? 1 : 0, t0 = performance.now();
      const tick = (n) => { const k = Math.min(1, (n - t0) / 1600); el.textContent = (to * easeOut(k)).toFixed(dec) + (el.dataset.suffix || ''); if (k < 1) requestAnimationFrame(tick); };
      if (!RM) requestAnimationFrame(tick);
    }), { threshold: .6 });
    document.querySelectorAll('[data-to]').forEach((el) => cuIO.observe(el));

    /* ---------- pointer niceties: cursor label, magnetic buttons, tilt ---------- */
    const onOver = (e) => { const t = e.target.closest?.('[data-cur]'); if (t) { ring.classList.add('big'); ringT.textContent = t.dataset.cur; } };
    const onOut = (e) => { const t = e.target.closest?.('[data-cur]'); if (t && !t.contains(e.relatedTarget)) ring.classList.remove('big'); };
    const onPM = (e) => {
      const m = e.target.closest?.('[data-mag]');
      if (m) { const r = m.getBoundingClientRect(); m.style.translate = `${r2((e.clientX - (r.left + r.width / 2)) * .28)}px ${r2((e.clientY - (r.top + r.height / 2)) * .32)}px`; m._mag = 1; }
      const c = e.target.closest?.('.card,[data-tilt]');
      if (c) {
        const mt = c.matches('.card') ? c.querySelector('.mount') : c, r = mt.getBoundingClientRect();
        const dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5;
        if (c.matches('.card')) { mt.style.setProperty('--ry', r2(dx * 14) + 'deg'); mt.style.setProperty('--rx', r2(-dy * 11) + 'deg'); mt.style.setProperty('--mx', r2((dx + .5) * 100) + '%'); mt.style.setProperty('--my', r2((dy + .5) * 100) + '%'); }
        else mt.style.transform = `rotateX(${r2(-dy * 8)}deg) rotateY(${r2(dx * 10)}deg)`;
      }
    };
    const onPL = (e) => {
      const m = e.target.closest?.('[data-mag]'); if (m && !m.contains(e.relatedTarget)) m.style.translate = '';
      const c = e.target.closest?.('.card,[data-tilt]');
      if (c && !c.contains(e.relatedTarget)) { if (c.matches('.card')) { const mt = c.querySelector('.mount'); mt.style.setProperty('--ry', '0deg'); mt.style.setProperty('--rx', '0deg'); } else c.style.transform = ''; }
    };
    if (FINE && !RM) {
      document.addEventListener('pointerover', onOver); document.addEventListener('pointerout', onOut);
      document.addEventListener('pointermove', onPM, { passive: true }); document.addEventListener('pointerout', onPL);
    }

    /* ---------- active nav link ---------- */
    const navIO = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) document.querySelectorAll('#links a').forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
    ['about', 'projects', 'experience', 'skills', 'studio', 'contact'].forEach((id) => { const el = document.getElementById(id); if (el) navIO.observe(el); });

    return () => {
      alive = false; cancelAnimationFrame(raf);
      removeEventListener('resize', onResize); removeEventListener('load', measure); removeEventListener('scroll', onScroll); removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver); document.removeEventListener('pointerout', onOut);
      document.removeEventListener('pointermove', onPM); document.removeEventListener('pointerout', onPL);
      [ro, mqIO, io, mo, cuIO, navIO].forEach((o) => o.disconnect());
      body.classList.remove('cursor-on', 'ready');
    };
  }, [activeRef]);
}
