/**
 * Datos de la organización usados en la landing y en las páginas legales.
 * Los valores marcados con `PENDING` no se conocen todavía y se muestran
 * en la web como "pendiente de confirmar".
 */
/** Única cookie de la web (técnica). */
export const COOKIE_NAME = "warf_aviso_cookies"

export const PENDING = "Pendiente de confirmar"

export const org = {
  name: "World Animals Rights Foundation",
  shortName: "WARF",
  legalForm: `Fundación / ONG (forma jurídica: ${PENDING.toLowerCase()})`,
  taxId: PENDING,
  address: PENDING,
  registry: PENDING,
  contactEmail: PENDING,
  privacyEmail: PENDING,
  lastUpdated: "14 de diciembre de 2026",
}

/** Texto exacto de la casilla de consentimiento (se guarda junto al alta). */
export const CONSENT_TEXT =
  "Quiero recibir información de WARF por correo electrónico."

/** Versión de la política de privacidad aceptada en el formulario. */
export const PRIVACY_VERSION = "2026-12-14"

export const legalLinks = [
  { href: "/aviso-legal", label: "Aviso legal" },
  { href: "/privacidad", label: "Política de privacidad" },
  { href: "/cookies", label: "Política de cookies" },
  { href: "/condiciones", label: "Condiciones de uso" },
  { href: "/uso-ia", label: "Uso responsable de IA" },
  { href: "/seguridad", label: "Seguridad y confidencialidad" },
  { href: "/contacto-legal", label: "Contacto legal" },
] as const

export const navLinks = [
  { href: "/#mision", label: "Misión" },
  { href: "/#principios", label: "Principios" },
  { href: "/#comunidad", label: "Comunidad" },
  { href: "/#preguntas", label: "Preguntas" },
] as const
