import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { asset } from '../asset';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Una foto o un video dentro de la ventana de detalle */
function MediaItem({ m, title }) {
  if (m.type === 'img') {
    return <img src={asset(m.src)} alt={m.alt || title} data-caption={m.caption} />;
  }
  return (
    <video
      data-caption={m.caption}
      autoPlay={!!m.auto}
      controls={!!m.controls}
      loop={!!m.loop}
      muted
      playsInline
      preload="metadata"
      ref={(v) => {
        if (!v) return;
        v.muted = true;
        if (m.auto && !reduceMotion()) { const p = v.play(); if (p && p.catch) p.catch(() => {}); }
      }}
    >
      <source src={asset(m.src)} type="video/mp4" />
    </video>
  );
}

/* Mini carrusel de fotos y videos dentro de una tarjeta */
function MiniCarousel({ project }) {
  const items = project.media;
  const [idx, setIdx] = useState(0);
  const [w, setW] = useState(0);
  const trackRef = useRef(null);
  const startX = useRef(0);

  useLayoutEffect(() => {
    const measure = () => {
      const first = trackRef.current && trackRef.current.children[0];
      if (first) setW(first.getBoundingClientRect().width);
    };
    measure();
    const t = setTimeout(measure, 120);
    window.addEventListener('resize', measure);
    return () => { clearTimeout(t); window.removeEventListener('resize', measure); };
  }, []);

  const go = (i) => setIdx(Math.max(0, Math.min(i, items.length - 1)));
  const caption = items[idx].caption || '';
  const hasCaption = project.mediaClass.indexOf('has-caption') > -1;

  return (
    <>
      <button className="mini-prev" aria-label="Anterior" disabled={idx === 0} onClick={(e) => { e.stopPropagation(); go(idx - 1); }}>&#8592;</button>
      <div className="mini-track" ref={trackRef} style={{ transform: 'translateX(-' + idx * w + 'px)' }}>
        {items.map((m, i) => <MediaItem key={i} m={m} title={project.title} />)}
      </div>
      {hasCaption && <p className="mini-caption" aria-live="polite">{caption}</p>}
      <button className="mini-next" aria-label="Siguiente" disabled={idx === items.length - 1} onClick={(e) => { e.stopPropagation(); go(idx + 1); }}>&#8594;</button>
      <span
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        aria-hidden="true"
        ref={(el) => {
          if (!el) return;
          const box = el.parentElement;
          if (box.__swipe) return;
          box.__swipe = true;
          box.addEventListener('touchstart', (e) => { startX.current = e.touches[0].clientX; }, { passive: true });
          box.addEventListener('touchend', (e) => {
            const d = startX.current - e.changedTouches[0].clientX;
            if (d > 40) setIdx((i) => Math.min(i + 1, items.length - 1));
            else if (d < -40) setIdx((i) => Math.max(i - 1, 0));
          });
        }}
      />
    </>
  );
}

/* Contenedor de media: una sola foto/video, o el mini carrusel */
export default function Media({ project }) {
  const isMini = project.mediaClass.indexOf('mini-carousel') > -1;
  return (
    <div className={'pin-card__media ' + project.mediaClass}>
      {isMini
        ? <MiniCarousel project={project} />
        : project.media.map((m, i) => <MediaItem key={i} m={m} title={project.title} />)}
    </div>
  );
}
