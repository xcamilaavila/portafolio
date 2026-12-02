import { useEffect, useRef } from 'react';

export default function Hero() {
  const starRef = useRef(null);

  /* La estrella 3D sigue el mouse (solo en computador y si no hay 'reducir movimiento') */
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !window.matchMedia('(pointer:fine)').matches) return;
    const onMove = (e) => {
      const star = starRef.current; if (!star) return;
      const x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5;
      star.style.setProperty('--ry', x * 26 + 'deg');
      star.style.setProperty('--rx', -y * 20 + 'deg');
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section className="hero">
      <div className="hero__blob" aria-hidden="true"></div>
      <div className="hero__stars" aria-hidden="true"></div>
      <div className="bubble bubble--hero" data-speed="0.35" aria-hidden="true"></div>
      <svg className="hero__bg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="gPink" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFB8E3"/><stop offset=".55" stopColor="#F10291"/><stop offset="1" stopColor="#89235B"/></linearGradient>
          <linearGradient id="gSoft" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF3F2"/><stop offset="1" stopColor="#FFB8E3"/></linearGradient>
          <radialGradient id="gGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#F10291" stopOpacity=".55"/><stop offset="1" stopColor="#F10291" stopOpacity="0"/></radialGradient>
        </defs>
        <rect width="1440" height="900" fill="#250209"/>
        <ellipse cx="1050" cy="330" rx="520" ry="420" fill="url(#gGlow)"/>
        <ellipse cx="120" cy="760" rx="420" ry="260" fill="#89235B" opacity=".55"/>
        <path d="M0 0H190C160 50 175 110 105 165C55 205 20 250 0 310Z" fill="url(#gPink)" opacity=".9"/>
        <path d="M0 0H110C90 40 100 80 50 120C25 145 10 170 0 200Z" fill="#FFB8E3" opacity=".6"/>
        <path d="M1440 130C1340 150 1290 250 1330 340C1370 430 1440 440 1440 440Z" fill="url(#gSoft)" opacity=".85"/>
        <path d="M-40 520C260 430 520 640 820 560C1120 480 1260 560 1480 470" fill="none" stroke="#F10291" strokeOpacity=".35" strokeWidth="2"/>
        <path d="M-40 580C300 500 540 700 860 620C1140 550 1280 620 1480 540" fill="none" stroke="#FFB8E3" strokeOpacity=".25" strokeWidth="1.5"/>
      </svg>
      <div className="hero__art" aria-hidden="true">
        <svg className="orbit orbit--a" viewBox="0 0 600 600"><ellipse cx="300" cy="300" rx="290" ry="105" fill="none" stroke="#FFB8E3" strokeOpacity=".7" strokeWidth="2" transform="rotate(-18 300 300)"/></svg>
        <svg className="orbit orbit--b" viewBox="0 0 600 600"><ellipse cx="300" cy="300" rx="250" ry="80" fill="none" stroke="#FFF3F2" strokeOpacity=".35" strokeWidth="1.5" strokeDasharray="3 9" transform="rotate(24 300 300)"/></svg>
        <div className="star3d" ref={starRef}>
          <svg viewBox="0 0 400 400">
            <defs>
              <linearGradient id="gShine" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".8"/><stop offset=".5" stopColor="#fff" stopOpacity="0"/></linearGradient>
              <radialGradient id="gCore" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#fff" stopOpacity=".95"/><stop offset="1" stopColor="#FFB8E3" stopOpacity="0"/></radialGradient>
            </defs>
            <g stroke="#FFF3F2" strokeOpacity=".7" strokeWidth="1.5" strokeLinejoin="round">
              <polygon points="200,200 200,10 240,160" fill="#FFE3F3"/>
              <polygon points="200,200 240,160 390,200" fill="#FF6BC2"/>
              <polygon points="200,200 390,200 240,240" fill="#F10291"/>
              <polygon points="200,200 240,240 200,390" fill="#A4005F"/>
              <polygon points="200,200 200,390 160,240" fill="#D4007F"/>
              <polygon points="200,200 160,240 10,200" fill="#FF8FD0"/>
              <polygon points="200,200 10,200 160,160" fill="#FFB8E3"/>
              <polygon points="200,200 160,160 200,10" fill="#FFD6EC"/>
            </g>
            <polygon points="200,10 240,160 390,200 240,240 200,390 160,240 10,200 160,160" fill="url(#gShine)"/>
            <circle cx="200" cy="200" r="46" fill="url(#gCore)"/>
          </svg>
        </div>
        <span className="sphere sphere--1"></span><span className="sphere sphere--2"></span><span className="sphere sphere--3"></span>
        <div className="codecard"><span></span><b>&lt; /&gt;</b></div>
        <i className="sp sp--1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C12.8 7 17 11.2 24 12C17 12.8 12.8 17 12 24C11.2 17 7 12.8 0 12C7 11.2 11.2 7 12 0Z" fill="#FFB8E3"/></svg></i><i className="sp sp--2"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C12.8 7 17 11.2 24 12C17 12.8 12.8 17 12 24C11.2 17 7 12.8 0 12C7 11.2 11.2 7 12 0Z" fill="#F10291"/></svg></i><i className="sp sp--3"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C12.8 7 17 11.2 24 12C17 12.8 12.8 17 12 24C11.2 17 7 12.8 0 12C7 11.2 11.2 7 12 0Z" fill="#FFF3F2"/></svg></i><i className="sp sp--4"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C12.8 7 17 11.2 24 12C17 12.8 12.8 17 12 24C11.2 17 7 12.8 0 12C7 11.2 11.2 7 12 0Z" fill="#FFB8E3"/></svg></i>
      </div>


      <div className="hero__text">
        <p className="eyebrow">Portafolio</p>
        <h1>Hola, soy Camila.<br />Imagino, desarrollo y<br /><span className="highlight">exploro nuevos mundos.</span></h1>
        <p className="hero__sub">Creo experiencias web interactivas, 3D y con inteligencia artificial. Explora algunos de mis proyectos.</p>
        <a href="#proyectos" className="btn">Ver proyectos ↓</a>
      </div>

      {/* Tarjetas resumen — debajo del texto */}
      <div className="hero__board">
        <div className="pin-card tilt-1 tag-3d">
          <span className="pin"></span>
          <p className="pin-card__label">Blender</p>
          <p className="pin-card__title">Cocina de Fisher-Price y más diseños en 3D</p>
        </div>
        <div className="pin-card tilt-2 tag-codigo">
          <span className="pin"></span>
          <p className="pin-card__label">Unity · Java · Páginas web · Nube</p>
          <p className="pin-card__title">Proyectos interactivos y de nube</p>
        </div>
        <div className="pin-card tilt-3 tag-hardware">
          <span className="pin"></span>
          <p className="pin-card__label">IA y sistemas embebidos</p>
          <p className="pin-card__title">Visión por computadora y TinyML</p>
        </div>
        <div className="pin-card tilt-4 tag-hardware2">
          <span className="pin"></span>
          <p className="pin-card__label">Rines 3D con realidad aumentada</p>
          <p className="pin-card__title">Proyecto freelance</p>
        </div>
      </div>

      <svg className="hero__wave" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 120C200 40 380 190 640 130C900 70 1100 20 1440 110V220H0Z" fill="#FF6BC2" opacity=".55"/>
        <path d="M0 150C240 90 420 210 700 160C980 110 1180 70 1440 150V220H0Z" fill="#FFD9EE"/>
        <path d="M0 190C260 150 460 230 760 195C1040 160 1240 140 1440 190V220H0Z" fill="#FFE9F5"/>
      </svg>
    </section>
  );
}
