import { useEffect, useId, useRef, useState, type CSSProperties } from "react"
import { addPropertyControls, ControlType, RenderTarget, Link } from "framer"

interface Still {
    image?: { src?: string; srcSet?: string; alt?: string; positionX?: string; positionY?: string }
    caption?: string
    link?: string
}

interface Props {
    stills: Still[]
    panelWidth: number
    panelHeight: number
    gap: number
    curve: number
    tilt: number
    drift: number
    draggable: boolean
    radius: number
    showCaptions: boolean
    captionColor: string
    fadeEdges: boolean
    ringColor: string
    style?: CSSProperties
}

const FALLBACK: Still[] = [{ caption: "Add stills in the Stills control" }]

const toRad = (d: number) => (d * Math.PI) / 180

/**
 * Film Wall: a draggable, slowly drifting wall of film stills, curved like the inside of a cylinder.
 * It only works while it is on screen and something moves (the drift, a drag or its glide), so it costs
 * nothing off screen, where it is hidden, with reduced motion or with "Pause motion".
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight fixed
 */
export default function FilmWall(props: Props) {
    const {
        stills,
        panelWidth = 300,
        panelHeight = 400,
        gap = 16,
        curve = 60,
        tilt = 4,
        drift = 2,
        draggable = true,
        radius = 6,
        showCaptions = true,
        captionColor = "#E8E2D6",
        fadeEdges = true,
        ringColor = "#8A8278",
        style,
    } = props

    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const source = stills && stills.length ? stills : FALLBACK

    // Repeat the stills so the ring always fills the visible arc.
    const curveAmount = Math.min(100, Math.max(0, curve)) / 100
    // Radius of the cylinder in px. Less curve = bigger radius = flatter wall.
    const ringRadius = (panelWidth + gap) / toRad(6 + curveAmount * 16)
    const panelAngle = ((panelWidth + gap) / ringRadius) * (180 / Math.PI)
    const slots = Math.max(source.length, Math.ceil(360 / panelAngle))
    const items = Array.from({ length: slots }, (_, i) => source[i % source.length])
    const span = slots * panelAngle

    const panels = useRef<(HTMLElement | null)[]>([])
    const offset = useRef(0)
    const velocity = useRef(0)
    const dragging = useRef<{ x: number; last: number; t: number; moved: number } | null>(null)
    const movedRef = useRef(false)
    const [reduced, setReduced] = useState(false)
    // The wall holds still while keyboard focus is inside it, so a focused link never drifts away.
    const focused = useRef(false)
    const perspective = ringRadius * 1.25
    const root = useRef<HTMLDivElement>(null)
    const wake = useRef<() => void>(() => {}) // starts the loop again after it went to sleep
    const mark = "fl-wall-" + useId().replace(/[^a-zA-Z0-9]/g, "")

    useEffect(() => {
        if (typeof window === "undefined" || !window.matchMedia) return
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
        // Also still after "Pause motion" (MotionPause.tsx, kept for the visit).
        const paused = () => {
            try {
                return sessionStorage.getItem("firstlook-motion") === "paused"
            } catch {
                return false
            }
        }
        const update = () => setReduced(mq.matches || paused())
        update()
        mq.addEventListener?.("change", update)
        window.addEventListener("firstlook-motion", update)
        return () => {
            mq.removeEventListener?.("change", update)
            window.removeEventListener("firstlook-motion", update)
        }
    }, [])

    const layout = () => {
        const half = span / 2
        for (let i = 0; i < items.length; i++) {
            const el = panels.current[i]
            if (!el) continue
            let a = i * panelAngle + offset.current
            a = ((((a + half) % span) + span) % span) - half
            const abs = Math.abs(a)
            const hidden = abs > 82
            const x = ringRadius * Math.sin(toRad(a))
            const z = ringRadius * (1 - Math.cos(toRad(a)))
            el.style.transform = `translate3d(${x}px, 0, ${z}px) rotateY(${-a}deg)`
            el.style.opacity = hidden ? "0" : String(Math.min(1, (82 - abs) / 14))
            el.style.visibility = hidden ? "hidden" : "visible"
        }
    }

    useEffect(() => {
        layout()
        if (isCanvas) return
        let raf = 0
        let prev = 0
        let seen = false
        const moving = () => !!dragging.current || Math.abs(velocity.current) > 0.01 || (!reduced && !focused.current && drift !== 0)
        const tick = (now: number) => {
            const dt = Math.min(0.05, (now - prev) / 1000)
            prev = now
            if (!dragging.current) {
                if (Math.abs(velocity.current) > 0.01) {
                    offset.current += velocity.current * dt
                    velocity.current *= Math.pow(0.04, dt)
                }
                if (!reduced && !focused.current) offset.current -= drift * dt
            }
            layout()
            raf = seen && moving() ? requestAnimationFrame(tick) : 0
        }
        const start = () => {
            if (raf || !seen || !moving()) return
            prev = performance.now()
            raf = requestAnimationFrame(tick)
        }
        wake.current = start
        const el = root.current
        let io: IntersectionObserver | null = null
        if (el && typeof IntersectionObserver !== "undefined") {
            // A hidden wall (display: none) never counts as on screen.
            io = new IntersectionObserver((e) => {
                seen = e[e.length - 1].isIntersecting
                start()
            }, { rootMargin: "100px" })
            io.observe(el)
        } else {
            seen = true
            start()
        }
        return () => {
            io?.disconnect()
            cancelAnimationFrame(raf)
            wake.current = () => {}
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isCanvas, reduced, drift, ringRadius, panelAngle, span, items.length])

    const degPerPx = 180 / Math.PI / ringRadius

    const onPointerDown = (e: React.PointerEvent) => {
        if (!draggable || isCanvas) return
        dragging.current = { x: e.clientX, last: e.clientX, t: performance.now(), moved: 0 }
        velocity.current = 0
        wake.current()
    }
    const onPointerMove = (e: React.PointerEvent) => {
        const d = dragging.current
        if (!d) return
        const dx = e.clientX - d.last
        const now = performance.now()
        d.moved += Math.abs(dx)
        if (d.moved > 4 && !(e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) {
            ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
        }
        offset.current += dx * degPerPx
        const dt = Math.max(1, now - d.t) / 1000
        velocity.current = (dx * degPerPx) / dt
        d.last = e.clientX
        d.t = now
    }
    const endDrag = (e: React.PointerEvent) => {
        const d = dragging.current
        if (!d) return
        if (performance.now() - d.t > 80) velocity.current = 0
        velocity.current = Math.max(-240, Math.min(240, velocity.current))
        dragging.current = null
        if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) {
            ;(e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId)
        }
        // Keep the "moved" flag briefly so a drag doesn't count as a click.
        movedRef.current = d.moved > 6
        setTimeout(() => (movedRef.current = false), 0)
    }

    const onKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "ArrowLeft") velocity.current += 60
        if (e.key === "ArrowRight") velocity.current -= 60
        wake.current()
    }

    const mask = fadeEdges
        ? "linear-gradient(90deg, transparent 0%, #000 14%, #000 86%, transparent 100%)"
        : undefined

    return (
        <div
            ref={root}
            className={mark}
            role="region"
            aria-roledescription="carousel"
            aria-label="Wedding photos. Drag or use the arrow keys to look around."
            tabIndex={0}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onKeyDown={onKeyDown}
            onFocus={() => (focused.current = true)}
            onBlur={(e) => {
                if (e.currentTarget.contains(e.relatedTarget as Node)) return
                focused.current = false
                wake.current()
            }}
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                minWidth: 200,
                minHeight: 120,
                cursor: draggable ? "grab" : "default",
                touchAction: "pan-y",
                userSelect: "none",
                outline: "none",
                ...style,
            }}
        >
            {/* Focus rings for keyboard users. The wall's ring is drawn inside its own box, above the photos, so nothing cuts it. */}
            <style>{`.${mark}:focus-visible::after{content:"";position:absolute;inset:0;z-index:2;border:2px solid ${ringColor};border-radius:4px;pointer-events:none}.${mark} a:focus-visible{outline:2px solid ${ringColor};outline-offset:2px}`}</style>
            <div style={{ position: "absolute", inset: 0, overflow: "hidden", perspective: `${perspective}px`, perspectiveOrigin: "50% 50%", WebkitMaskImage: mask, maskImage: mask }}>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    width: 0,
                    height: 0,
                    transformStyle: "preserve-3d",
                    transform: `translateZ(${-ringRadius * 0.12}px) rotateX(${tilt}deg)`,
                }}
            >
                {items.map((still, i) => {
                    const img = still?.image
                    const inner = (
                        <>
                            {img?.src ? (
                                <img
                                    src={img.src}
                                    srcSet={img.srcSet}
                                    sizes={`${Math.ceil(panelWidth)}px`}
                                    alt={showCaptions && still?.caption && still?.link ? "" : img.alt || still?.caption || ""}
                                    draggable={false}
                                    loading="lazy"
                                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: `${img.positionX || "50%"} ${img.positionY || "50%"}`, display: "block", pointerEvents: "none" }}
                                />
                            ) : (
                                <div style={{ width: "100%", height: "100%", background: "rgba(127,127,127,0.18)" }} />
                            )}
                            {showCaptions && still?.caption ? (
                                <div
                                    style={{
                                        position: "absolute",
                                        left: 0,
                                        right: 0,
                                        bottom: 0,
                                        padding: "28px 14px 12px",
                                        background: "linear-gradient(180deg, rgba(11,10,9,0) 0%, rgba(11,10,9,0.72) 100%)",
                                        color: captionColor,
                                        fontFamily: 'var(--fl-text-font, "Lato", sans-serif)',
                                        fontSize: 13,
                                        fontWeight: 400,
                                        lineHeight: 1.4,
                                        letterSpacing: "0.15em",
                                        textTransform: "uppercase",
                                        whiteSpace: "nowrap",
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                    }}
                                >
                                    {still.caption}
                                </div>
                            ) : null}
                        </>
                    )
                    const panelStyle: CSSProperties = {
                        position: "absolute",
                        left: -panelWidth / 2,
                        top: -panelHeight / 2,
                        width: panelWidth,
                        height: panelHeight,
                        borderRadius: radius,
                        overflow: "hidden",
                        backfaceVisibility: "hidden",
                        willChange: "transform",
                        display: "block",
                        background: "#141210",
                        color: "inherit",
                        textDecoration: "none",
                    }
                    const setRef = (el: HTMLElement | null) => {
                        panels.current[i] = el
                    }
                    // Framer Link: moves inside the site, no full page load. A drag never opens the link.
                    return still?.link ? (
                        <Link key={i} href={still.link}>
                        <a
                            ref={setRef}
                            href={still.link}
                            draggable={false}
                            tabIndex={i < source.length ? 0 : -1}
                            aria-hidden={i >= source.length ? true : undefined}
                            onClickCapture={(e) => {
                                if (movedRef.current) {
                                    e.preventDefault()
                                    e.stopPropagation()
                                }
                            }}
                            style={panelStyle}
                        >
                            {inner}
                        </a>
                        </Link>
                    ) : (
                        <div key={i} ref={setRef} aria-hidden={i >= source.length ? true : undefined} style={panelStyle}>
                            {inner}
                        </div>
                    )
                })}
            </div>
            </div>
        </div>
    )
}

