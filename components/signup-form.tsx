"use client"

import Link from "next/link"
import { useActionState, useEffect, useRef, useState } from "react"
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react"

import { subscribe, type FormState } from "@/app/actions"
import { CONSENT_TEXT } from "@/lib/site"
import { CONSENT_ERROR, validateEmail } from "@/lib/validation"

const initialState: FormState = { status: "idle" }

type Errors = NonNullable<FormState["errors"]>

export function SignupForm() {
  const [state, formAction, pending] = useActionState(subscribe, initialState)
  const [clientErrors, setClientErrors] = useState<Errors | null>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const consentRef = useRef<HTMLInputElement>(null)
  const successRef = useRef<HTMLHeadingElement>(null)
  const summaryRef = useRef<HTMLDivElement>(null)

  const errors: Errors = clientErrors ?? state.errors ?? {}

  // Al recibir la respuesta del servidor: foco en la confirmación o en el error.
  useEffect(() => {
    if (state.status === "success") successRef.current?.focus()
    if (state.status === "error") {
      if (state.errors?.email) emailRef.current?.focus()
      else if (state.errors?.consent) consentRef.current?.focus()
      else summaryRef.current?.focus()
    }
  }, [state])

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    const data = new FormData(e.currentTarget)
    const next: Errors = {}
    const emailError = validateEmail(String(data.get("email") ?? ""))
    if (emailError) next.email = emailError
    if (data.get("consent") !== "si") next.consent = CONSENT_ERROR
    if (next.email || next.consent) {
      e.preventDefault()
      setClientErrors(next)
      if (next.email) emailRef.current?.focus()
      else consentRef.current?.focus()
      return
    }
    setClientErrors(null)
  }

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="rounded-xl border border-line bg-obsidian p-6 sm:p-8"
      >
        <CheckCircle2 aria-hidden className="size-10 text-cloud" />
        <h3
          ref={successRef}
          tabIndex={-1}
          className="mt-4 text-2xl font-black sm:text-3xl"
        >
          Ya formas parte de WARF.
        </h3>
        <p className="mt-3 leading-relaxed text-cloud/85">
          Hemos registrado tu correo
          {state.email ? (
            <>
              {" "}
              <strong className="font-bold break-all">{state.email}</strong>
            </>
          ) : null}{" "}
          con tu consentimiento. Te escribiremos solo para compartir información
          de WARF, como máximo una vez al mes.
        </p>
        <p className="mt-3 leading-relaxed text-cloud/85">
          Puedes darte de baja cuando quieras desde{" "}
          <Link href="/baja" className="link-warf">
            esta página
          </Link>{" "}
          o desde el enlace que incluirá cada correo. Gracias por estar aquí.
        </p>
      </div>
    )
  }

  const generalError =
    state.status === "error" && !clientErrors ? state.message : undefined

  return (
    <form
      action={formAction}
      onSubmit={onSubmit}
      noValidate
      aria-describedby="info-datos"
      className="space-y-6"
    >
      <div
        ref={summaryRef}
        tabIndex={-1}
        aria-live="assertive"
        className="outline-none"
      >
        {generalError && (
          <p className="flex items-start gap-2 rounded-lg border border-signal-soft/60 bg-signal/10 p-4 text-cloud">
            <AlertCircle
              aria-hidden
              className="mt-0.5 size-5 shrink-0 text-signal-soft"
            />
            {generalError}
          </p>
        )}
      </div>

      {/* Campo trampa para bots, oculto a personas y lectores de pantalla */}
      <div
        aria-hidden
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="website">No rellenes este campo</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-base font-bold">
          Correo electrónico
        </label>
        <p id="email-ayuda" className="mt-1 text-sm text-mist">
          Es el único dato que te pedimos.
        </p>
        <input
          ref={emailRef}
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          defaultValue={state.email}
          placeholder="tu@correo.com"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={
            errors.email ? "email-error email-ayuda" : "email-ayuda"
          }
          onChange={() =>
            clientErrors?.email &&
            setClientErrors({ ...clientErrors, email: undefined })
          }
          className="mt-3 block min-h-13 w-full rounded-lg border border-input bg-obsidian-2 px-4 py-3 text-lg text-cloud placeholder:text-cloud/45 aria-invalid:border-signal-soft"
        />
        {errors.email && (
          <p
            id="email-error"
            className="mt-2 flex items-start gap-2 text-sm font-bold text-signal-soft"
          >
            <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            ref={consentRef}
            id="consent"
            name="consent"
            type="checkbox"
            value="si"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            onChange={() =>
              clientErrors?.consent &&
              setClientErrors({ ...clientErrors, consent: undefined })
            }
            className="mt-0.5 size-6 shrink-0 cursor-pointer accent-signal"
          />
          <label
            htmlFor="consent"
            className="cursor-pointer text-base leading-snug"
          >
            {CONSENT_TEXT}
          </label>
        </div>
        {errors.consent && (
          <p
            id="consent-error"
            className="mt-2 flex items-start gap-2 text-sm font-bold text-signal-soft"
          >
            <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
            {errors.consent}
          </p>
        )}
      </div>

      <div
        id="info-datos"
        className="rounded-lg border border-line bg-obsidian-2/60 p-4 text-sm leading-relaxed text-cloud/85"
      >
        <p className="font-bold text-cloud">
          Información básica sobre tus datos
        </p>
        <dl className="mt-2 grid gap-x-3 gap-y-1.5 sm:grid-cols-[auto_1fr]">
          <dt className="font-bold text-cloud">Responsable</dt>
          <dd>World Animals Rights Foundation (WARF).</dd>
          <dt className="font-bold text-cloud">Para qué</dt>
          <dd>Enviarte por correo información de WARF. Nada más.</dd>
          <dt className="font-bold text-cloud">Base</dt>
          <dd>Tu consentimiento, que puedes retirar cuando quieras.</dd>
          <dt className="font-bold text-cloud">Quién lo ve</dt>
          <dd>
            Nadie más. No lo cedemos ni lo vendemos; solo lo alojan nuestros
            proveedores técnicos.
          </dd>
          <dt className="font-bold text-cloud">Tus derechos</dt>
          <dd>
            Acceder, rectificar, suprimir u oponerte, y retirar el
            consentimiento en{" "}
            <Link href="/baja" className="link-warf">
              darse de baja
            </Link>{" "}
            o en{" "}
            <Link href="/contacto-legal" className="link-warf">
              contacto legal
            </Link>
            .
          </dd>
        </dl>
        <p className="mt-3">
          Lee la{" "}
          <Link href="/privacidad" className="link-warf">
            política de privacidad
          </Link>{" "}
          completa antes de inscribirte.
        </p>
      </div>

      <button
        type="submit"
        className="btn-primary w-full sm:w-auto"
        disabled={pending}
      >
        {pending ? (
          <>
            <Loader2 aria-hidden className="size-5 animate-spin" />
            Registrando…
          </>
        ) : (
          <>
            Únete a WARF <ArrowRight aria-hidden className="size-5" />
          </>
        )}
      </button>
      <p className="text-sm text-mist">
        Gratis. Sin cuotas. Puedes darte de baja cuando quieras.
      </p>
    </form>
  )
}
