// Validación compartida entre el navegador y el servidor.
const EMAIL_RE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/

export function validateEmail(raw: string): string | undefined {
  const email = raw.trim()
  if (!email) return "Escribe tu correo electrónico para poder continuar."
  if (email.length > 254 || !EMAIL_RE.test(email))
    return "Revisa el correo: debe tener un formato como nombre@dominio.com."
  return undefined
}

export const CONSENT_ERROR =
  "Marca la casilla si quieres recibir información de WARF. Sin tu permiso no podemos inscribirte."
