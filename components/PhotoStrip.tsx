import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

type Img = { src?: string; srcSet?: string; alt?: string }
type Panel = { photo1?: Img; photo2?: Img; photo3?: Img; focus1?: number; focus2?: number; focus3?: number }

const FADE_EASE = "cubic-bezier(0.45, 0, 0.55, 1)"
const KEYFRAMES =
    "@keyframes psKbA{from{transform:scale(1) translate(0,0)}to{transform:scale(var(--ps-z)) translate(var(--ps-dx),var(--ps-dy))}}" +
    "@keyframes psKbB{from{transform:scale(1) translate(0,0)}to{transform:scale(var(--ps-z)) translate(var(--ps-dx),var(--ps-dy))}}"

// Still when the visitor prefers reduced motion OR pressed "Pause motion" (MotionPause.tsx, kept for the visit).
function motionPaused() {
    try {
        return sessionStorage.getItem("firstlook-motion") === "paused"
    } catch {
        return false
    }
}

function useReducedMotion() {
    const [reduce, setReduce] = React.useState(false)
    React.useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
        const on = () => setReduce(mq.matches || motionPaused())
        on()
        mq.addEventListener("change", on)
        window.addEventListener("firstlook-motion", on)
        return () => {
            mq.removeEventListener("change", on)
            window.removeEventListener("firstlook-motion", on)
        }
    }, [])
    return reduce
}

// Later photos wait until the page has loaded, the browser is idle and a short pause has passed,
// then each panel fetches only its NEXT photo (photo 3 loads while photo 2 is showing).
function useLoadLater() {
    const [later, setLater] = React.useState(false)
    React.useEffect(() => {
        const go = () => {
            const idle = (window as any).requestIdleCallback || ((f: () => void) => setTimeout(f, 300))
            setTimeout(() => idle(() => setLater(true)), 2500)
        }
        if (document.readyState === "complete") go()
        else window.addEventListener("load", go, { once: true })
        return () => window.removeEventListener("load", go)
    }, [])
    return later
}

/**
 * Photo Strip: vertical photo panels side by side. Each panel slowly crossfades through up to 3 photos
 * with a gentle Ken Burns zoom; panels are staggered so they never change at the same time.
 * Reduced motion and the Framer canvas show the first photo of each panel, still.
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */
export default function PhotoStrip(props) {
    const { panels = [], show, gap, gapColor, inset, radius, fade, hold, zoom, stagger, placeholder, style } = props
    const reduce = useReducedMotion()
    const later = useLoadLater()
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const animate = !reduce && !isCanvas

    const order: number[] = String(show || "")
        .split(/[ ,]+/)
        .map((s) => parseInt(s, 10) - 1)
        .filter((i) => i >= 0 && i < panels.length)
    const list = order.length ? order : panels.map((_, i) => i)

    return (
        <div style={{ ...style, position: "relative", width: "100%", height: "100%", display: "flex", gap, padding: inset, boxSizing: "border-box", background: gapColor }}>
            <style>{KEYFRAMES}</style>
            {list.map((pi, slot) => (
                <PanelView
                    key={pi}
                    panel={panels[pi] || {}}
                    slot={slot}
                    count={list.length}
                    fade={fade}
                    hold={hold}
                    zoom={zoom}
                    stagger={stagger}
                    radius={radius}
                    placeholder={placeholder}
                    animate={animate}
                    later={later || isCanvas}
                />
            ))}
        </div>
    )
}

