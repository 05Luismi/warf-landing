import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { legalLinks, org } from "@/lib/site"

export function LegalPage({
  title,
  intro,
  current,
  children,
}: {
  title: string
  intro?: React.ReactNode
  current: string
  children: React.ReactNode
}) {
  return (
    <div className="container-warf py-16 sm:py-24">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-bold text-cloud/80 hover:text-cloud"
      >
        <ArrowLeft aria-hidden className="size-4" /> Volver a la landing
      </Link>
      <div className="grid-12 mt-10">
        <article className="lg:col-span-8">
          <p className="eyebrow">Información legal</p>
          <h1 className="h-section mt-5">{title}</h1>
          <p className="mt-4 text-sm text-mist">
            Última actualización: {org.lastUpdated}
          </p>
          {intro && <div className="lead mt-8 max-w-3xl">{intro}</div>}
          <p className="mt-8 max-w-3xl rounded-lg border border-line bg-obsidian-2 p-4 text-sm leading-relaxed text-cloud/85">
            <strong className="font-bold text-cloud">Prototipo.</strong> Esta
            web es un prototipo de la landing de WARF. Los datos oficiales que
            aún no tenemos aparecen marcados como{" "}
            <span className="pending">pendiente de confirmar</span> y deberán
            completarse antes de su uso real.
          </p>
          <div className="prose-warf mt-10">{children}</div>
        </article>
        <nav
          aria-label="Páginas legales"
          className="lg:col-span-3 lg:col-start-10"
        >
          <div className="lg:sticky lg:top-28">
            <h2 className="text-sm font-bold text-mist">Páginas legales</h2>
            <ul className="mt-4 space-y-1 border-l border-line">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={l.href === current ? "page" : undefined}
                    className="-ml-px block border-l-2 border-transparent py-2 pl-4 text-cloud/80 hover:text-cloud aria-[current=page]:border-signal aria-[current=page]:font-bold aria-[current=page]:text-cloud"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </div>
  )
}

export function Pending() {
  return <span className="pending">pendiente de confirmar</span>
}
