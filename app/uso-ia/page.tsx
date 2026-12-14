import type { Metadata } from "next"
import Link from "next/link"

import { LegalPage, Pending } from "@/components/legal-page"

export const metadata: Metadata = { title: "Uso responsable de IA" }

export default function Page() {
  return (
    <LegalPage
      title="Uso responsable de IA"
      current="/uso-ia"
      intro="Cómo hemos usado la inteligencia artificial en esta web y qué límites nos ponemos."
    >
      <h2>1. Nuestro enfoque</h2>
      <p>
        En WARF entendemos la inteligencia artificial como una herramienta de
        apoyo, nunca como sustituta del criterio humano. Aplicamos los mismos
        principios que al resto de nuestro trabajo: honestidad, transparencia y
        respeto por la dignidad de todos los seres vivos.
      </p>

      <h2>2. Dónde se ha usado IA en esta web</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Uso</th>
            <th scope="col">Detalle</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Desarrollo del código</td>
            <td>
              El equipo ha utilizado un asistente de programación basado en IA
              para escribir y revisar parte del código. Todo el código ha sido
              revisado y probado por personas.
            </td>
          </tr>
          <tr>
            <td>Redacción de textos</td>
            <td>
              Algunos textos se han redactado con ayuda de IA y han sido
              revisados por el equipo para ajustarlos al tono y a la información
              real de WARF.
            </td>
          </tr>
          <tr>
            <td>Imágenes</td>
            <td>
              Las fotografías proceden de la guía de marca de WARF. Su origen
              (fotografía real o imagen generada o retocada con IA): <Pending />
              . No representan a personas reales de la comunidad ni campañas
              concretas.
            </td>
          </tr>
        </tbody>
      </table>

      <h2>3. Lo que la IA no hace aquí</h2>
      <ul>
        <li>No procesa tu correo electrónico ni ningún otro dato personal.</li>
        <li>No toma decisiones automatizadas sobre ti ni elabora perfiles.</li>
        <li>No hay chatbots ni asistentes automáticos en la web.</li>
        <li>
          No se usa para generar testimonios, cifras ni campañas inventadas.
        </li>
      </ul>

      <h2>4. Compromisos</h2>
      <ol>
        <li>Revisión humana de todo contenido antes de publicarlo.</li>
        <li>
          Indicar cuándo una imagen ha sido generada con IA, si se confirma.
        </li>
        <li>No crear imágenes que muestren violencia o sufrimiento animal.</li>
        <li>
          Cumplir las obligaciones de transparencia del Reglamento europeo de IA
          (Reglamento (UE) 2024/1689) que resulten aplicables.
        </li>
      </ol>

      <h2>5. Dudas o avisos</h2>
      <p>
        Si crees que algún contenido generado con IA es engañoso o inexacto,
        avísanos a través de <Link href="/contacto-legal">contacto legal</Link>.
      </p>
    </LegalPage>
  )
}
