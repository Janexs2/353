"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface CarouselProps {
  items: React.ReactNode[]
  autoPlayMs?: number
  accentColor?: string
  visibleDesktop?: number
  className?: string
}

export function Carousel({
  items,
  autoPlayMs = 4000,
  accentColor = "var(--brand-dourado-escuro)",
  visibleDesktop = 3,
  className = "",
}: CarouselProps) {
  const total   = items.length
  const [offset, setOffset]   = useState(0)
  const [visible, setVisible] = useState(visibleDesktop)
  const [isMobile, setIsMobile] = useState(false)
  const [transitioning, setTransitioning] = useState(false)

  useEffect(() => {
    const update = () => {
      const mobile = window.innerWidth < 768
      setIsMobile(mobile)
      setVisible(mobile ? 1 : visibleDesktop)
    }
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [visibleDesktop])

  const maxOffset = Math.max(0, total - visible)

  useEffect(() => {
    setOffset(o => Math.min(o, maxOffset))
  }, [maxOffset])

  const goTo = useCallback((next: number) => {
    if (transitioning) return
    const clamped = Math.max(0, Math.min(next, maxOffset))
    setTransitioning(true)
    setOffset(clamped)
    setTimeout(() => setTransitioning(false), 320)
  }, [transitioning, maxOffset])

  const prev = () => goTo(offset - 1)
  const next = () => goTo(offset + 1)

  // Autoplay — só desktop
  useEffect(() => {
    if (!autoPlayMs || isMobile) return
    const t = setInterval(() => {
      setOffset(o => o >= maxOffset ? 0 : o + 1)
    }, autoPlayMs)
    return () => clearInterval(t)
  }, [autoPlayMs, isMobile, maxOffset])

  // Swipe — pointer events
  const startX = useRef(0)
  const startY = useRef(0)
  const trackRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)
  const isHoriz  = useRef<boolean | null>(null)

  const onPointerDown = (e: React.PointerEvent) => {
    startX.current = e.clientX
    startY.current = e.clientY
    dragging.current = true
    isHoriz.current = null
    trackRef.current?.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return
    const dx = Math.abs(e.clientX - startX.current)
    const dy = Math.abs(e.clientY - startY.current)
    if (isHoriz.current === null && (dx > 6 || dy > 6)) {
      isHoriz.current = dx > dy
    }
    if (isHoriz.current) e.preventDefault()
  }

  const onPointerUp = (e: React.PointerEvent) => {
    if (!dragging.current) return
    dragging.current = false
    const dx = e.clientX - startX.current
    const dy = Math.abs(e.clientY - startY.current)
    if (Math.abs(dx) > 40 && Math.abs(dx) > dy * 1.5) {
      dx < 0 ? next() : prev()
    }
  }

  const GAP = 20
  const itemPct = (100 - GAP * (visible - 1) / (window?.innerWidth || 800) * 100) / visible

  return (
    <div className={`relative ${className}`}>

      {/* Track */}
      <div
        ref={trackRef}
        className="overflow-hidden"
        style={{ touchAction: "pan-y" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { dragging.current = false }}
      >
        <div
          style={{
            display: "flex",
            gap: GAP,
            transform: `translateX(calc(-${offset} * (${100 / visible}% + ${GAP / visible}px)))`,
            transition: "transform 0.28s ease-out",
            willChange: "transform",
          }}
        >
          {items.map((item, i) => (
            <div
              key={i}
              style={{
                flexShrink: 0,
                width: `calc(${100 / visible}% - ${GAP * (visible - 1) / visible}px)`,
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Nav */}
      <div className="flex items-center justify-center gap-5 mt-7">
        <button
          onClick={prev}
          disabled={offset === 0}
          aria-label="Anterior"
          className="w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-150 disabled:opacity-25"
          style={{ border: `1px solid color-mix(in srgb, ${accentColor} 30%, transparent)`, color: accentColor, background: "transparent" }}
        >
          <ChevronLeft size={14} />
        </button>

        <div className="flex items-center gap-1.5" role="tablist">
          {Array.from({ length: maxOffset + 1 }).map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === offset}
              aria-label={`Página ${i + 1}`}
              onClick={() => goTo(i)}
              style={{
                width: i === offset ? 20 : 6,
                height: 6,
                borderRadius: 9999,
                background: i === offset
                  ? accentColor
                  : `color-mix(in srgb, ${accentColor} 20%, transparent)`,
                border: "none",
                padding: 0,
                cursor: "pointer",
                transition: "width 0.25s ease, background 0.25s ease",
              }}
            />
          ))}
        </div>

        <button
          onClick={next}
          disabled={offset === maxOffset}
          aria-label="Próximo"
          className="w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-150 disabled:opacity-25"
          style={{ border: `1px solid color-mix(in srgb, ${accentColor} 30%, transparent)`, color: accentColor, background: "transparent" }}
        >
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  )
}
