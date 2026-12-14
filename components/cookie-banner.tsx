"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { Cookie, X } from "lucide-react"

import { COOKIE_NAME } from "@/lib/site"

const OPEN_EVENT = "warf:abrir-cookies"

function hasSeenNotice() {
  return document.cookie
    .split("; ")
    .some((c) => c.startsWith(`${COOKIE_NAME}=`))
}

function rememberNotice() {
  // Cookie técnica: solo recuerda que se ha mostrado este aviso. 12 meses.
  const secure = location.protocol === "https:" ? "; Secure" : ""
  document.cookie = `${COOKIE_NAME}=visto; Max-Age=${60 * 60 * 24 * 365}; Path=/; SameSite=Lax${secure}`
}

/**
 * Banner informativo: la web solo usa una cookie técnica propia,
 * por lo que no hay cookies opcionales que aceptar o rechazar.
 */
export function CookieBanner() {
  const [visible, setVisible] = useState(false)
  const [fromFooter, setFromFooter] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    // Lectura de la cookie tras montar (no existe en el servidor).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!hasSeenNotice()) setVisible(true)
    function open() {
      returnFocus.current = document.activeElement as HTMLElement | null
      setFromFooter(true)
      setVisible(true)
      requestAnimationFrame(() => headingRef.current?.focus())
    }
    window.addEventListener(OPEN_EVENT, open)
    return () => window.removeEventListener(OPEN_EVENT, open)
  }, [])

  function close() {
    rememberNotice()
    setVisible(false)
    if (fromFooter) returnFocus.current?.focus()
    setFromFooter(false)
  }

  if (!visible) return null

  return (
    <section
      aria-labelledby="cookies-titulo"
      className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-5"
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <div className="mx-auto max-w-3xl rounded-xl border border-line bg-obsidian-2 p-5 shadow-2xl shadow-black/60 sm:p-6">
        <div className="flex items-start gap-4">
          <Cookie
            aria-hidden
            className="mt-1 hidden size-6 shrink-0 text-cloud sm:block"
          />
          <div className="min-w-0 flex-1">
            <h2
              id="cookies-titulo"
              ref={headingRef}
              tabIndex={-1}
              className="text-lg font-bold"
            >
              Aviso de cookies
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-cloud/85">
              Esta web solo utiliza{" "}
              <strong className="font-bold">una cookie técnica propia</strong> (
              <code className="text-xs">{COOKIE_NAME}</code>) para recordar que
              ya has visto este aviso. No usamos cookies de analítica,
              publicidad ni de terceros, así que no hay nada que aceptar ni
              rechazar.
            </p>
            {fromFooter && (
              <p className="mt-2 text-sm leading-relaxed text-cloud/85">
                Tus preferencias actuales: solo cookies técnicas, siempre
                activas. Si en el futuro añadimos cookies opcionales, te
                pediremos permiso aquí antes de activarlas.
              </p>
            )}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={close}
                className="btn-primary min-h-11 py-2"
              >
                Entendido
              </button>
              <Link
                href="/cookies"
                className="btn-secondary min-h-11 py-2"
                onClick={close}
              >
                Ver política de cookies
              </Link>
            </div>
          </div>
          <button
            type="button"
            onClick={close}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg text-cloud/80 hover:text-cloud"
          >
            <X aria-hidden className="size-5" />
            <span className="sr-only">Cerrar aviso de cookies</span>
          </button>
        </div>
      </div>
    </section>
  )
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
    >
      Preferencias de cookies
    </button>
  )
}
