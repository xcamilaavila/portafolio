import { asset } from '../asset';

export default function About() {
  return (
    <section id="sobre-mi" className="section">
      <div className="bubble bubble--about-1" data-speed="0.45" aria-hidden="true"></div>
      <div className="bubble bubble--about-2" data-speed="-0.35" aria-hidden="true"></div>
      <p className="section__eyebrow">01 — sobre mí</p>
      <div className="about">
        <p className="about__text">
          <span className="about__long">
          Ingeniería Multimedia (pregrado terminado) y estudiante de la Especialización en Inteligencia de Negocios con énfasis en Big Data, con formación técnica en
          programación de software. Experiencia en desarrollo web, modelado 3D y aplicaciones
          con inteligencia artificial y sistemas embebidos, por lo que he participado en proyectos como
          detección de huecos y basura mediante visión computacional, y una aplicación web para
          visualización de rines en 3D con realidad aumentada. También he trabajado en la nube con
          contenedores (Docker), Kubernetes e integración continua con GitHub Actions. Tengo experiencia con lenguajes
          de programación como Python, Java, C# y JavaScript, además de HTML, CSS y WordPress para desarrollo web, y con herramientas
          como Unity, Blender y Adobe Suite. Estoy interesada en aplicar mis conocimientos en una empresa donde
          pueda aportar soluciones tecnológicas innovadoras.
          </span>
          <span className="about__short">
          Ingeniería Multimedia (pregrado terminado) y estudiante de la Especialización en Inteligencia de Negocios con énfasis en Big Data, con formación técnica en programación. He trabajado en desarrollo web, modelado 3D, inteligencia artificial y sistemas embebidos: detección de huecos y basura con visión computacional y una aplicación web de rines en 3D con realidad aumentada. También trabajo en la nube con Docker, Kubernetes y GitHub Actions. Tengo experiencia con lenguajes de programación como Python, Java, C# y JavaScript, además de HTML, CSS y WordPress para desarrollo web, y con herramientas como Unity, Blender y Adobe Suite. Busco una empresa donde aportar soluciones tecnológicas innovadoras.
          </span>
        </p>
        <div className="about__side">
          <div className="about__photo">
            <img src={asset('Foto.png')} alt="Foto de Camila Paz Ávila" />
          </div>
          <div className="about__stats">
            <div className="stat">
              <span className="stat__num">10+</span>
              <span className="stat__label">herramientas de trabajo</span>
            </div>
            <div className="stat">
              <span className="stat__num">4</span>
              <span className="stat__label">proyectos freelance entregados</span>
            </div>
          </div>
        </div>
        <div className="skills">
          <p className="skills__label">// HABILIDADES</p>
          <div className="skills__grid">
            <div className="skill-card">
              <p className="skill-card__title">Modelado 3D y realidad aumentada</p>
              <p className="skill-card__text">Blender · Visor de RA en la web</p>
            </div>
            <div className="skill-card">
              <p className="skill-card__title">Videojuegos</p>
              <p className="skill-card__text">Unity · C# · Mecánicas e interacción</p>
            </div>
            <div className="skill-card">
              <p className="skill-card__title">Desarrollo web</p>
              <p className="skill-card__text">HTML · CSS · JavaScript · Node.js · WordPress</p>
            </div>
            <div className="skill-card">
              <p className="skill-card__title">Nube y DevOps</p>
              <p className="skill-card__text">Docker · Kubernetes · Integración continua</p>
            </div>
            <div className="skill-card">
              <p className="skill-card__title">IA y sistemas embebidos</p>
              <p className="skill-card__text">CNN · YOLO · TinyML</p>
            </div>
            <div className="skill-card">
              <p className="skill-card__title">Datos y bases de datos</p>
              <p className="skill-card__text">MySQL · Azure SQL · Inteligencia de negocios (en formación)</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