addPropertyControls(FilmWall, {
    stills: {
        type: ControlType.Array,
        title: "Stills",
        maxCount: 24,
        control: {
            type: ControlType.Object,
            controls: {
                image: { type: ControlType.ResponsiveImage, title: "Image" },
                caption: { type: ControlType.String, title: "Caption", defaultValue: "" },
                link: { type: ControlType.Link, title: "Link" },
            },
        },
    },
    panelWidth: { type: ControlType.Number, title: "Width", defaultValue: 300, min: 80, max: 800, step: 1, unit: "px" },
    panelHeight: { type: ControlType.Number, title: "Height", defaultValue: 400, min: 80, max: 900, step: 1, unit: "px" },
    gap: { type: ControlType.Number, title: "Gap", defaultValue: 16, min: 0, max: 120, step: 1, unit: "px" },
    curve: { type: ControlType.Number, title: "Curve", defaultValue: 60, min: 0, max: 100, step: 1, unit: "%" },
    tilt: { type: ControlType.Number, title: "Tilt", defaultValue: 4, min: -20, max: 20, step: 1, unit: "°" },
    drift: { type: ControlType.Number, title: "Drift", defaultValue: 2, min: -20, max: 20, step: 0.5, unit: "°/s" },
    draggable: { type: ControlType.Boolean, title: "Draggable", defaultValue: true },
    radius: { type: ControlType.Number, title: "Radius", defaultValue: 6, min: 0, max: 40, step: 1, unit: "px" },
    showCaptions: { type: ControlType.Boolean, title: "Captions", defaultValue: true },
    captionColor: { type: ControlType.Color, title: "Caption", defaultValue: "#E8E2D6", hidden: (p: Props) => !p.showCaptions },
    fadeEdges: { type: ControlType.Boolean, title: "Fade Edges", defaultValue: true },
    ringColor: { type: ControlType.Color, title: "Focus ring", defaultValue: "#8A8278", description: "The line around the wall for keyboard users. Use the Text colour style." },
})
