import Image from "next/image"

import logoWhite from "@/public/img/warf-logo-white.png"
import logoBlack from "@/public/img/warf-logo-black.png"

type LogoProps = {
  /** "inverse" = blanco sobre fondo oscuro · "positive" = negro sobre fondo claro */
  variant?: "inverse" | "positive"
  /** Ancho en px. La guía fija 120 px como mínimo digital. */
  width?: number
  className?: string
  priority?: boolean
  /** Texto alternativo; vacío si el logo va dentro de un enlace con etiqueta. */
  alt?: string
}

export function Logo({
  variant = "inverse",
  width = 160,
  className,
  priority,
  alt = "WARF · World Animals Rights Foundation",
}: LogoProps) {
  const src = variant === "inverse" ? logoWhite : logoBlack
  const w = Math.max(120, width)
  // Se respeta la proporción original del archivo: nunca se deforma.
  const h = Math.round((w * src.height) / src.width)
  return (
    <Image
      src={src}
      alt={alt}
      width={w}
      height={h}
      priority={priority}
      className={className}
      style={{ width: w, height: "auto" }}
    />
  )
}
