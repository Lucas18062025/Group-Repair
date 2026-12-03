interface PublicLandingProps {
  onRequestRepair: () => void;
  onTrackOrder: () => void;
  onContactWorkshop: () => void;
}

const SERVICES = [
  {
    code: "01",
    title: "Telefonía móvil y tablets",
    description:
      "Cambio de módulos, baterías, pines de carga y reparación integral ante fallas de encendido, imagen o humedad.",
    highlight: "Repuestos seleccionados y pruebas funcionales"
  },
  {
    code: "02",
    title: "Microsoldadura y placas",
    description:
      "Diagnóstico electrónico a nivel componente, reconstrucción de pistas, reballing y sustitución de circuitos integrados.",
    highlight: "Instrumental de precisión en laboratorio"
  },
  {
    code: "03",
    title: "Electrodomésticos y electrónica",
    description:
      "Reparación de placas de control, fuentes de alimentación y equipos electrónicos con verificación de seguridad eléctrica.",
    highlight: "Diagnóstico técnico documentado"
  },
  {
    code: "04",
    title: "Diagnóstico y garantía",
    description:
      "Presupuesto detallado antes de intervenir tu equipo, seguimiento transparente del estado y garantía escrita por trabajo.",
    highlight: "Sin reparaciones ni cargos sorpresa"
  }
] as const;

const PILLARS = [
  {
    title: "Recepción y trazabilidad real",
    description:
      "Cada equipo ingresa con registro de estado físico, accesorios y código único de orden para que sepas exactamente en qué etapa está."
  },
  {
    title: "Presupuesto claro antes de reparar",
    description:
      "Evaluamos la falla en banco técnico y te informamos el alcance y valor del trabajo para que apruebes con total tranquilidad."
  },
  {
    title: "Control de calidad previo a la entrega",
    description:
      "Verificamos cada función clave después de la reparación para entregar tu equipo probado, seguro y respaldado por garantía."
  }
] as const;

