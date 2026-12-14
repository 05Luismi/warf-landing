import Link from "next/link"

import { CookieSettingsButton } from "@/components/cookie-banner"
import { Logo } from "@/components/logo"
import { legalLinks, navLinks } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-obsidian">
      <div className="container-warf py-14">
        <div className="grid-12">
          <div className="lg:col-span-5">
            <Logo width={180} />
            <p className="mt-6 max-w-sm leading-relaxed text-cloud/80">
              World Animals Rights Foundation. Una comunidad libre y gratuita
              que defiende la dignidad de toda vida consciente.
            </p>
            <Link href="/#inscripcion" className="link-warf mt-6 inline-block">
              Únete a WARF
            </Link>
          </div>

          <nav aria-label="Secciones" className="lg:col-span-3">
            <h2 className="text-sm font-bold text-mist">La landing</h2>
            <ul className="mt-4 space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/baja" className="hover:underline">
                  Darse de baja
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Legal" className="lg:col-span-4">
            <h2 className="text-sm font-bold text-mist">Legal</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <CookieSettingsButton className="text-left hover:underline" />
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-sm text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 WARF · World Animals Rights Foundation</p>
          <p>Sin cuotas. Sin presión. Sin obligación.</p>
        </div>
      </div>
    </footer>
  )
}
