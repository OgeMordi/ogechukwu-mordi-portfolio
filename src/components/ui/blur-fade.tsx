import { cn } from "@/lib/utils"

/* Magic UI's BlurFade, ported to a CSS animation so it ships no
 * JavaScript. Same props and defaults as the original (blur 6px,
 * offset 6px, 0.4s, direction "down"); the in-view trigger is
 * dropped because this page only animates above the fold. */
interface BlurFadeProps {
  children: React.ReactNode
  className?: string
  duration?: number
  delay?: number
  offset?: number
  direction?: "up" | "down" | "left" | "right"
  blur?: string
}

export function BlurFade({
  children,
  className,
  duration = 0.4,
  delay = 0,
  offset = 6,
  direction = "down",
  blur = "6px",
}: BlurFadeProps) {
  const horizontal = direction === "left" || direction === "right"
  const sign = direction === "right" || direction === "down" ? -1 : 1
  return (
    <div
      className={cn("blur-fade", className)}
      style={
        {
          "--bf-x": horizontal ? `${sign * offset}px` : "0px",
          "--bf-y": horizontal ? "0px" : `${sign * offset}px`,
          "--bf-blur": blur,
          "--bf-dur": `${duration}s`,
          "--bf-delay": `${0.04 + delay}s`,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  )
}
