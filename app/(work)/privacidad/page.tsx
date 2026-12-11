import type { Metadata } from "next";

import { siteConfig } from "../../../content/site";
import { CONSENT_VERSION } from "../../../content/solicitud";
import { NegociosFooter, NegociosHeader } from "../../components/negocios/NegociosShell";

export const metadata: Metadata = {
  title: "Política de tratamiento de datos | Tito Agudelo",
  description: "Cómo trato los datos personales que me envías desde work.tito.website.",
  alternates: { canonical: "/privacidad" },
};

// TODO(tito): revisar este texto (idealmente con un abogado) y completar tu número de documento.
export default function PrivacidadRoute() {
  return (
    <div className="negocios">
      <NegociosHeader />
      <main id="main-content" className="n-section c-wallpaper">
        <article className="n-wrap negocios-legal">
          <p className="n-kicker">Ley 1581 de 2012</p>
          <h1>Política de tratamiento de datos personales</h1>
          <p className="negocios-legal__meta">Versión {CONSENT_VERSION}</p>

          <h2>Responsable</h2>
          <p>Tito Agudelo, desarrollador de software independiente, Bogotá, Colombia. Correo: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.</p>

          <h2>Qué datos recojo</h2>
          <p>Los que escribes en el formulario de solicitud: nombre, número de WhatsApp, correo (opcional), nombre y sector de tu negocio (opcional) y la descripción de tu proyecto, plazos y presupuesto aproximado.</p>

          <h2>Para qué los uso</h2>
          <p>Solo para responder tu solicitud, preparar una propuesta, comunicarme contigo sobre tu proyecto y, si trabajamos juntos, gestionarlo. No vendo ni cedo tus datos a terceros ni los uso para publicidad.</p>

          <h2>Dónde se guardan</h2>
          <p>En servicios de infraestructura en la nube (base de datos y envío de correos) que actúan como encargados del tratamiento y pueden estar fuera de Colombia.</p>

          <h2>Tus derechos</h2>
          <p>Puedes conocer, actualizar, rectificar y pedir que se eliminen tus datos, o revocar esta autorización, escribiendo a <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. Respondo consultas en máximo 10 días hábiles y reclamos en máximo 15 días hábiles.</p>

          <h2>Cuánto tiempo los conservo</h2>
          <p>Mientras sea necesario para atender tu solicitud o el proyecto, y hasta dos años después del último contacto, salvo que pidas su eliminación antes.</p>
        </article>
      </main>
      <NegociosFooter />
    </div>
  );
}
