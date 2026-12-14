import type { Metadata } from "next"
import Link from "next/link"

import { LegalPage, Pending } from "@/components/legal-page"

export const metadata: Metadata = { title: "Contacto legal" }

export default function Page() {
  return (
    <LegalPage
      title="Contacto legal"
      current="/contacto-legal"
      intro="Cómo comunicarte con WARF para cuestiones legales, de privacidad o de seguridad."
    >
      <h2>1. Datos de contacto</h2>
      <table>
        <tbody>
          <tr>
            <th scope="row">Organización</th>
            <td>World Animals Rights Foundation (WARF)</td>
          </tr>
          <tr>
            <th scope="row">Correo general</th>
            <td>
              <Pending />
            </td>
          </tr>
          <tr>
            <th scope="row">Correo de privacidad</th>
            <td>
              <Pending />
            </td>
          </tr>
          <tr>
            <th scope="row">Dirección postal</th>
            <td>
              <Pending />
            </td>
          </tr>
          <tr>
            <th scope="row">Delegado de protección de datos</th>
            <td>
              <Pending />
            </td>
          </tr>
        </tbody>
      </table>

      <h2>2. Dejar de recibir información</h2>
      <p>
        No necesitas escribirnos: entra en{" "}
        <Link href="/baja">darse de baja</Link>, escribe tu correo y lo
        eliminaremos al momento. Cada correo que te enviemos incluirá también un
        enlace de baja.
      </p>

      <h2>3. Ejercer tus derechos de protección de datos</h2>
      <p>
        Para ejercer tus derechos de acceso, rectificación, supresión,
        oposición, limitación o portabilidad, envía tu solicitud al correo de
        privacidad indicando:
      </p>
      <ol>
        <li>El derecho que quieres ejercer.</li>
        <li>El correo electrónico con el que te inscribiste.</li>
        <li>Una forma de contactarte para responderte.</li>
      </ol>
      <p>
        Te responderemos en el plazo máximo de un mes. Solo te pediremos
        información adicional si es necesaria para confirmar tu identidad.
      </p>

      <h2>4. Otros motivos de contacto</h2>
      <ul>
        <li>Errores en los textos o en la información legal.</li>
        <li>Uso indebido de la marca WARF.</li>
        <li>
          Avisos sobre vulnerabilidades de seguridad (ver{" "}
          <Link href="/seguridad">seguridad y confidencialidad</Link>).
        </li>
        <li>
          Dudas sobre el <Link href="/uso-ia">uso de IA</Link> en la web.
        </li>
      </ul>

      <h2>5. Autoridad de control</h2>
      <p>
        Si no quedas satisfecho con nuestra respuesta, puedes presentar una
        reclamación ante la Agencia Española de Protección de Datos:{" "}
        <a href="https://www.aepd.es" rel="noopener noreferrer" target="_blank">
          www.aepd.es
        </a>
        .
      </p>
    </LegalPage>
  )
}
