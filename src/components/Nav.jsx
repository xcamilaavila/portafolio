import { useEffect, useState } from 'react';

const links = [
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#herramientas', label: 'Herramientas' },
  { href: '#contacto', label: 'Contacto' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  /* Enlace activo según la sección visible */
  useEffect(() => {
    const mark = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let cur = -1;
      links.forEach((l, i) => {
        const s = document.querySelector(l.href);
        if (s && s.offsetTop <= y) cur = i;
      });
      setActive(cur);
    };
    window.addEventListener('scroll', mark, { passive: true });
    mark();
    return () => window.removeEventListener('scroll', mark);
  }, []);

  return (
    <header className={'nav' + (open ? ' nav--open' : '')}>
      <a href="#top" className="nav__brand">
        <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true">
          <defs>
            <linearGradient id="chmN" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#FFFFFF" /><stop offset="0.35" stopColor="#F7A8CB" />
              <stop offset="0.7" stopColor="#D41C7F" /><stop offset="1" stopColor="#FBD3E5" />
            </linearGradient>
          </defs>
          <path d="M16 28 C4 19 3 10 9 7 C12.5 5.3 15 7.5 16 9.5 C17 7.5 19.5 5.3 23 7 C29 10 28 19 16 28 Z" fill="url(#chmN)" stroke="#D41C7F" strokeWidth="0.6" />
        </svg>
        camilastudio
      </a>
      <nav className="nav__links">
        {links.map((l, i) => (
          <a key={l.href} href={l.href} className={active === i ? 'is-active' : ''} onClick={() => setOpen(false)}>{l.label}</a>
        ))}
      </nav>
      <button className="nav__toggle" aria-label="Abrir menú" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span></span><span></span><span></span>
      </button>
    </header>
  );
}
