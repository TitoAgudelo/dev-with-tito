"use client";

import { ArrowRight, Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { INTRO_COPY } from "../../../content/solicitud";
import RequestForm from "./RequestForm";

const POINTS = INTRO_COPY.points;

type PointId = (typeof POINTS)[number]["id"];

const DAYS = [
  { d: "L", n: 14 }, { d: "M", n: 15 }, { d: "M", n: 16 }, { d: "J", n: 17 },
  { d: "V", n: 18 }, { d: "S", n: 19 }, { d: "D", n: 20 }, { d: "L", n: 21 },
];

function PreviewCard({ active }: { readonly active: PointId }) {
  if (active === "alcance") {
    return (
      <div className="n-intro-card">
        <p className="n-intro-card__title">Alcance del proyecto</p>
        {["Página de inicio y servicios", "Catálogo con 30 productos", "Botón y asistente de WhatsApp", "Formulario de contacto"].map((item) => (
          <p key={item} className="n-intro-card__check"><Check size={16} aria-hidden="true" /> {item}</p>
        ))}
        <p className="n-intro-card__out">Fuera de alcance: pagos en línea (fase 2)</p>
      </div>
    );
  }
  if (active === "presupuesto") {
    return (
      <div className="n-intro-card">
        <p className="n-intro-card__title">Propuesta</p>
        {[["Diseño", 30], ["Desarrollo", 50], ["Lanzamiento y capacitación", 20]].map(([label, pct]) => (
          <div key={label} className="n-intro-card__row"><span>{label}</span><b>{pct}%</b></div>
        ))}
        <div className="n-intro-card__total"><span>Precio fijo acordado</span><Check size={18} aria-hidden="true" /></div>
        <p className="n-intro-card__muted">Pagos por etapas, contra entregas.</p>
      </div>
    );
  }
  if (active === "avances") {
    return (
      <div className="n-intro-card">
        <p className="n-intro-card__title">Avance semanal</p>
        {[["Diseño aprobado", "done"], ["Catálogo cargado", "done"], ["Asistente de WhatsApp", "doing"], ["Revisión contigo", "todo"]].map(([label, state]) => (
          <div key={label} className="n-intro-card__row">
            <span>{label}</span>
            <em className={`n-intro-chip n-intro-chip--${state}`}>{INTRO_COPY.states[state as keyof typeof INTRO_COPY.states]}</em>
          </div>
        ))}
        <div className="n-intro-card__bar"><i style={{ width: "62%" }} /></div>
      </div>
    );
  }
  if (active === "soporte") {
    return (
      <div className="n-intro-card">
        <p className="n-intro-card__title">Soporte</p>
        <p className="n-intro-msg n-intro-msg--in">Hola Tito, ¿puedo cambiar la foto del menú?</p>
        <p className="n-intro-msg n-intro-msg--out">¡Claro! Te dejo el paso a paso, o lo hago yo hoy.</p>
        <p className="n-intro-card__muted">Mantenimiento mensual opcional.</p>
      </div>
    );
  }
  return (
    <div className="n-intro-card">
      <p className="n-intro-card__title">Planificación</p>
      <div className="n-intro-days">
        {DAYS.map((day, index) => (
          <span key={`${day.d}-${day.n}`} className={index === 3 ? "is-today" : undefined}><small>{day.d}</small>{day.n}</span>
        ))}
      </div>
      <div className="n-intro-gantt">
        <div className="n-intro-task n-intro-task--yellow" style={{ gridColumn: "1 / 4" }}><b>Diseño de la página</b><small>Semana 1</small></div>
        <div className="n-intro-task n-intro-task--blue" style={{ gridColumn: "3 / 7" }}><b>Catálogo y WhatsApp</b><small>Semana 2</small></div>
        <div className="n-intro-task n-intro-task--green" style={{ gridColumn: "6 / 9" }}><b>Revisión contigo</b><small>Semana 3</small></div>
      </div>
    </div>
  );
}

export default function SolicitudFlow() {
  const [started, setStarted] = useState(false);
  const [active, setActive] = useState<PointId>("cronograma");
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (started) formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [started]);

  if (started) {
    return <div ref={formRef} className="solicitud-wrap"><RequestForm /></div>;
  }

  return (
    <section className="n-intro" aria-labelledby="intro-title">
      <div className="n-intro__copy">
        <p className="n-pill">{INTRO_COPY.pill}</p>
        <h1 id="intro-title">{INTRO_COPY.title}</h1>
        <p className="n-intro__lead">{INTRO_COPY.lead}</p>
        <button type="button" className="n-btn n-btn--ink" onClick={() => setStarted(true)}>{INTRO_COPY.start} <ArrowRight size={18} aria-hidden="true" /></button>

        <ul className="n-intro__points">
          {POINTS.map((point) => {
            const isActive = point.id === active;
            return (
              <li key={point.id}>
                <button
                  type="button"
                  className={`n-intro__point${isActive ? " is-active" : ""}`}
                  aria-expanded={isActive}
                  onClick={() => setActive(point.id)}
                  onMouseEnter={() => setActive(point.id)}
                >
                  <span>{point.title}</span>
                  {isActive ? <small>{point.detail}</small> : null}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="n-intro__visual" aria-hidden="true">
        <div className="n-intro__card-wrap" key={active}><PreviewCard active={active} /></div>
      </div>
    </section>
  );
}
