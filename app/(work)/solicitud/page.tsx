import type { Metadata } from "next";

import { NegociosFooter, NegociosHeader } from "../../components/negocios/NegociosShell";
import SolicitudFlow from "../../components/negocios/SolicitudFlow";

export const metadata: Metadata = {
  title: "Cuéntame tu proyecto | Tito Agudelo",
  description: "Solicita una cotización para tu página web, app móvil, asistente de IA o sistema a medida. Toma 2 minutos.",
  alternates: { canonical: "/solicitud" },
};

export default function SolicitudRoute() {
  return (
    <div className="negocios">
      <NegociosHeader />
      <main id="main-content" className="solicitud-main c-wallpaper">
        <div className="n-wrap">
          <SolicitudFlow />
        </div>
      </main>
      <NegociosFooter />
    </div>
  );
}