function PanelView({ panel, slot, count, fade, hold, zoom, stagger, radius, placeholder, animate, later }) {
    const photos = [1, 2, 3]
        .map((n) => ({ img: panel[`photo${n}`] as Img, focus: (panel[`focus${n}`] ?? 50) as number }))
        .filter((p) => p.img && p.img.src)
    const n = photos.length
    const cycle = animate && n > 1
    const [cur, setCur] = React.useState(0)
    const [prev, setPrev] = React.useState(-1)
    const [runs, setRuns] = React.useState<number[]>([0, 0, 0])
    const [ready, setReady] = React.useState(1) // how many photos of this panel may load
    const imgs = React.useRef<(HTMLImageElement | null)[]>([])
    const root = React.useRef<HTMLDivElement>(null)
    const onScreen = React.useRef(true)

    // Start the zoom on the first photo once motion is allowed.
    React.useEffect(() => {
        if (animate) setRuns((r) => (r[0] ? r : [1, r[1], r[2]]))
    }, [animate])

    React.useEffect(() => {
        const el = root.current
        if (!el || typeof IntersectionObserver === "undefined") return
        const io = new IntersectionObserver((e) => (onScreen.current = e[0].isIntersecting))
        io.observe(el)
        return () => io.disconnect()
    }, [])

    React.useEffect(() => {
        if (!cycle) return
        let i = 0
        let timer: any
        let alive = true
        const step = async () => {
            const next = (i + 1) % n
            const el = imgs.current[next]
            if (!el || !el.complete || !el.naturalWidth || document.hidden || !onScreen.current) {
                timer = setTimeout(step, 600)
                return
            }
            try {
                await el.decode()
            } catch (e) {}
            if (!alive) return
            setPrev(i)
            setCur(next)
            setReady((r) => Math.max(r, next + 1))
            setRuns((r) => r.map((v, k) => (k === next ? v + 1 : v)))
            i = next
            timer = setTimeout(() => alive && setPrev(-1), fade * 1000 + 50)
            setTimeout(() => alive && step(), hold * 1000)
        }
        timer = setTimeout(step, (hold + slot * stagger) * 1000)
        return () => {
            alive = false
            clearTimeout(timer)
        }
    }, [cycle, n, hold, fade, stagger, slot])

    const sizes = `${Math.ceil(100 / Math.max(1, count))}vw`
    return (
        <div ref={root} style={{ position: "relative", flex: "1 1 0", minWidth: 0, height: "100%", overflow: "hidden", borderRadius: radius, background: placeholder, isolation: "isolate" }}>
            {photos.map((p, k) => {
                if (k > 0 && (!later || !cycle || k > Math.min(n - 1, Math.max(ready, cur + 1)))) return null
                const active = k === cur
                const leaving = k === prev
                const run = runs[k]
                const moving = animate && run > 0 && (active || leaving)
                const dir = (slot + k) % 2 ? -1 : 1
                return (
                    <img
                        key={k}
                        ref={(el) => {
                            imgs.current[k] = el
                        }}
                        src={p.img.src}
                        srcSet={p.img.srcSet}
                        sizes={sizes}
                        alt={p.img.alt || ""}
                        aria-hidden={active ? undefined : true}
                        loading={k === 0 ? "eager" : "lazy"}
                        decoding="async"
                        // @ts-ignore fetchpriority is valid HTML
                        fetchpriority={k === 0 && slot === 0 ? "high" : k > 0 ? "low" : undefined}
                        draggable={false}
                        style={
                            {
                                position: "absolute",
                                inset: 0,
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                objectPosition: `${p.focus}% 50%`,
                                transformOrigin: `${p.focus}% 50%`,
                                zIndex: active ? 2 : leaving ? 1 : 0,
                                opacity: active || leaving ? 1 : 0,
                                transition: active && run > 1 ? `opacity ${fade}s ${FADE_EASE}` : active && k > 0 ? `opacity ${fade}s ${FADE_EASE}` : "none",
                                animation: moving ? `${run % 2 ? "psKbA" : "psKbB"} ${hold + fade}s linear forwards` : "none",
                                "--ps-z": String(zoom),
                                "--ps-dx": `${dir * 1.2}%`,
                                "--ps-dy": "-0.8%",
                                willChange: moving ? "transform, opacity" : undefined,
                                userSelect: "none",
                            } as React.CSSProperties
                        }
                    />
                )
            })}
        </div>
    )
}

PhotoStrip.defaultProps = { panels: [], show: "1,2,3,4", gap: 6, gapColor: "rgba(0,0,0,0)", inset: 6, radius: 4, fade: 1.2, hold: 5, zoom: 1.06, stagger: 1.3, placeholder: "rgba(128,120,110,0.12)" }

addPropertyControls(PhotoStrip, {
    panels: {
        type: ControlType.Array,
        title: "Panels",
        maxCount: 4,
        control: {
            type: ControlType.Object,
            controls: {
                photo1: { type: ControlType.ResponsiveImage, title: "Photo 1" },
                focus1: { type: ControlType.Number, title: "Focus 1 X", min: 0, max: 100, step: 1, unit: "%", defaultValue: 50 },
                photo2: { type: ControlType.ResponsiveImage, title: "Photo 2" },
                focus2: { type: ControlType.Number, title: "Focus 2 X", min: 0, max: 100, step: 1, unit: "%", defaultValue: 50 },
                photo3: { type: ControlType.ResponsiveImage, title: "Photo 3" },
                focus3: { type: ControlType.Number, title: "Focus 3 X", min: 0, max: 100, step: 1, unit: "%", defaultValue: 50 },
            },
        },
    },
    show: { type: ControlType.String, title: "Show", defaultValue: "1,2,3,4", description: "Which panels to show, e.g. 1,3 on phone." },
    fade: { type: ControlType.Number, title: "Fade", min: 0.3, max: 4, step: 0.1, unit: "s", defaultValue: 1.2 },
    hold: { type: ControlType.Number, title: "Hold", min: 2, max: 15, step: 0.5, unit: "s", defaultValue: 5 },
    zoom: { type: ControlType.Number, title: "Zoom", min: 1, max: 1.2, step: 0.01, defaultValue: 1.06 },
    stagger: { type: ControlType.Number, title: "Stagger", min: 0, max: 5, step: 0.1, unit: "s", defaultValue: 1.3 },
    gap: { type: ControlType.Number, title: "Gap", min: 0, max: 24, step: 1, unit: "px", defaultValue: 6 },
    gapColor: { type: ControlType.Color, title: "Gap colour", defaultValue: "rgba(0,0,0,0)", description: "Use the page Background token so gaps follow light/dark." },
    inset: { type: ControlType.Number, title: "Edge", min: 0, max: 48, step: 1, unit: "px", defaultValue: 6 },
    radius: { type: ControlType.Number, title: "Radius", min: 0, max: 12, step: 1, unit: "px", defaultValue: 4 },
    placeholder: { type: ControlType.Color, title: "Placeholder", defaultValue: "rgba(128,120,110,0.12)" },
})
