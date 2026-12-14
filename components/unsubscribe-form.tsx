"use client"

import Link from "next/link"
import { useActionState, useEffect, useRef, useState } from "react"
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react"

import { unsubscribe, type FormState } from "@/app/actions"
import { validateEmail } from "@/lib/validation"

const initialState: FormState = { status: "idle" }

export function UnsubscribeForm() {
  const [state, formAction, pending] = useActionState(unsubscribe, initialState)
  const [clientError, setClientError] = useState<string | null>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const doneRef = useRef<HTMLHeadingElement>(null)

  const error = clientError ?? state.errors?.email
  const generalError =
    state.status === "error" && !clientError ? state.message : undefined

  useEffect(() => {
    if (state.status === "success") doneRef.current?.focus()
    if (state.status === "error") emailRef.current?.focus()
  }, [state])

  if (state.status === "success") {
    return (
      <div role="status">
        <CheckCircle2 aria-hidden className="size-10" />
        <h2 ref={doneRef} tabIndex={-1} className="mt-4 text-2xl font-black">
          Baja completada.
        </h2>
        <p className="mt-3 leading-relaxed text-cloud/85">
          Si <strong className="font-bold break-all">{state.email}</strong>{" "}
          estaba inscrito, ya lo hemos eliminado y no recibirás más correos de
          WARF. Gracias por el tiempo que has compartido con nosotros.
        </p>
        <p className="mt-4">
          <Link href="/" className="link-warf">
            Volver a la landing
          </Link>
        </p>
      </div>
    )
  }

  return (
    <form
      action={formAction}
      noValidate
      onSubmit={(e) => {
        const msg = validateEmail(
          String(new FormData(e.currentTarget).get("email") ?? "")
        )
        if (msg) {
          e.preventDefault()
          setClientError(msg)
          emailRef.current?.focus()
        } else setClientError(null)
      }}
      className="space-y-5"
    >
      {generalError && (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-signal-soft/60 bg-signal/10 p-4"
        >
          <AlertCircle
            aria-hidden
            className="mt-0.5 size-5 shrink-0 text-signal-soft"
          />
          {generalError}
        </p>
      )}
      <div>
        <label htmlFor="baja-email" className="block font-bold">
          Correo electrónico inscrito
        </label>
        <input
          ref={emailRef}
          id="baja-email"
          name="email"
          type="email"
          autoComplete="email"
          spellCheck={false}
          defaultValue={state.email}
          placeholder="tu@correo.com"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "baja-error" : undefined}
          onChange={() => clientError && setClientError(null)}
          className="mt-3 block min-h-13 w-full rounded-lg border border-input bg-obsidian-2 px-4 py-3 text-lg placeholder:text-cloud/45 aria-invalid:border-signal-soft"
        />
        {error && (
          <p
            id="baja-error"
            className="mt-2 flex items-start gap-2 text-sm font-bold text-signal-soft"
          >
            <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
            {error}
          </p>
        )}
      </div>
      <button type="submit" disabled={pending} className="btn-secondary">
        {pending ? (
          <>
            <Loader2 aria-hidden className="size-5 animate-spin" /> Procesando…
          </>
        ) : (
          "Darme de baja"
        )}
      </button>
    </form>
  )
}