export default function PublicLanding({
  onRequestRepair,
  onTrackOrder,
  onContactWorkshop
}: PublicLandingProps) {
  return (
    <div className="content public-landing">
      <section id="inicio" className="landing-hero" aria-labelledby="landing-hero-title">
        <div className="landing-hero-copy">
          <p className="eyebrow landing-eyebrow">Servicio técnico de precisión · San Miguel de Tucumán</p>
          <h2 id="landing-hero-title">Group Repair — Taller Especializado</h2>
          <p className="landing-lead">
            Diagnóstico técnico profesional, microsoldadura y reparación garantizada para celulares,
            electrodomésticos y electrónica. Seguimiento transparente desde la recepción hasta la entrega.
          </p>
          <div className="landing-hero-actions">
            <button className="primary landing-cta-primary" type="button" onClick={onRequestRepair}>
              Solicitar presupuesto
            </button>
            <button className="secondary landing-cta-secondary" type="button" onClick={onTrackOrder}>
              Consultar estado de orden
            </button>
            <a className="landing-text-link" href="#contacto">
              Ver horarios y contacto
            </a>
          </div>
        </div>

        <aside className="landing-hero-card" aria-label="Compromisos del taller">
          <span className="landing-badge">Atención técnica garantizada</span>
          <ul className="landing-trust-list">
            <li>
              <strong>Diagnóstico preciso</strong>
              <span>Evaluación en banco especializado antes de emitir presupuesto.</span>
            </li>
            <li>
              <strong>Trazabilidad por código</strong>
              <span>Consultá el avance de tu reparación con tu número de orden y teléfono.</span>
            </li>
            <li>
              <strong>Repuestos y respaldo</strong>
              <span>Componentes verificados, control de calidad final y garantía documentada.</span>
            </li>
          </ul>
        </aside>
      </section>

      <section id="servicios" className="landing-section" aria-labelledby="landing-services-title">
        <header className="landing-section-header">
          <div>
            <p className="eyebrow">Especialidades del taller</p>
            <h2 id="landing-services-title">Servicios y soluciones técnicas</h2>
          </div>
          <p className="landing-section-subtitle">
            Combinamos experiencia técnica, instrumental de laboratorio y procesos ordenados para cuidar cada equipo.
          </p>
        </header>

        <div className="landing-services-grid">
          {SERVICES.map((service) => (
            <article className="landing-service-card" key={service.code}>
              <span className="operation-icon" aria-hidden="true">{service.code}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <small className="landing-service-tag">{service.highlight}</small>
            </article>
          ))}
        </div>
      </section>

      <section id="nosotros" className="landing-section landing-about" aria-labelledby="landing-about-title">
        <header className="landing-section-header">
          <div>
            <p className="eyebrow">Por qué elegir Group Repair</p>
            <h2 id="landing-about-title">Un proceso claro de principio a fin</h2>
          </div>
          <p className="landing-section-subtitle">
            Trabajamos con estándares profesionales de taller para brindarte confianza, tiempos previsibles y comunicación directa.
          </p>
        </header>

        <div className="landing-about-layout">
          <div className="landing-pillars-grid">
            {PILLARS.map((pillar, index) => (
              <article className="landing-pillar-card" key={pillar.title}>
                <span className="landing-pillar-step" aria-hidden="true">0{index + 1}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>

          <figure className="landing-about-media">
            <img
              src="/repair-detail.jpg"
              alt="Técnico de Group Repair trabajando en la reparación de precisión de un smartphone abierto"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              <span>Laboratorio técnico</span>
              <strong>Precisión en cada intervención</strong>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="contacto" className="landing-section" aria-labelledby="landing-contact-title">
        <header className="landing-section-header">
          <div>
            <p className="eyebrow">Canales de atención</p>
            <h2 id="landing-contact-title">Contacto, horarios y ubicación</h2>
          </div>
        </header>

        <div className="landing-contact-grid">
          <article className="panel-card landing-contact-card">
            <p className="eyebrow">Horarios de atención</p>
            <h3>Lunes a sábado</h3>
            <p>Atención continua de <strong>9:00 a 21:00 hs</strong>.</p>
            <p className="landing-muted">Domingos y feriados: cerrado.</p>
          </article>

          <article className="panel-card landing-contact-card">
            <p className="eyebrow">Ubicación</p>
            <h3>Buenos Aires 39, T4000 San Miguel de Tucumán, Tucumán</h3>
            <p>Recepción presencial de equipos para diagnóstico y reparación en laboratorio.</p>
            <p className="landing-muted">Consultá disponibilidad o coordiná tu ingreso por el asistente.</p>
            <a
              className="landing-map-link"
              href="https://www.google.com/maps/search/?api=1&query=Buenos+Aires+39+T4000+San+Miguel+de+Tucuman+Tucuman"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver en Google Maps
            </a>
          </article>

          <article className="panel-card landing-contact-card landing-contact-cta">
            <p className="eyebrow">Atención inmediata</p>
            <h3>¿Tenés un equipo para revisar?</h3>
            <p>Usá nuestro asistente virtual para pedir presupuesto, consultar una orden o dejar tus datos de contacto.</p>
            <div className="landing-contact-actions">
              <button className="primary" type="button" onClick={onRequestRepair}>
                Solicitar reparación
              </button>
              <button className="secondary" type="button" onClick={onContactWorkshop}>
                Hablar con el taller
              </button>
            </div>
          </article>
        </div>
      </section>

      <section className="landing-dev-promo" aria-label="Soluciones de desarrollo y ciberseguridad">
        <div className="landing-dev-copy">
          <p className="eyebrow">Desarrollo a medida &amp; ciberseguridad</p>
          <p className="landing-dev-text">
            ¿Necesitás un sistema de gestión a medida o una auditoría de seguridad para tu negocio?
            Conocé más soluciones desarrolladas por <strong>Lucas Villagra</strong>.
          </p>
        </div>
        <div className="landing-dev-links">
          <a
            className="secondary landing-dev-link"
            href="https://github.com/Lucas18062025/Group-Repair"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className="secondary landing-dev-link"
            href="https://www.linkedin.com/in/lucas-villagra-cybersecurity"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="primary landing-dev-link"
            href="https://portafolio.lucaslean1806.workers.dev/"
            target="_blank"
            rel="noreferrer"
          >
            Ver portafolio
          </a>
        </div>
      </section>
    </div>
  );
}
