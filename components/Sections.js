'use client';
import { BASE } from '@/lib/base';
import { useMemo, useState } from 'react';
import { PROJECTS, STUDIO, SOFTWARE, COMPETENCES, WORKING_STYLE, LANGUAGES, HERO } from '@/lib/data';
import { SplitWords, SplitChars } from './Split';
import EnquiryForm from './EnquiryForm';
import { CALENDLY_URL, CONTACT } from '@/lib/config';

const img = (n) => `${BASE}/img/${n}.jpg`;
const pad = (n) => String(n).padStart(2, '0');
const N = PROJECTS.length;
const LINKS = [['about', 'About'], ['projects', 'Projects'], ['experience', 'Experience'], ['skills', 'Skills'], ['studio', 'Studio'], ['contact', 'Contact']];

export function Chrome() {
  return (
    <>
      <div id="loader" aria-hidden="true"><div className="brand gold">The Casa Elan</div><div className="track"><div className="fill" id="lfill" /></div></div>
      <div className="cur" id="cur" /><div className="ring" id="ring"><span id="ringT">View</span></div>
      <div id="bar" />
    </>
  );
}

export function Nav({ menuOpen, setMenuOpen }) {
  return (
    <>
      <nav id="nav" aria-label="Main">
        <a className="sig brand gold" href="#home">The Casa Elan</a>
        <div className="links" id="links">{LINKS.map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}</div>
        <a className="ncta" href="#contact" data-mag>Enquire</a>
        <button className="menu-btn" data-mag aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><i /><i /></button>
      </nav>
      <div className="sheet" aria-label="Menu" onClick={(e) => { if (e.target.closest('a')) setMenuOpen(false); }}>
        {LINKS.map(([id, l], i) => <a key={id} href={`#${id}`}><span>{pad(i + 1)}</span>{l}</a>)}
        <div className="sm"><a className="btn-gold" href={CALENDLY_URL || '#enquire'} {...(CALENDLY_URL ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>Book an appointment</a><span>{CONTACT.email}</span><span>{CONTACT.phone}</span></div>
      </div>
    </>
  );
}

export function Hero() {
  return (
    <section id="home" className="scene" aria-label="Introduction">
      <div className="stage">
        <div className="world" id="hw">
          <div className="obj" id="planObj">
            <svg className="plan" viewBox="0 0 1500 800" aria-hidden="true">
              <rect x="150" y="120" width="1200" height="560" /><rect className="d2" x="170" y="140" width="1160" height="520" />
              <line x1="560" y1="140" x2="560" y2="660" /><line x1="940" y1="140" x2="940" y2="660" /><line className="d2" x1="170" y1="420" x2="560" y2="420" /><line className="d2" x1="940" y1="380" x2="1330" y2="380" />
              <path className="d3" d="M560 300 A90 90 0 0 1 650 390" /><path className="d3" d="M940 500 A90 90 0 0 0 850 590" /><path className="d3" d="M380 420 A80 80 0 0 0 300 500" />
              <path className="d2" d="M690 660 L690 480 A60 60 0 0 1 810 480 L810 660" /><circle className="d3" cx="750" cy="300" r="70" /><circle className="d3" cx="750" cy="300" r="40" />
              <line className="d3" x1="60" y1="120" x2="120" y2="120" /><line className="d3" x1="60" y1="680" x2="120" y2="680" /><line className="d3" x1="90" y1="120" x2="90" y2="680" />
              <line className="d3" x1="150" y1="740" x2="1350" y2="740" /><line className="d3" x1="150" y1="725" x2="150" y2="755" /><line className="d3" x1="1350" y1="725" x2="1350" y2="755" />
            </svg>
          </div>
          {HERO.map((h, i) => (
            <div key={i} className="obj" data-i={i}><div className="mount"><img src={img(h[0])} alt="" decoding="async" /></div></div>
          ))}
        </div>
        <canvas id="dust" aria-hidden="true" /><i id="gc" />
        <div className="hl" id="ht">
          <span className="kicker">Welcome to</span>
          <h1 id="h1" aria-label="The Casa Elan"><SplitChars text="The Casa Elan" /></h1>
          <div className="roles"><span>Architecture &amp; interiors</span><i /><span>by Dimple Pandit</span><i /><span>Pune</span></div>
        </div>
        <div className="hint" id="hint">Scroll to walk in<i /></div>
        <div className="veil" id="hveil" />
      </div>
    </section>
  );
}

export function Portal() {
  return (
    <section id="portal" className="scene" aria-label="Step inside">
      <div className="stage">
        <div className="pwin" id="pwin"><img src={img('mb-1')} alt="Master bedroom render by Dimple Pandit" /></div>
        <div className="ptop" id="ptop"><span className="kicker">Step inside</span></div>
        <p className="pline" id="pline">Eleven projects — from a <em>131 sq ft</em> kid&apos;s room to a <em>3,681 sq m</em> club.</p>
        <div className="pcap" id="pcap"><small>Master Bedroom · Amravati · freelance</small><b>Marble, light &amp; a deliberate red</b></div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="band">
      <div className="wrap about">
        <div className="portrait"><div className="archf" data-tilt><div className="ph"><img src={img('portrait')} alt="Portrait of Dimple Pandit" /></div><div className="tag">Dimple</div></div></div>
        <div className="rise">
          <span className="kicker">About me</span>
          <h2><SplitWords parts={['Spaces that reflect both ', <em key="a">purpose</em>, ' and ', <em key="b">personality</em>]} /></h2>
          <p className="lead">Hello! I&apos;m Dimple Pandit, the architect and designer behind The Casa Elan, with 5+ years of experience, driven by the ambition to transform spaces into functional masterpieces.</p>
          <p className="mute">Drawing inspiration from modernist architecture, classical interior design and contemporary art, I aim to craft environments that blend aesthetic appeal with practicality. With a passion for visualising spaces in 3D, I have a particular interest in residential projects.</p>
          <p className="mute">My overarching goal is to harness my abilities and ideas to drive meaningful change through design — delivering efficient, thoughtful solutions through every stage of the process, and bringing creativity and precision to the team I join.</p>
          <div className="facts">
            <div><b data-to="5" data-suffix="+">5+</b><span>years of experience</span></div>
            <div><b data-to="11">11</b><span>projects in this portfolio</span></div>
            <div><b>B.Arch</b><span>D.Y. Patil School of Architecture, Pune</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Marquee({ words, dir = 1 }) {
  return (
    <div className="marq" aria-hidden="true">
      <div className="mq" data-dir={dir}>{[...words, ...words].map((w, i) => <span key={i}>{w}</span>)}</div>
    </div>
  );
}

export function Projects({ openProject, activeRef }) {
  const [filter, setFilter] = useState('All');
  const goto = (j) => {
    const w = document.getElementById('walk');
    const top = w.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + (w.offsetHeight - innerHeight) * (j / N) + 2, behavior: 'smooth' });
  };
  return (
    <section id="projects" aria-label="Projects">
      <div id="walk" className="scene" style={{ '--n': N }}>
        <div className="stage">
          <div className="horizon" />
          <div className="floor" id="floor" />
          <div className="whead"><span className="kicker">Selected work</span><h2>Walk the gallery</h2></div>
          <div className="world" id="cw">
            {PROJECTS.map((p, i) => (
              <div key={i} className="obj card" tabIndex={0} role="button" data-cur="View" aria-label={`Open ${p.t}`}
                onClick={(e) => openProject(i, e.currentTarget.querySelector('img'))}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProject(i, e.currentTarget.querySelector('img')); } }}>
                <div className="wallp" /><div className="spot" /><div className="fixture" /><div className="pool" />
                <div className="mount"><div className="mat"><img src={img(p.cover)} alt={p.t} decoding="async" /></div><div className="dim" /></div>
                <div className="plac"><i>{pad(i + 1)}</i> · {p.ty}<b>{p.t}</b>{p.area}</div>
              </div>
            ))}
            <div className="obj endwall" id="endwall">
              <span className="kicker">End of the walk</span>
              <h3>Eleven projects, every drawing</h3>
              <button data-mag onClick={() => document.querySelector('#projects .band')?.scrollIntoView({ behavior: 'smooth' })}>See the full index ↓</button>
            </div>
          </div>
          <div className="shade" />
          <div className="wcap swap" id="wcap">
            <div className="wnum" id="wnum">01</div>
            <div className="wtxt">
              <small id="wmeta">{PROJECTS[0].ty} · {PROJECTS[0].st} · {PROJECTS[0].area}</small>
              <h3 id="wtitle">{PROJECTS[0].t}</h3>
              <p id="wlead">{PROJECTS[0].lead}</p>
              <button className="wopen" data-mag data-cur="Open" onClick={() => openProject(Math.max(0, activeRef.current))}>Open project</button>
            </div>
          </div>
          <div className="rail" id="rail" role="group" aria-label="Gallery positions">
            {PROJECTS.map((p, i) => <button key={i} data-l={`${pad(i + 1)} · ${p.t}`} aria-label={`Go to ${p.t}`} onClick={() => goto(i)}><i /></button>)}
          </div>
        </div>
      </div>
      <div className="band" style={{ paddingTop: 'clamp(60px,8vw,110px)' }}>
        <div className="wrap">
          <div className="idx-head rise">
            <div><span className="kicker">Project index</span><h2><SplitWords parts={['All ', <em key="e">eleven</em>, ' projects']} /></h2></div>
            <div className="filters" role="group" aria-label="Filter projects">
              {['All', 'Residential', 'Commercial'].map((f) => <button key={f} data-mag className={filter === f ? 'on' : ''} onClick={() => setFilter(f)}>{f}</button>)}
            </div>
          </div>
          <div className="grid">
            {PROJECTS.map((p, i) => (
              <button key={i} className="pc rise" data-cur="Open" hidden={filter !== 'All' && p.ty !== filter} onClick={(e) => openProject(i, e.currentTarget.querySelector('img'))}>
                <div className="mount"><div className="frame"><img src={img(p.cover)} alt="" loading="lazy" /></div></div>
                <div className="meta2"><span>{pad(i + 1)} · {p.ty}</span><span>{p.st}</span></div>
                <h3>{p.t}</h3><p>{p.lead}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Experience({ openLightbox }) {
  return (
    <section id="experience" className="band">
      <div className="wrap exp">
        <div className="rise edu">
          <span className="kicker">Experience</span>
          <h2><SplitWords parts={['Practice & ', <em key="e">education</em>]} /></h2>
          <h3>Education</h3>
          <div className="e"><b>Bachelor of Architecture</b><span>D.Y. Patil School of Architecture, Ambi, Pune · 2019–2023</span></div>
          <div className="e"><b>Higher secondary</b><span>Shri Sant Gadge Maharaj Vidyalaya, Murtizapur, Akola · 2019</span></div>
          <div className="e"><b>Secondary school</b><span>Vyankatesh Balaji English High School, Akola · 2016</span></div>
          <h3>Certification</h3>
          <button className="cert" data-cur="View" onClick={() => openLightbox([['certificate', 'Certificate — Design Interventions, BIM modelling tools, August 2022']], 0)}>
            <div className="mount"><img src={img('certificate')} alt="Certificate of completion from Design Interventions" loading="lazy" /></div>
            <small>Design Interventions — 28-hour intensive programme on BIM modelling tools (Autodesk Revit, Dynamo), August 2022</small>
          </button>
        </div>
        <div className="tl">
          <div className="job rise"><h3>Interior Designer — Design</h3><div className="when">Sept 2024 – Nov 2025</div><div className="at">Livspace Home Interiors</div></div>
          <div className="job rise">
            <h3>Junior Architect</h3><div className="when">2022 – 2024</div><div className="at">Himanshu Palan Architects, Pune</div>
            <ul>
              <li>4BHK bungalow — bedroom interiors</li>
              <li>Cosmopolitan Club — floor plans; built-up area 2,577 sq m, total area 3,681 sq m</li>
              <li>Sachani Bungalow — 7BHK bungalow planning and interior design</li>
              <li>Bhayani Bungalow — planning and design: floor plans, elevations</li>
              <li>Vashi flat — furniture design: shoe rack, wardrobe, tables and chairs</li>
            </ul>
          </div>
          <div className="job rise"><h3>Junior Architect Intern</h3><div className="when">June – Nov 2023</div><div className="at">Himanshu Palan Architects, Pune · six-month internship</div></div>
          <div className="job rise"><h3>Thesis — Cultural Art Museum</h3><div className="when">Amravati</div><div className="at">Undergraduate thesis, B.Arch</div></div>
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="band">
      <div className="wrap rise">
        <span className="kicker">Skills</span>
        <h2><SplitWords parts={['Tools, craft & ', <em key="e">temperament</em>]} /></h2>
        <div className="sk">
          <div><h3>Software</h3><div className="sw">{SOFTWARE.map(([f, l]) => <figure key={f}><div className="ic"><img src={`${BASE}/img/sw-${f}.png`} alt="" loading="lazy" /></div>{l}</figure>)}</div></div>
          <div><h3>Architectural competences</h3><div className="chips">{COMPETENCES.map((c) => <span key={c}>{c}</span>)}</div></div>
          <div><h3>Working style</h3><div className="dots">{WORKING_STYLE.map(([l, v]) => (
            <div key={l}><span>{l}</span>{v ? <i aria-label={`${v} of 3`}>{[1, 2, 3].map((k) => <b key={k} className={k <= v ? 'f' : ''} />)}</i> : null}</div>
          ))}</div></div>
          <div><h3>Languages</h3><div className="langs">{LANGUAGES.map(([l, v]) => <div key={l}><span>{l}</span><div className="tr"><i style={{ '--v': v }} /></div></div>)}</div></div>
        </div>
      </div>
    </section>
  );
}

export function Studio({ openLightbox }) {
  const [tab, setTab] = useState('All');
  const list = useMemo(() => STUDIO.filter((s) => tab === 'All' || s[0] === tab).flatMap((s) => s[1]), [tab]);
  return (
    <section id="studio" className="band">
      <div className="wrap">
        <div className="rise"><span className="kicker">Beyond the drawing board</span>
          <h2><SplitWords parts={['The ', <em key="e">studio</em>, ' — models, sketches, paint & photography']} /></h2>
          <p className="lede mute">Hand-made scale models, charcoal and canvas, on-site urban sketching and an eye for heritage architecture through the lens — the hand-work that keeps the eye sharp between projects.</p></div>
        <div className="tabs filters" role="group" aria-label="Studio categories">
          {['All', ...STUDIO.map((s) => s[0])].map((t) => <button key={t} data-mag className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>)}
        </div>
        <div className="masonry" key={tab}>
          {list.map((x, i) => (
            <button key={x[0]} className="tile" data-cur="View" onClick={() => openLightbox(list, i)}>
              <figure style={{ margin: 0 }}><div className="mount"><img src={img(x[0])} alt={x[1]} loading="lazy" /></div><figcaption>{x[1]}</figcaption></figure>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="band">
      <div className="wrap">
        <div className="ctop rise">
          <img className="cport" src={img('portrait2')} alt="Dimple Pandit" loading="lazy" />
          <span className="kicker">Contact</span>
          <div className="big gold">Let&apos;s build something</div>
          <p className="mute">Homes, interiors and commercial spaces — in Pune and beyond. Book a consultation, or tell us about your project below.</p>
        </div>
        <div className="cwrap">
          <aside className="cside rise">
            <div className="book">
              <span className="kicker">Prefer to talk?</span>
              <h3>Book a consultation</h3>
              <p className="mute">Choose a time that suits you on Dimple&apos;s calendar for a call or a meeting.</p>
              <a className="btn-gold" data-mag data-cur="Book" href={CALENDLY_URL || '#enquire'} {...(CALENDLY_URL ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>Book an appointment</a>
            </div>
            <div className="cinfo">
              <a href={`mailto:${CONTACT.email}`} data-cur="Write"><small>Email</small>{CONTACT.email}</a>
              <a href={CONTACT.phoneHref} data-cur="Call"><small>Phone</small>{CONTACT.phone}</a>
              <div><small>Studio</small>{CONTACT.place}</div>
            </div>
          </aside>
          <div className="rise"><EnquiryForm /></div>
        </div>
        <div className="thanks">Thank you</div>
      </div>
    </section>
  );
}

export function Footer() {
  return <footer><span>© <span className="brand gold fb">The Casa Elan</span> · Dimple Pandit</span><span>Architecture · Interiors · Pune</span></footer>;
}
