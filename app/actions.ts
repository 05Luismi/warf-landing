"use server"

import { CONSENT_TEXT, PRIVACY_VERSION } from "@/lib/site"
import { addSubscriber, removeSubscriber } from "@/lib/subscribers"
import { CONSENT_ERROR, validateEmail } from "@/lib/validation"

export type FormState = {
  status: "idle" | "success" | "error"
  message?: string
  errors?: { email?: string; consent?: string }
  email?: string
}

export async function subscribe(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  // Campo trampa para bots: una persona nunca lo rellena.
  if (String(formData.get("website") ?? "")) {
    return { status: "success" }
  }

  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase()
  const consent = formData.get("consent") === "si"

  const errors: FormState["errors"] = {}
  const emailError = validateEmail(email)
  if (emailError) errors.email = emailError
  if (!consent)
    errors.consent = CONSENT_ERROR

  if (errors.email || errors.consent) {
    return {
      status: "error",
      message: "Hay que revisar algunos datos antes de continuar.",
      errors,
      email,
    }
  }

  try {
    await addSubscriber({
      email,
      consentText: CONSENT_TEXT,
      privacyVersion: PRIVACY_VERSION,
      consentAt: new Date().toISOString(),
    })
    // Mismo mensaje si el correo ya estaba inscrito: así no revelamos quién
    // forma parte de la comunidad.
    return { status: "success", email }
  } catch (err) {
    console.error("[WARF] Error al guardar la inscripción:", err)
    return {
      status: "error",
      message:
        "No hemos podido registrar tu inscripción por un problema técnico. Inténtalo de nuevo en unos minutos.",
      email,
    }
  }
}

export async function unsubscribe(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase()
  const emailError = validateEmail(email)
  if (emailError) {
    return { status: "error", errors: { email: emailError }, email }
  }
  try {
    await removeSubscriber(email)
    return { status: "success", email }
  } catch (err) {
    console.error("[WARF] Error al tramitar la baja:", err)
    return {
      status: "error",
      message:
        "No hemos podido tramitar la baja por un problema técnico. Inténtalo de nuevo en unos minutos.",
      email,
    }
  }
}
