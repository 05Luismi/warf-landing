import type { Metadata } from "next"
import Link from "next/link"

import { LegalPage } from "@/components/legal-page"

export const metadata: Metadata = { title: "Condiciones de uso" }

export default function Page() {
  return (
    <LegalPage
      title="Condiciones de uso"
      current="/condiciones"
      intro="Las reglas para usar esta web y la inscripción gratuita, explicadas con claridad."
    >
      <h2>1. Aceptación</h2>
      <p>
        Al navegar por esta web aceptas estas condiciones. Si no estás de
        acuerdo, te pedimos que no la utilices.
      </p>

      <h2>2. Uso gratuito</h2>
      <p>
        El acceso a la web y la inscripción en la comunidad de WARF son
        gratuitos. Unirte no crea ninguna obligación económica ni de
        participación. No hay cuotas, pagos ni permanencia.
      </p>

      <h2>3. Inscripción</h2>
      <ul>
        <li>Debes usar un correo electrónico propio y real.</li>
        <li>No puedes inscribir a otra persona sin su permiso.</li>
        <li>
          Puedes darte de baja cuando quieras desde{" "}
          <Link href="/baja">darse de baja</Link> o desde el enlace de cada
          correo.
        </li>
        <li>
          Podemos eliminar inscripciones que parezcan automáticas, falsas o
          hechas con mala fe.
        </li>
      </ul>

      <h2>4. Uso responsable de la web</h2>
      <p>Te comprometes a no:</p>
      <ul>
        <li>
          Enviar contenido ilícito, ofensivo o que vulnere derechos de terceros.
        </li>
        <li>Intentar acceder sin autorización a sistemas o datos.</li>
        <li>Saturar el formulario con envíos automatizados.</li>
        <li>Usar la marca WARF para suplantar a la organización.</li>
      </ul>

      <h2>5. Contenidos</h2>
      <p>
        Los contenidos tienen un fin informativo y de sensibilización. No
        constituyen asesoramiento veterinario, científico ni jurídico. Cuando
        compartamos datos, indicaremos sus fuentes.
      </p>

      <h2>6. Disponibilidad</h2>
      <p>
        Intentamos que la web esté siempre disponible, pero puede haber
        interrupciones por mantenimiento o causas técnicas ajenas a WARF.
      </p>

      <h2>7. Cambios</h2>
      <p>
        Podemos actualizar estas condiciones. La versión vigente es siempre la
        publicada en esta página, con su fecha de actualización.
      </p>

      <h2>8. Más información</h2>
      <p>
        Consulta también el <Link href="/aviso-legal">aviso legal</Link> y la{" "}
        <Link href="/privacidad">política de privacidad</Link>.
      </p>
    </LegalPage>
  )
}
