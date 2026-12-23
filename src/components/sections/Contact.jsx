import { InkEyeIllustration } from '../ui/Illustrations';
import { personalInfo } from '../../data/portfolio';

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Contacto de ${data.get('nombre')}`);
    const body = encodeURIComponent(`${data.get('mensaje')}\n\n${data.get('email')}`);
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    /* Dark section — intentionally always dark (editorial contrast) */
    <section id="contacto" className="py-28" style={{ backgroundColor: '#1A1210' }}>
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">

        {/* Left — info */}
        <div>
          <p className="section-label reveal mb-4" style={{ color: 'rgba(193,122,42,0.85)' }}>
            Contacto
          </p>
          <h2
            className="font-display italic font-bold leading-tight reveal reveal-delay-1 mb-6"
            style={{ fontSize: 'clamp(2.8rem, 6vw, 3.8rem)', color: '#F0E6D2' }}
          >
            Hablemos<br/>
            <span style={{ color: '#D4924A' }}>pronto.</span>
          </h2>
          <p className="text-sm leading-relaxed reveal reveal-delay-2 max-w-sm" style={{ color: 'rgba(224,210,190,0.65)' }}>
            Abierto a prácticas, proyectos y una buena conversación sobre tecnología.
          </p>

          {/* Contact details */}
          <div className="mt-10 space-y-4 reveal reveal-delay-3">
            {[
              { label: 'Email',     value: personalInfo.email },
              { label: 'Ubicación', value: personalInfo.location },
            ].filter(({ value }) => value).map(({ label, value }) => (
              <div key={label} className="flex gap-4 items-baseline">
                <span
                  className="text-[0.65rem] uppercase tracking-widest font-medium shrink-0"
                  style={{ color: '#C17A2A', width: '7rem' }}
                >
                  {label}
                </span>
                <span className="text-sm" style={{ color: 'rgba(224,210,190,0.8)' }}>{value}</span>
              </div>
            ))}
          </div>

          {/* Ink eye decoration */}
          <div className="mt-12 opacity-20 animate-drift-slow">
            <InkEyeIllustration className="w-32 h-32" style={{ color: '#F4EDE4' }} />
          </div>
        </div>

        {/* Right — form */}
        <div className="reveal reveal-delay-2">
          {personalInfo.email && (
            <form onSubmit={handleSubmit} className="space-y-5">
              {[
                { name: 'nombre', label: 'Nombre', type: 'text',  placeholder: 'Tu nombre' },
                { name: 'email',  label: 'Email',  type: 'email', placeholder: 'tu@email.com' },
              ].map(({ name, label, type, placeholder }) => (
                <div key={name}>
                  <label
                    htmlFor={name}
                    className="block text-xs uppercase tracking-widest mb-2"
                    style={{ color: '#C17A2A' }}
                  >
                    {label}
                  </label>
                  <input
                    id={name}
                    type={type}
                    name={name}
                    placeholder={placeholder}
                    required
                    className="contact-input"
                  />
                </div>
              ))}

              <div>
                <label
                  htmlFor="mensaje"
                  className="block text-xs uppercase tracking-widest mb-2"
                  style={{ color: '#C17A2A' }}
                >
                  Mensaje
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows={5}
                  placeholder="Cuéntame sobre tu proyecto..."
                  required
                  className="contact-input"
                  style={{ resize: 'none' }}
                />
              </div>

              <button type="submit" className="submit-btn">
                Escribirme un correo
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}
