import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  BookOpen,
  Check,
  Eye,
  HandHeart,
  Mail,
  MessagesSquare,
  Scale,
  Share2,
  Sprout,
  Users,
} from "lucide-react"

import { Logo } from "@/components/logo"
import { SignupForm } from "@/components/signup-form"
import ratHead from "@/public/img/rat-head.png"
import ratPhoto from "@/public/img/rat.jpg"
import wolfPhoto from "@/public/img/wolf.jpg"
import deerPhoto from "@/public/img/deer.jpg"
import peoplePhoto from "@/public/img/people.jpg"
import patchPhoto from "@/public/img/patch.jpg"

function SectionHeading({
  eyebrow,
  title,
  id,
  className = "",
}: {
  eyebrow: string
  title: React.ReactNode
  id: string
  className?: string
}) {
  return (
    <div className={className}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="h-section mt-5">
        {title}
      </h2>
    </div>
  )
}

/* 1 · PORTADA ------------------------------------------------------------ */
function Hero() {
  return (
    <section
      aria-labelledby="titulo-portada"
      className="relative overflow-hidden border-b border-line"
    >
      <Image
        src={ratHead}
        alt=""
        priority
        className="pointer-events-none absolute top-6 -right-24 w-[min(46rem,95vw)] [mask-image:radial-gradient(closest-side,black_55%,transparent)] opacity-35 select-none sm:-right-10 lg:top-10 lg:right-0 lg:opacity-55"
      />
      <div className="container-warf relative pt-20 pb-20 sm:pt-28 lg:pt-36 lg:pb-32">
        <div className="grid-12">
          <div className="lg:col-span-8">
            <p className="eyebrow">World Animals Rights Foundation</p>
            <h1 id="titulo-portada" className="h-display mt-6">
              La vida consciente
              <br />
              merece <span className="text-signal">dignidad.</span>
            </h1>
            <p className="lead mt-8 max-w-2xl">
              WARF es una comunidad abierta que defiende la dignidad de todos
              los seres vivos. Únete gratis para recibir información clara sobre
              lo que defendemos y cómo puedes contribuir. Sin cuotas. Sin
              obligación. Con compromiso real.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href="#inscripcion" className="btn-primary">
                Únete a WARF <ArrowRight aria-hidden className="size-5" />
              </Link>
              <Link href="#mision" className="btn-secondary">
                Conoce nuestra misión
              </Link>
            </div>
          </div>
        </div>

        <dl className="mt-20 grid gap-6 border-t border-line pt-10 sm:grid-cols-3">
          <div>
            <dt className="text-sm font-bold text-mist">
              Cuota de inscripción
            </dt>
            <dd className="mt-1 text-4xl font-black text-signal">0 €</dd>
          </div>
          <div>
            <dt className="text-sm font-bold text-mist">
              Datos que te pedimos
            </dt>
            <dd className="mt-1 text-4xl font-black">1 correo</dd>
          </div>
          <div>
            <dt className="text-sm font-bold text-mist">
              Compromisos obligatorios
            </dt>
            <dd className="mt-1 text-4xl font-black">Ninguno</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

/* 2 · MISIÓN ------------------------------------------------------------- */
function Mission() {
  return (
    <section
      aria-labelledby="titulo-mision"
      id="mision"
      className="py-24 sm:py-32"
    >
      <div className="container-warf">
        <div className="grid-12 items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Misión"
              id="titulo-mision"
              title="Defender la dignidad de todo lo que siente."
            />
            <div className="lead mt-8 space-y-5">
              <p>
                Para WARF, la consciencia no es un privilegio de una sola
                especie. Es una característica que emerge de la vida misma: una
                rata que explora, un lobo que cuida de su manada, un ciervo que
                se detiene a escuchar el bosque.
              </p>
              <p>
                Defender su dignidad significa reconocer que cada ser con
                experiencia propia tiene un valor que no depende de su utilidad
                para nosotros. Significa mirar a los animales como alguien, no
                como algo.
              </p>
              <p>
                Nuestra misión es reunir a personas que compartan esta idea,
                darles información fiable y facilitar que actúen con calma y
                coherencia en su día a día.
              </p>
            </div>
          </div>
          <figure className="lg:col-span-5 lg:col-start-8">
            <div className="overflow-hidden rounded-xl border border-line">
              <Image
                src={wolfPhoto}
                alt="Retrato frontal de un lobo gris que mira directamente a cámara sobre fondo oscuro."
                className="h-auto w-full"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>
            <figcaption className="mt-3 text-sm text-mist">
              Mirada directa, presencia emocional: así queremos mostrar a los
              animales.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

/* 3 · PRINCIPIOS --------------------------------------------------------- */
const principles = [
  {
    icon: Eye,
    title: "Dignidad antes que espectáculo",
    text: "No usamos imágenes de violencia para impactar. Mostramos a los animales como son: presentes, atentos, completos.",
    example:
      "Ejemplo: en lugar de difundir un vídeo de maltrato, explicamos qué siente un animal y qué podemos cambiar.",
  },
  {
    icon: Sprout,
    title: "La consciencia emerge de la vida",
    text: "Partimos de una idea sencilla: allí donde hay experiencia propia, hay alguien a quien respetar.",
    example:
      "Ejemplo: una rata de laboratorio y un perro de compañía merecen la misma consideración básica.",
  },
  {
    icon: Users,
    title: "Comunidad sin presión",
    text: "Unirte no te obliga a nada. No hay cuotas, ni pagos, ni metas que cumplir. Participas a tu ritmo.",
    example:
      "Ejemplo: nunca te pediremos dinero para seguir recibiendo información.",
  },
  {
    icon: Scale,
    title: "Información honesta",
    text: "Compartimos lo que sabemos y citamos de dónde viene. Si algo no está verificado, lo decimos.",
    example:
      "Ejemplo: cada contenido enlazará a sus fuentes públicas para que puedas contrastarlo.",
  },
]

function Principles() {
  return (
    <section
      aria-labelledby="titulo-principios"
      id="principios"
      className="border-y border-line bg-obsidian-2 py-24 sm:py-32"
    >
      <div className="container-warf">
        <div className="grid-12">
          <SectionHeading
            className="lg:col-span-7"
            eyebrow="Principios"
            id="titulo-principios"
            title="Cuatro ideas que guían todo lo que hacemos."
          />
          <p className="lead lg:col-span-4 lg:col-start-9 lg:self-end">
            No son eslóganes. Son criterios concretos que aplicamos al escribir,
            al elegir una imagen y al hablar con nuestra comunidad.
          </p>
        </div>
        <ul className="mt-16 grid gap-6 sm:grid-cols-2">
          {principles.map(({ icon: Icon, title, text, example }, i) => (
            <li key={title} className="card-warf flex flex-col">
              <div className="flex items-center justify-between">
                <Icon aria-hidden className="size-8 text-cloud" />
                <span aria-hidden className="text-sm font-bold text-mist">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-6 text-2xl font-bold">{title}</h3>
              <p className="mt-3 leading-relaxed text-cloud/85">{text}</p>
              <p className="mt-5 border-l-4 border-signal pl-4 text-sm leading-relaxed text-cloud/75 italic">
                {example}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* 4 · POR QUÉ UNIRSE ----------------------------------------------------- */
const reasons = [
  "Información clara sobre consciencia animal y derechos, sin alarmismo.",
  "Ideas prácticas para respetar a los animales en tu día a día.",
  "Saber qué hace WARF y cómo puedes participar si te apetece.",
  "Formar parte de una comunidad que comparte tus valores.",
]

function WhyJoin() {
  return (
    <section
      aria-labelledby="titulo-porque"
      id="por-que"
      className="py-24 sm:py-32"
    >
      <div className="container-warf">
        <div className="grid-12 items-start">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Por qué unirse"
              id="titulo-porque"
              title="Lo que ganas. Lo que nunca te pediremos."
            />
            <ul className="mt-10 space-y-5">
              {reasons.map((r) => (
                <li key={r} className="flex gap-4">
                  <span className="mt-1 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-cloud text-obsidian">
                    <Check aria-hidden className="size-4" strokeWidth={3} />
                  </span>
                  <span className="text-lg leading-relaxed">{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-5 lg:col-start-8">
            <div className="card-warf">
              <p className="text-5xl font-black whitespace-nowrap text-signal">
                0 €
              </p>
              <p className="mt-2 text-xl font-bold">de cuota obligatoria</p>
              <p className="mt-2 text-cloud/80">
                La inscripción es gratuita hoy y lo seguirá siendo.
              </p>
            </div>
            <div className="card-warf">
              <p className="text-5xl font-black whitespace-nowrap">100 %</p>
              <p className="mt-2 text-xl font-bold">voluntario</p>
              <p className="mt-2 text-cloud/80">
                Te unes porque quieres y te vas cuando quieras, sin dar
                explicaciones.
              </p>
            </div>
            <div className="card-warf sm:col-span-2">
              <p className="text-xl font-bold">Lo que no haremos</p>
              <ul className="mt-3 space-y-2 text-cloud/85">
                <li>No te pediremos pagos ni donaciones para seguir dentro.</li>
                <li>No cederemos ni venderemos tu correo.</li>
                <li>No te enviaremos mensajes que busquen presionarte.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* 5 · COMUNIDAD ---------------------------------------------------------- */
const ways = [
  {
    icon: BookOpen,
    title: "Infórmate",
    text: "Lee con calma lo que compartimos y forma tu propia opinión.",
  },
  {
    icon: MessagesSquare,
    title: "Conversa",
    text: "Habla del tema con respeto en tu entorno, sin juzgar a nadie.",
  },
  {
    icon: Share2,
    title: "Comparte",
    text: "Si algo te parece útil, reenvíalo a quien pueda interesarle.",
  },
  {
    icon: HandHeart,
    title: "Actúa a tu ritmo",
    text: "Elige gestos que encajen con tu vida. Ninguno es obligatorio.",
  },
]

function Community() {
  return (
    <section
      aria-labelledby="titulo-comunidad"
      id="comunidad"
      className="border-y border-line bg-obsidian-2 py-24 sm:py-32"
    >
      <div className="container-warf">
        <div className="grid-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Comunidad"
              id="titulo-comunidad"
              title="Participar es tan sencillo como empezar."
            />
            <p className="lead mt-8">
              La comunidad de WARF está empezando y la construimos entre todas
              las personas que se unen. No hace falta experiencia ni tiempo
              libre: basta con querer mirar a los animales con más respeto.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-6 lg:col-start-7">
            <Image
              src={peoplePhoto}
              alt="Tres personas sonrientes con ropa de WARF posan juntas al aire libre bajo un cielo nublado."
              className="col-span-2 aspect-[16/8] w-full rounded-xl border border-line object-cover"
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
            <Image
              src={patchPhoto}
              alt="Unas manos sostienen una chaqueta negra con el parche bordado de WARF."
              className="aspect-[4/3] w-full rounded-xl border border-line object-cover"
              sizes="(min-width: 1024px) 22vw, 50vw"
            />
            <Image
              src={deerPhoto}
              alt="Un ciervo levanta la cabeza con calma sobre un fondo oscuro de bosque."
              className="aspect-[4/3] w-full rounded-xl border border-line object-cover"
              sizes="(min-width: 1024px) 22vw, 50vw"
            />
          </div>
        </div>

        <ol className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ways.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="card-warf">
              <p className="text-sm font-bold text-mist">Paso {i + 1}</p>
              <Icon aria-hidden className="mt-4 size-7 text-cloud" />
              <h3 className="mt-4 text-xl font-bold">{title}</h3>
              <p className="mt-2 leading-relaxed text-cloud/80">{text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-sm text-mist">
          Las fotografías son imágenes de marca de WARF. No representan campañas
          ni personas reales de la comunidad.
        </p>
      </div>
    </section>
  )
}

/* 6 · QUÉ RECIBIRÁS POR CORREO (sección clara) --------------------------- */
const mailTopics = [
  {
    title: "Ideas para entender",
    text: "Explicaciones breves sobre consciencia animal basadas en fuentes públicas y citadas.",
  },
  {
    title: "Gestos para el día a día",
    text: "Propuestas concretas y opcionales para convivir con más respeto con otros seres vivos.",
  },
  {
    title: "Novedades de WARF",
    text: "Qué estamos preparando y cómo puedes participar, si te interesa.",
  },
]

function WhatYouGet() {
  return (
    <section
      aria-labelledby="titulo-correo"
      id="correo"
      className="on-light bg-cloud py-24 text-obsidian sm:py-32"
    >
      <div className="container-warf">
        <div className="grid-12 items-center">
          <div className="lg:col-span-6">
            <p className="flex items-center gap-3 text-sm font-bold tracking-wide text-obsidian/70 before:block before:h-1.5 before:w-8 before:bg-signal">
              Qué recibirás por correo
            </p>
            <h2 id="titulo-correo" className="h-section mt-5">
              Pocos correos. Todos con sentido.
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-obsidian/80 sm:text-xl">
              Proponemos un envío al mes como máximo. Cada mensaje será breve,
              legible en el móvil e incluirá siempre un enlace para darte de
              baja al instante.
            </p>
            <ul className="mt-10 space-y-6">
              {mailTopics.map((t) => (
                <li key={t.title} className="border-l-4 border-obsidian pl-5">
                  <h3 className="text-xl font-bold">{t.title}</h3>
                  <p className="mt-1 leading-relaxed text-obsidian/80">
                    {t.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Vista previa de un correo de ejemplo */}
          <figure className="lg:col-span-5 lg:col-start-8">
            <div className="overflow-hidden rounded-xl border border-obsidian/20 bg-white shadow-xl shadow-obsidian/10">
              <div className="flex items-center gap-3 border-b border-obsidian/10 px-5 py-4 text-sm">
                <Mail aria-hidden className="size-4" />
                <span className="font-bold">WARF</span>
                <span className="text-obsidian/60">· Correo de ejemplo</span>
              </div>
              <div className="p-6 sm:p-8">
                <Logo variant="positive" width={150} alt="WARF" />
                <p className="mt-6 text-2xl leading-tight font-black">
                  ¿Qué sabemos sobre lo que sienten las ratas?
                </p>
                <p className="mt-3 leading-relaxed text-obsidian/80">
                  Una lectura de tres minutos, con sus fuentes, sobre por qué
                  muchas especies que solemos ignorar tienen experiencia propia.
                </p>
                <Image
                  src={ratPhoto}
                  alt="Retrato de perfil de una rata parda con fondo oscuro y luz suave."
                  className="mt-6 aspect-[16/10] w-full rounded-lg object-cover"
                  sizes="(min-width: 1024px) 35vw, 100vw"
                />
                <p className="mt-6 border-t border-obsidian/10 pt-4 text-xs text-obsidian/70">
                  Recibes este correo porque te uniste a WARF.{" "}
                  <span className="font-bold underline">Darte de baja</span>
                </p>
              </div>
            </div>
            <figcaption className="mt-3 text-sm text-obsidian/70">
              Maqueta ilustrativa de cómo será un envío.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

/* 7 · PREGUNTAS FRECUENTES ---------------------------------------------- */
const faqs: { q: string; a: React.ReactNode }[] = [
  {
    q: "¿Cuánto cuesta unirse a WARF?",
    a: "Nada. La inscripción es gratuita y no existe ninguna cuota, ni ahora ni más adelante. Tampoco necesitas hacer donaciones para seguir recibiendo información.",
  },
  {
    q: "¿Qué datos me pedís?",
    a: "Solo tu correo electrónico. No te pedimos nombre, teléfono ni dirección. Junto al correo guardamos la fecha y el texto de tu consentimiento para poder demostrar que nos diste permiso.",
  },
  {
    q: "¿Para qué usaréis mi correo?",
    a: "Únicamente para enviarte información de WARF. No lo cederemos, no lo venderemos y no lo usaremos para publicidad de terceros.",
  },
  {
    q: "¿Con qué frecuencia me escribiréis?",
    a: "Proponemos un correo al mes como máximo. Si un mes no tenemos nada útil que contar, no escribiremos.",
  },
  {
    q: "¿Cómo dejo de recibir información?",
    a: (
      <>
        Cuando quieras y sin dar explicaciones: desde el enlace de baja de cada
        correo o desde la página{" "}
        <Link href="/baja" className="link-warf">
          darse de baja
        </Link>
        . Borramos tu correo de inmediato.
      </>
    ),
  },
  {
    q: "¿Unirme me compromete a algo?",
    a: "No. No hay tareas, reuniones ni objetivos. Participas en la medida en que te apetezca, y no hacerlo también está bien.",
  },
  {
    q: "¿Quién es responsable de mis datos?",
    a: (
      <>
        World Animals Rights Foundation (WARF). Encontrarás todos los detalles
        en la{" "}
        <Link href="/privacidad" className="link-warf">
          política de privacidad
        </Link>
        .
      </>
    ),
  },
]

function Faq() {
  return (
    <section
      aria-labelledby="titulo-preguntas"
      id="preguntas"
      className="py-24 sm:py-32"
    >
      <div className="container-warf">
        <div className="grid-12">
          <SectionHeading
            className="lg:col-span-4"
            eyebrow="Preguntas frecuentes"
            id="titulo-preguntas"
            title="Dudas, resueltas sin letra pequeña."
          />
          <div className="divide-y divide-line border-y border-line lg:col-span-7 lg:col-start-6">
            {faqs.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-bold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden
                    className="relative size-5 shrink-0 before:absolute before:top-1/2 before:left-0 before:h-0.5 before:w-5 before:-translate-y-1/2 before:bg-cloud after:absolute after:top-0 after:left-1/2 after:h-5 after:w-0.5 after:-translate-x-1/2 after:bg-signal after:transition-transform group-open:after:scale-y-0"
                  />
                </summary>
                <div className="pb-6 text-lg leading-relaxed text-cloud/85">
                  {f.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* 8 · INSCRIPCIÓN -------------------------------------------------------- */
function Signup() {
  return (
    <section
      aria-labelledby="titulo-inscripcion"
      id="inscripcion"
      className="relative overflow-hidden border-t border-line bg-obsidian-2 py-24 sm:py-32"
    >
      <div className="container-warf relative">
        <div className="grid-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Inscripción"
              id="titulo-inscripcion"
              title={
                <>
                  Únete al <span className="text-signal">movimiento.</span>
                </>
              }
            />
            <p className="lead mt-8">
              Una comunidad para un mundo más consciente. Déjanos tu correo y te
              mantendremos al tanto, sin cuotas ni compromisos.
            </p>
            <ul className="mt-8 space-y-3 text-cloud/85">
              <li className="flex gap-3">
                <Check aria-hidden className="mt-1 size-5 shrink-0" /> Gratis
                para siempre.
              </li>
              <li className="flex gap-3">
                <Check aria-hidden className="mt-1 size-5 shrink-0" /> Solo te
                pedimos el correo.
              </li>
              <li className="flex gap-3">
                <Check aria-hidden className="mt-1 size-5 shrink-0" /> Baja
                inmediata cuando quieras.
              </li>
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="card-warf">
              <SignupForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Page() {
  return (
    <>
      <Hero />
      <Mission />
      <Principles />
      <WhyJoin />
      <Community />
      <WhatYouGet />
      <Faq />
      <Signup />
    </>
  )
}
