import ContactForm from './ContactForm';

export default function Contact() {
  return (
    <section id="contacto" className="section section--contact section--violet">
      <div className="bubble bubble--contact" data-speed="0.5" aria-hidden="true"></div>
      <svg className="contact__wave" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0H1440V60C1230 150 1010 20 740 80C470 140 240 30 0 100Z" fill="#FFE9F5"/>
        <path d="M0 0H1440V30C1250 110 1020 0 760 50C500 100 250 10 0 70Z" fill="#FFD9EE" opacity=".8"/>
      </svg>
      <svg className="contact__curve" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-20 300C260 200 480 380 760 300C1040 220 1240 330 1460 250" fill="none" stroke="#F10291" strokeOpacity=".5" strokeWidth="2"/>
        <path d="M-20 340C300 250 500 400 800 340C1080 280 1260 370 1460 300" fill="none" stroke="#FFB8E3" strokeOpacity=".3" strokeWidth="1.5"/>
      </svg>
      <span className="sphere sphere--c1" aria-hidden="true"></span><span className="sphere sphere--c2" aria-hidden="true"></span>
      <p className="section__eyebrow">Contacto</p>
      <h2 className="section__title">¿Creamos algo increíble <em>juntos?</em></h2>
      <p className="contact__text">Cuéntame tu idea, tu proyecto o tu pregunta. Déjame tus datos y te respondo por correo.</p>
      <a href="mailto:camiavilapaz@gmail.com" className="contact__chip"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 7l10 7 10-7"/></svg>camiavilapaz@gmail.com</a>
      <div className="contact__links">
        <ContactForm />
        <a href="https://github.com/xcamilaavila" target="_blank" rel="noopener" className="btn btn--outline btn--icon" aria-label="GitHub"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg></a>
        <a href="https://www.linkedin.com/in/camila-paz-avila-2065803b0/" target="_blank" rel="noopener" className="btn btn--outline btn--icon" aria-label="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 2a2 2 0 110 4 2 2 0 010-4z"/></svg></a>
        <a href="mailto:camiavilapaz@gmail.com" className="btn btn--outline btn--icon" aria-label="Correo"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 7l10 7 10-7"/></svg></a>
                <span className="sphere contact__orb" aria-hidden="true"></span>
      </div>
    </section>
  );
}
