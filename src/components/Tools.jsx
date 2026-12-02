export default function Tools() {
  return (
    <section id="herramientas" className="section section--gold">
      <div className="bubble bubble--tools" data-speed="-0.4" aria-hidden="true"></div>
      <svg className="cubes" viewBox="0 0 260 260" aria-hidden="true">
        <g stroke="#FFF3F2" strokeOpacity=".8" strokeWidth="1.5" strokeLinejoin="round">
          <g><polygon points="130,60 175,84 130,108 85,84" fill="#FFE3F3"/><polygon points="85,84 130,108 130,160 85,136" fill="#F10291"/><polygon points="175,84 130,108 130,160 175,136" fill="#A94ACE"/></g>
          <g transform="translate(60 70)"><polygon points="130,60 175,84 130,108 85,84" fill="#FFD1EA"/><polygon points="85,84 130,108 130,160 85,136" fill="#D4007F"/><polygon points="175,84 130,108 130,160 175,136" fill="#89235B"/></g>
          <g transform="translate(-50 60)"><polygon points="130,60 175,84 130,108 85,84" fill="#FFB8E3"/><polygon points="85,84 130,108 130,160 85,136" fill="#FF6BC2"/><polygon points="175,84 130,108 130,160 175,136" fill="#F10291"/></g>
          <g transform="translate(10 -30)"><polygon points="130,60 175,84 130,108 85,84" fill="#FFF3F2"/><polygon points="85,84 130,108 130,160 85,136" fill="#FFB8E3"/><polygon points="175,84 130,108 130,160 175,136" fill="#FF6BC2"/></g>
        </g>
      </svg>
      <p className="section__eyebrow">03 — herramientas</p>
      <h2 className="section__title">Lo que uso para crear</h2>
      <div className="tools-grid">
        <div className="tool-group">
          <p className="tool-group__title">Diseño y animación</p>
          <div className="tool-group__list">
          <span className="sticker sticker--pink">Illustrator</span>
          <span className="sticker sticker--pink">Photoshop</span>
          <span className="sticker sticker--pink">After Effects</span>
          </div>
        </div>
        <div className="tool-group">
          <p className="tool-group__title">3D y videojuegos</p>
          <div className="tool-group__list">
          <span className="sticker sticker--coral">Blender</span>
          <span className="sticker sticker--coral">Unity</span>
          </div>
        </div>
        <div className="tool-group">
          <p className="tool-group__title">Programación</p>
          <div className="tool-group__list">
          <span className="sticker sticker--teal">Python</span>
          <span className="sticker sticker--teal">Java</span>
          <span className="sticker sticker--teal">C#</span>
          <span className="sticker sticker--teal">JavaScript</span>
          </div>
        </div>
        <div className="tool-group">
          <p className="tool-group__title">Web y bases de datos</p>
          <div className="tool-group__list">
          <span className="sticker sticker--gold">WordPress</span>
          <span className="sticker sticker--gold">MySQL</span>
          </div>
        </div>
        <div className="tool-group">
          <p className="tool-group__title">Nube y DevOps</p>
          <div className="tool-group__list">
          <span className="sticker sticker--violet">Docker</span>
          <span className="sticker sticker--violet">Kubernetes</span>
          <span className="sticker sticker--violet">GitHub Actions</span>
          <span className="sticker sticker--violet">Azure</span>
          <span className="sticker sticker--violet">AWS</span>
          <span className="sticker sticker--violet">Linux</span>
          </div>
        </div>
      </div>
    </section>
  );
}
