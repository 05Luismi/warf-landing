"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { ArrowRight, Menu, X } from "lucide-react"

import { Logo } from "@/components/logo"
import { navLinks } from "@/lib/site"

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-obsidian/95 backdrop-blur supports-[backdrop-filter]:bg-obsidian/80">
      <div className="container-warf flex h-18 items-center justify-between gap-6">
        <Link
          href="/"
          className="shrink-0 py-2"
          aria-label="WARF, ir al inicio"
        >
          <Logo width={150} priority alt="" />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm font-bold text-cloud/80 transition-colors hover:text-cloud"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/#inscripcion"
            className="btn-primary hidden min-h-10 px-4 py-2 text-sm sm:inline-flex"
          >
            Únete a WARF <ArrowRight aria-hidden className="size-4" />
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-lg border border-line lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <X aria-hidden className="size-5" />
            ) : (
              <Menu aria-hidden className="size-5" />
            )}
            <span className="sr-only">
              {open ? "Cerrar menú" : "Abrir menú"}
            </span>
          </button>
        </div>
      </div>

      <nav
        id="menu-movil"
        aria-label="Principal (móvil)"
        hidden={!open}
        className="border-t border-line bg-obsidian lg:hidden"
      >
        <ul className="container-warf flex flex-col py-4">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-lg font-bold"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="pt-3">
            <Link
              href="/#inscripcion"
              onClick={() => setOpen(false)}
              className="btn-primary w-full"
            >
              Únete a WARF <ArrowRight aria-hidden className="size-4" />
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}
