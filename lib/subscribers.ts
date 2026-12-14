// Solo se importa desde app/actions.ts ("use server"): nunca llega al cliente.
import { createHash } from "node:crypto"

/**
 * Almacén de inscripciones.
 *
 * En producción usa Upstash Redis mediante su API REST (sin dependencias).
 * Vercel crea estas variables al conectar la integración de Upstash:
 *   KV_REST_API_URL / KV_REST_API_TOKEN   (o UPSTASH_REDIS_REST_URL / _TOKEN)
 *
 * En desarrollo, si no hay variables, se usa memoria local.
 */

export type Subscriber = {
  email: string
  consentText: string
  privacyVersion: string
  consentAt: string
}

const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL
const token =
  process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN

export const storageConfigured = Boolean(url && token)

const memory = new Map<string, string>()

function keyFor(email: string) {
  // La clave no contiene el correo en claro.
  return `warf:sub:${createHash("sha256").update(email).digest("hex")}`
}

async function redis(command: (string | number)[]): Promise<unknown> {
  const res = await fetch(url!, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  })
  if (!res.ok) throw new Error(`Redis respondió ${res.status}`)
  const data = (await res.json()) as { result?: unknown; error?: string }
  if (data.error) throw new Error(data.error)
  return data.result
}

function ensureStorage() {
  if (!storageConfigured && process.env.NODE_ENV === "production") {
    throw new Error(
      "Falta configurar KV_REST_API_URL y KV_REST_API_TOKEN (Upstash Redis)."
    )
  }
}

/** Guarda el alta. Devuelve false si el correo ya estaba inscrito. */
export async function addSubscriber(sub: Subscriber): Promise<boolean> {
  ensureStorage()
  const key = keyFor(sub.email)
  const value = JSON.stringify(sub)
  if (!storageConfigured) {
    if (memory.has(key)) return false
    memory.set(key, value)
    return true
  }
  const result = await redis(["SET", key, value, "NX"])
  return result === "OK"
}

/** Elimina el alta. Devuelve true si existía. */
export async function removeSubscriber(email: string): Promise<boolean> {
  ensureStorage()
  const key = keyFor(email)
  if (!storageConfigured) return memory.delete(key)
  const result = await redis(["DEL", key])
  return Number(result) > 0
}
