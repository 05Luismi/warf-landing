import type { Metadata } from "next"
import Link from "next/link"

import { LegalPage, Pending } from "@/components/legal-page"

export const metadata: Metadata = { title: "Aviso legal" }

export default function Page() {
  return (
    <LegalPage
      title="Aviso legal"
      current="/aviso-legal"
      intro="Quién está detrás de esta web y en qué condiciones puedes usarla."
    >
      <h2>1. Titular del sitio web</h2>
      <p>
        En cumplimiento del artículo 10 de la Ley 34/2002, de servicios de la
        sociedad de la información y de comercio electrónico (LSSI-CE), se
        informa de los datos del titular:
      </p>
      <table>
        <tbody>
          <tr>
            <th scope="row">Denominación</th>
            <td>World Animals Rights Foundation (WARF)</td>
          </tr>
          <tr>
            <th scope="row">Naturaleza</th>
            <td>
              Organización no gubernamental sin ánimo de lucro (forma jurídica:{" "}
              <Pending />)
            </td>
          </tr>
          <tr>
            <th scope="row">NIF</th>
            <td>
              <Pending />
            </td>
          </tr>
          <tr>
            <th scope="row">Domicilio</th>
            <td>
              <Pending />
            </td>
          </tr>
          <tr>
            <th scope="row">Registro</th>
            <td>
              Inscripción en el registro de fundaciones o asociaciones
              correspondiente: <Pending />
            </td>
          </tr>
          <tr>
            <th scope="row">Contacto</th>
            <td>
              Correo electrónico: <Pending />. Ver también{" "}
              <Link href="/contacto-legal">contacto legal</Link>.
            </td>
          </tr>
        </tbody>
      </table>

      <h2>2. Objeto</h2>
      <p>
        Esta web presenta a WARF, explica lo que defiende y permite que
        cualquier persona se inscriba, de forma gratuita y voluntaria, para
        recibir información por correo electrónico. No se venden productos ni
        servicios y no se solicitan pagos.
      </p>

      <h2>3. Propiedad intelectual e industrial</h2>
      <p>
        El nombre WARF, el logotipo, los textos, las fotografías y el diseño de
        esta web pertenecen a WARF o se usan con autorización. Puedes compartir
        enlaces a la web y citar fragmentos breves indicando la fuente. No está
        permitido modificar el logotipo ni usarlo de forma que sugiera una
        relación con WARF que no existe.
      </p>

      <h2>4. Responsabilidad</h2>
      <p>
        Procuramos que la información sea correcta y esté actualizada, pero no
        podemos garantizar que no contenga errores. Si detectas alguno, te
        agradeceremos que nos lo comuniques. WARF no se hace responsable del
        contenido de sitios externos enlazados desde esta web.
      </p>

      <h2>5. Normas relacionadas</h2>
      <ul>
        <li>
          <Link href="/condiciones">Condiciones de uso</Link>
        </li>
        <li>
          <Link href="/privacidad">Política de privacidad</Link>
        </li>
        <li>
          <Link href="/cookies">Política de cookies</Link>
        </li>
      </ul>

      <h2>6. Legislación aplicable</h2>
      <p>
        Este aviso se rige por la legislación española. Para cualquier
        controversia, las partes se someten a los juzgados y tribunales que
        correspondan conforme a la ley.
      </p>
    </LegalPage>
  )
}
