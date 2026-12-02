import { useEffect, useRef, useState } from 'react';
import { projects } from '../data/projects';
import { asset } from '../asset';

const FILTERS = [
  ['all', 'Todos'], ['freelance', 'Freelance'], ['nube', 'Nube y DevOps'],
  ['juegos', 'Videojuegos y 3D'], ['ia', 'IA y embebidos'], ['web', 'Web'], ['diseno', 'Diseño UX/UI'],
];

const GO = (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>
);

function Cover({ p }) {
  const first = p.media[0];
  if (!first) return null;
  if (first.type === 'video') {
    return <video src={asset(first.src) + '#t=1.5'} muted playsInline loop preload="metadata" ref={(v) => { if (v) { v.muted = true; v.defaultMuted = true; } }} />;
  }
  return <img src={asset(first.src)} alt={first.alt || p.title} loading="lazy" />;
}

export default function Projects({ onOpen }) {
  const [filter, setFilter] = useState('all');
  const [cur, setCur] = useState(0);
  const [w, setW] = useState(0);
  const stageRef = useRef(null);
  const drag = useRef({ x: null, y: 0, moved: false });

  const visible = projects.filter((p) => (filter === 'all' ? !p.solo : p.cats.indexOf(filter) > -1));
  const n = visible.length;

  useEffect(() => {
    const measure = () => stageRef.current && setW(stageRef.current.clientWidth);
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const move = (d) => setCur((c) => Math.max(0, Math.min(n - 1, c + d)));
  const chooseFilter = (f) => { setFilter(f); setCur(0); };

  const gap = w < 560 ? w * 0.34 : Math.min(300, w * 0.24);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') { move(-1); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { move(1); e.preventDefault(); }
    else if (e.key === 'Enter' && visible[cur]) onOpen(visible[cur]);
  };
  const onPointerDown = (e) => {
    if (e.target.closest('.arrow')) return;
    drag.current = { x: e.clientX, y: e.clientY, moved: false };
  };
  const onPointerMove = (e) => {
    const d0 = drag.current;
    if (d0.x === null) return;
    const d = e.clientX - d0.x, dy = Math.abs(e.clientY - d0.y);
    if (Math.abs(d) > 60 && Math.abs(d) > dy * 1.5) {
      move(d < 0 ? 1 : -1);
      drag.current = { x: e.clientX, y: d0.y, moved: true };
    }
  };
  const endDrag = () => { drag.current = { ...drag.current, x: null }; };
  const onClickCapture = (e) => {
    if (drag.current.moved) { e.stopPropagation(); e.preventDefault(); drag.current.moved = false; }
  };

  return (
    <section id="proyectos" className="section section--teal">
      <div className="bubble bubble--projects" data-speed="0.4" aria-hidden="true"></div>
      <p className="section__eyebrow">02 — proyectos</p>
      <h2 className="section__title">Mi tablero de proyectos</h2>

      <div className="filters" role="group" aria-label="Filtrar proyectos">
        {FILTERS.map(([key, label]) => (
          <button key={key} className={'filter-btn' + (filter === key ? ' active' : '')} onClick={() => chooseFilter(key)}>{label}</button>
        ))}
      </div>

      <div
        className="stage" ref={stageRef} tabIndex={0}
        aria-label="Carrusel de proyectos. Usa las flechas del teclado para moverte."
        onKeyDown={onKeyDown} onPointerDown={onPointerDown} onPointerMove={onPointerMove}
        onPointerUp={endDrag} onPointerLeave={endDrag} onPointerCancel={endDrag} onClickCapture={onClickCapture}
      >
        <div className="track">
          {projects.map((p) => {
            const pos = visible.indexOf(p);
            if (pos < 0) return <div key={p.id} className="slide" style={{ display: 'none' }} />;
            const off = pos - cur, ab = Math.abs(off), far = ab > 3;
            const style = {
              transform: ab === 0 ? 'none' : 'translateX(' + off * gap + 'px) translateZ(' + -ab * 130 + 'px) rotateY(' + off * -22 + 'deg) scale(0.94)',
              opacity: far ? 0 : ab === 0 ? 1 : Math.max(0.35, 1 - ab * 0.28),
              pointerEvents: far ? 'none' : 'auto',
              zIndex: 100 - ab,
            };
            return (
              <div
                key={p.id} className={'slide' + (ab === 0 ? ' is-active' : '')} style={style}
                role="button" tabIndex={-1} aria-label={'Ver proyecto: ' + p.title}
                onClick={() => { if (pos === cur) onOpen(p); else setCur(pos); }}
              >
                <div className="slide__card">
                  <Cover p={p} />
                  <div className="slide__shade"></div>
                  {p.badge && <span className="slide__badge">{p.badge}</span>}
                  <div className="slide__info">
                    <span className="tag">{p.tag}</span>
                    <h3 className="slide__title">{p.title}</h3>
                    <p className="slide__desc">{p.desc}</p>
                  </div>
                  <span className="slide__go">{GO}</span>
                </div>
              </div>
            );
          })}
        </div>
        <button className="arrow arrow--prev" aria-label="Proyecto anterior" disabled={cur <= 0} onClick={() => move(-1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <button className="arrow arrow--next" aria-label="Proyecto siguiente" disabled={cur >= n - 1} onClick={() => move(1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
        <p className="counter" aria-live="polite">{n ? String(cur + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0') : ''}</p>
      </div>
    </section>
  );
}
