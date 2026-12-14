import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { UnsubscribeForm } from "@/components/unsubscribe-form"

export const metadata: Metadata = {
  title: "Darse de baja",
  robots: { index: false },
}

export default function Page() {
  return (
    <div className="container-warf py-16 sm:py-24">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-bold text-cloud/80 hover:text-cloud"
      >
        <ArrowLeft aria-hidden className="size-4" /> Volver a la landing
      </Link>
      <div className="grid-12 mt-10">
        <div className="lg:col-span-5">
          <p className="eyebrow">Darse de baja</p>
          <h1 className="h-section mt-5">Puedes irte cuando quieras.</h1>
          <p className="lead mt-6">
            Escribe el correo con el que te inscribiste y lo eliminaremos de
            inmediato. Es gratis, no necesitas dar explicaciones y retiras así
            tu consentimiento.
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="card-warf">
            <UnsubscribeForm />
          </div>
          <p className="mt-4 text-sm text-mist">
            Para otros derechos (acceso, rectificación…) consulta{" "}
            <Link href="/contacto-legal" className="link-warf">
              contacto legal
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  )
}
