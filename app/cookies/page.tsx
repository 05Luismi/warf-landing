import type { Metadata } from "next"

import { CookieSettingsButton } from "@/components/cookie-banner"
import { LegalPage } from "@/components/legal-page"
import { COOKIE_NAME } from "@/lib/site"

export const metadata: Metadata = { title: "Política de cookies" }

export default function Page() {
  return (
    <LegalPage
      title="Política de cookies"
      current="/cookies"
      intro="Usamos una sola cookie y es técnica. No hay analítica, publicidad ni rastreo."
    >
      <h2>1. Qué son las cookies</h2>
      <p>
        Las cookies son pequeños archivos que una web guarda en tu navegador
        para recordar información entre visitas. Algunas son necesarias para que
        la web funcione; otras sirven para medir el tráfico o mostrar publicidad
        y requieren tu permiso.
      </p>

      <h2>2. Cookies que utiliza esta web</h2>
      <div className="mb-4 overflow-x-auto">
        <table className="min-w-xl">
          <thead>
            <tr>
              <th scope="col">Nombre</th>
              <th scope="col">Titular</th>
              <th scope="col">Finalidad</th>
              <th scope="col">Duración</th>
              <th scope="col">Tipo</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>{COOKIE_NAME}</code>
              </td>
              <td>WARF (propia)</td>
              <td>
                Recordar que ya has visto el aviso de cookies para no mostrarlo
                en cada visita.
              </td>
              <td>12 meses</td>
              <td>Técnica, necesaria</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Esta cookie está exenta de consentimiento según el artículo 22.2 de la
        LSSI-CE, porque solo sirve para prestar el servicio que solicitas. Por
        eso el banner es informativo: no hay cookies opcionales que aceptar o
        rechazar.
      </p>

      <h2>3. Cookies que no utilizamos</h2>
      <ul>
        <li>No usamos cookies de analítica ni de medición de audiencia.</li>
        <li>No usamos cookies publicitarias ni de redes sociales.</li>
        <li>No cargamos contenidos de terceros que instalen cookies.</li>
        <li>
          Las fuentes tipográficas se sirven desde nuestro propio dominio, sin
          llamadas a servicios externos.
        </li>
      </ul>
      <p>
        Si en el futuro añadimos cookies opcionales, actualizaremos esta
        política y el banner te permitirá aceptarlas, rechazarlas o
        configurarlas con la misma facilidad. Permanecerán desactivadas hasta
        que nos des permiso.
      </p>

      <h2>4. Revisar tus preferencias</h2>
      <p>
        Puedes volver a abrir el aviso en cualquier momento desde el enlace
        «Preferencias de cookies» del pie de página o con este botón:
      </p>
      <p>
        <CookieSettingsButton className="btn-secondary min-h-11 py-2 no-underline" />
      </p>

      <h2>5. Borrar las cookies desde tu navegador</h2>
      <p>
        También puedes eliminar o bloquear las cookies desde la configuración de
        tu navegador (Chrome, Firefox, Safari, Edge…). Si bloqueas la cookie
        técnica, el único efecto será que verás el aviso en cada visita.
      </p>

      <h2>6. Consentimiento para correos</h2>
      <p>
        El permiso para recibir información de WARF por correo no se gestiona
        con cookies: lo das, si quieres, en el formulario de inscripción
        marcando su casilla específica.
      </p>
    </LegalPage>
  )
}
