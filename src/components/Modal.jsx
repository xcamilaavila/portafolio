import { useEffect, useRef } from 'react';
import Media from './Media';

export default function Modal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const last = document.activeElement;
    document.body.classList.add('no-scroll');
    if (closeRef.current) closeRef.current.focus();
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('no-scroll');
      if (last && last.focus) last.focus();
    };
  }, [onClose]);

  return (
    <div className="modal">
      <div className="modal__backdrop" onClick={onClose}></div>
      <div className="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <button className="modal__close" ref={closeRef} onClick={onClose} aria-label="Cerrar">✕</button>
        <div className="modal__media"><Media project={project} /></div>
        <div className="modal__body">
          <span className="tag">{project.tag}</span>
          <h3 id="modalTitle">{project.title}</h3>
          <p>{project.desc}</p>
          <div>
            {project.link && <a className="pin-card__link" href={project.link.href} target="_blank" rel="noopener">{project.link.label}</a>}
          </div>
        </div>
      </div>
    </div>
  );
}
