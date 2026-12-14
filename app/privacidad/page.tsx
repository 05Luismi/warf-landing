import type { Metadata } from "next"
import Link from "next/link"

import { LegalPage, Pending } from "@/components/legal-page"
import { CONSENT_TEXT } from "@/lib/site"

export const metadata: Metadata = { title: "Política de privacidad" }

export default function Page() {
  return (
    <LegalPage
      title="Política de privacidad"
      current="/privacidad"
      intro="Te pedimos un único dato, tu correo, y solo lo usamos para lo que nos has autorizado."
    >
      <h2>1. Responsable del tratamiento</h2>
      <ul>
        <li>
          <strong>Identidad:</strong> World Animals Rights Foundation (WARF).
        </li>
        <li>
          <strong>NIF:</strong> <Pending />
        </li>
        <li>
          <strong>Domicilio:</strong> <Pending />
        </li>
        <li>
          <strong>Correo de privacidad:</strong> <Pending />
        </li>
        <li>
          <strong>Delegado de protección de datos:</strong> <Pending /> (si la
          organización lo designa).
        </li>
      </ul>

      <h2>2. Qué datos tratamos</h2>
      <p>Cuando te inscribes en el formulario de la landing guardamos:</p>
      <ul>
        <li>
          Tu <strong>dirección de correo electrónico</strong>.
        </li>
        <li>
          La <strong>fecha y hora</strong> de tu consentimiento, el texto exacto
          de la casilla que marcaste («{CONSENT_TEXT}») y la versión de esta
          política. Lo necesitamos para poder demostrar que nos diste permiso.
        </li>
      </ul>
      <p>
        No te pedimos nombre, teléfono, dirección ni ningún otro dato. No
        guardamos tu dirección IP junto a la inscripción.
      </p>
      <p>
        Además, nuestro proveedor de alojamiento registra de forma técnica datos
        de conexión (como la dirección IP y el navegador) para servir la web y
        protegerla frente a abusos. Ver el apartado 5.
      </p>

      <h2>3. Para qué los usamos y con qué base legal</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Finalidad</th>
            <th scope="col">Base legal</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              Enviarte por correo información sobre WARF, sus principios y
              formas de participar.
            </td>
            <td>Tu consentimiento (art. 6.1.a RGPD y art. 21 LSSI-CE).</td>
          </tr>
          <tr>
            <td>Conservar la prueba de tu consentimiento.</td>
            <td>
              Cumplimiento de una obligación legal (art. 6.1.c y art. 7.1 RGPD).
            </td>
          </tr>
          <tr>
            <td>Mantener la web disponible y segura.</td>
            <td>Interés legítimo en proteger el servicio (art. 6.1.f RGPD).</td>
          </tr>
        </tbody>
      </table>
      <p>
        No elaboramos perfiles ni tomamos decisiones automatizadas sobre ti. No
        usamos tu correo para publicidad de terceros.
      </p>

      <h2>4. Cuánto tiempo los conservamos</h2>
      <p>
        Conservamos tu correo mientras sigas inscrito. Cuando te das de baja, lo
        eliminamos de nuestra base de datos de inmediato. Podríamos conservar,
        bloqueada, la prueba del consentimiento durante el plazo en que pudieran
        exigirse responsabilidades: <Pending />.
      </p>

      <h2>5. Quién más accede a los datos</h2>
      <p>
        No cedemos ni vendemos tus datos. Solo acceden a ellos los proveedores
        técnicos que necesitamos para que la web funcione, que actúan como
        encargados del tratamiento:
      </p>
      <ul>
        <li>
          <strong>Vercel Inc.</strong> (EE. UU.): alojamiento de la web y
          ejecución del formulario. Trata datos de conexión.
        </li>
        <li>
          <strong>Upstash Inc.</strong> (EE. UU.): base de datos donde se guarda
          tu inscripción. Región de almacenamiento: <Pending />.
        </li>
      </ul>
      <p>
        Cuando un proveedor pueda tratar datos fuera del Espacio Económico
        Europeo, la transferencia se ampara en el Marco de Privacidad de Datos
        UE-EE. UU. o en cláusulas contractuales tipo aprobadas por la Comisión
        Europea.
      </p>
      <p>
        Actualmente la web <strong>no envía correos automáticos</strong>. Si en
        el futuro contratamos un servicio de envío, lo añadiremos a esta lista
        antes de usarlo y cada mensaje incluirá un enlace gratuito y sencillo
        para darte de baja.
      </p>

      <h2>6. Tus derechos</h2>
      <p>Puedes ejercer en cualquier momento, sin coste, tus derechos de:</p>
      <ul>
        <li>Acceso a tus datos.</li>
        <li>Rectificación de datos inexactos.</li>
        <li>Supresión de tus datos.</li>
        <li>Oposición y limitación del tratamiento.</li>
        <li>Portabilidad.</li>
        <li>
          <strong>Retirada del consentimiento</strong>, sin que afecte a los
          tratamientos anteriores.
        </li>
      </ul>
      <p>
        <strong>Cómo ejercerlos:</strong> para dejar de recibir información, usa
        la página <Link href="/baja">darse de baja</Link>, que elimina tu correo
        al instante. Para el resto de derechos, escríbenos a través de los
        medios de <Link href="/contacto-legal">contacto legal</Link>, indicando
        el derecho que ejerces y el correo inscrito.
      </p>
      <p>
        Si consideras que no hemos atendido bien tu solicitud, puedes reclamar
        ante la Agencia Española de Protección de Datos en{" "}
        <a href="https://www.aepd.es" rel="noopener noreferrer" target="_blank">
          www.aepd.es
        </a>
        .
      </p>

      <h2>7. Menores de edad</h2>
      <p>
        La inscripción está pensada para personas de 14 años o más. Si tienes
        menos de 14 años, necesitas el permiso de tu madre, padre o tutor legal.
      </p>

      <h2>8. Cambios en esta política</h2>
      <p>
        Si cambiamos esta política de forma relevante, lo indicaremos en esta
        página con una nueva fecha de actualización y, si afecta a tus datos, te
        lo comunicaremos.
      </p>
    </LegalPage>
  )
}
