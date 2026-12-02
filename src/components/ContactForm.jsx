import { useState } from 'react';
import { WEB3FORMS_KEY, MI_CORREO } from '../config';

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export default function ContactForm() {
  const [vals, setVals] = useState({ name: '', email: '', message: '' });
  const [bad, setBad] = useState({});
  const [hp, setHp] = useState(false);
  const [status, setStatus] = useState({ text: '', cls: '' });
  const [sending, setSending] = useState(false);

  const change = (e) => {
    const { name, value } = e.target;
    setVals((v) => ({ ...v, [name]: value }));
    setBad((b) => ({ ...b, [name]: false }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const b = {
      name: !vals.name.trim(),
      email: !emailOk(vals.email.trim()),
      message: !vals.message.trim(),
    };
    setBad(b);
    if (b.name || b.email || b.message) { setStatus({ text: 'Revisa los campos marcados.', cls: 'is-err' }); return; }
    if (hp) return; // anti-spam

    // Sin clave: abre la app de correo con el mensaje escrito
    if (!WEB3FORMS_KEY || WEB3FORMS_KEY.startsWith('PEGA_AQUI')) {
      window.location.href = 'mailto:' + MI_CORREO + '?subject=' + encodeURIComponent('Mensaje desde tu portafolio') +
        '&body=' + encodeURIComponent(vals.message + '\n\n' + vals.name + ' (' + vals.email + ')');
      return;
    }

    setSending(true); setStatus({ text: 'Enviando…', cls: '' });
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: 'Nuevo mensaje desde tu portafolio',
          from_name: 'Portafolio Camila Paz Ávila',
          name: vals.name.trim(), email: vals.email.trim(), message: vals.message.trim(),
        }),
      });
      const d = await r.json();
      if (d && d.success) {
        setVals({ name: '', email: '', message: '' });
        setStatus({ text: '¡Gracias! Tu mensaje llegó, te respondo pronto ✦', cls: 'is-ok' });
      } else {
        setStatus({ text: 'No se pudo enviar. Escríbeme a ' + MI_CORREO, cls: 'is-err' });
      }
    } catch (err) {
      setStatus({ text: 'No se pudo enviar. Escríbeme a ' + MI_CORREO, cls: 'is-err' });
    }
    setSending(false);
  };

  return (
    <form className="cform" onSubmit={submit} noValidate>
      <input type="checkbox" className="cform__hp" tabIndex={-1} autoComplete="off" aria-hidden="true" checked={hp} onChange={(e) => setHp(e.target.checked)} />
      <label className="cform__field"><span>Nombre</span>
        <input type="text" name="name" placeholder="Tu nombre" autoComplete="name" className={bad.name ? 'is-bad' : ''} value={vals.name} onChange={change} />
      </label>
      <label className="cform__field"><span>Correo</span>
        <input type="email" name="email" placeholder="tucorreo@gmail.com" autoComplete="email" className={bad.email ? 'is-bad' : ''} value={vals.email} onChange={change} />
      </label>
      <label className="cform__field"><span>Mensaje</span>
        <textarea name="message" rows="4" placeholder="Cuéntame tu idea…" className={bad.message ? 'is-bad' : ''} value={vals.message} onChange={change}></textarea>
      </label>
      <button type="submit" className="btn btn--outline btn--hablemos" disabled={sending}>Enviar mensaje <span aria-hidden="true">✦</span></button>
      <p className={'cform__status ' + status.cls} role="status" aria-live="polite">{status.text}</p>
    </form>
  );
}
