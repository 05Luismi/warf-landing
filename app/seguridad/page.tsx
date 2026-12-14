import type { Metadata } from "next"
import Link from "next/link"

import { LegalPage } from "@/components/legal-page"

export const metadata: Metadata = { title: "Seguridad y confidencialidad" }

export default function Page() {
  return (
    <LegalPage
      title="Seguridad y confidencialidad"
      current="/seguridad"
      intro="La mejor forma de proteger tus datos es pedir pocos. Esto es lo que hacemos con el único que te pedimos."
    >
      <h2>1. Minimización</h2>
      <p>
        Solo recogemos tu correo electrónico y la prueba de tu consentimiento.
        Cuantos menos datos guardamos, menos riesgo existe para ti.
      </p>

      <h2>2. Medidas técnicas</h2>
      <ul>
        <li>
          <strong>Conexión cifrada:</strong> toda la web funciona sobre HTTPS,
          de modo que el correo viaja cifrado entre tu navegador y el servidor.
        </li>
        <li>
          <strong>Validación en el servidor:</strong> el formulario se comprueba
          también en el servidor, no solo en tu navegador.
        </li>
        <li>
          <strong>Claves sin datos en claro:</strong> cada inscripción se guarda
          bajo un identificador derivado mediante hash (SHA-256), no bajo tu correo.
        </li>
        <li>
          <strong>Credenciales protegidas:</strong> las claves de acceso a la
          base de datos se guardan como variables de entorno del servidor y
          nunca se envían al navegador.
        </li>
        <li>
          <strong>Protección antiabuso:</strong> el formulario incluye un
          mecanismo para filtrar envíos automáticos.
        </li>
        <li>
          <strong>Sin rastreadores:</strong> no cargamos scripts de analítica,
          publicidad ni de terceros.
        </li>
      </ul>

      <h2>3. Medidas organizativas</h2>
      <ul>
        <li>
          Acceso a la base de datos limitado a las personas que lo necesitan.
        </li>
        <li>Deber de confidencialidad para quien acceda a los datos.</li>
        <li>
          Proveedores que ofrecen garantías de seguridad adecuadas (ver{" "}
          <Link href="/privacidad">política de privacidad</Link>).
        </li>
        <li>Eliminación inmediata de los datos cuando te das de baja.</li>
      </ul>

      <h2>4. Si ocurre un incidente</h2>
      <p>
        Si se produjera una brecha de seguridad que afecte a tus datos, lo
        notificaremos a la Agencia Española de Protección de Datos en un plazo
        de 72 horas cuando la ley lo exija y te informaremos si existe un riesgo
        alto para ti.
      </p>

      <h2>5. Cómo protegerte tú</h2>
      <ul>
        <li>
          WARF nunca te pedirá contraseñas, datos bancarios ni pagos por correo.
        </li>
        <li>
          Si recibes un mensaje así en nombre de WARF, no respondas y avísanos.
        </li>
        <li>Comprueba siempre que la dirección de la web es la correcta.</li>
      </ul>

      <h2>6. Comunicar una vulnerabilidad</h2>
      <p>
        Si encuentras un fallo de seguridad en esta web, te agradecemos que nos
        lo comuniques de forma responsable a través de{" "}
        <Link href="/contacto-legal">contacto legal</Link>, sin explotarlo ni
        acceder a datos de otras personas.
      </p>
    </LegalPage>
  )
}
