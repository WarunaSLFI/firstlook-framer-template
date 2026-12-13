import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget, useReducedMotion } from "framer"

/**
 * Video Strip: a row of vertical, muted, looping films side by side (hero film strip).
 * - Each panel shows its poster (the clip's first frame) at once, then the video takes over
 *   on the same frame. Starts are staggered for a calm, cinematic feel.
 * - The first panels load after the first paint; the rest load once the page has finished loading.
 * - Videos pause when the strip is off screen. Reduced motion: posters only.
 * - Optional fallback photo covers the strip until the posters are ready.
 * Set a different panel count / clips per breakpoint (Desktop 4, Tablet 3, Phone 2).
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */

type Img = { src?: string; srcSet?: string; alt?: string } | undefined
type Panel = { video?: string; poster?: Img; focus?: number }

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)"

function afterFirstPaint(cb: () => void) {
    let id = requestAnimationFrame(() => (id = requestAnimationFrame(cb)))
    return () => cancelAnimationFrame(id)
}
function afterPageLoad(cb: () => void) {
    let t: any
    const go = () => {
        const ric = (window as any).requestIdleCallback
        t = ric ? ric(cb, { timeout: 1500 }) : setTimeout(cb, 300)
    }
    if (document.readyState === "complete") go()
    else window.addEventListener("load", go, { once: true })
    return () => {
        window.removeEventListener("load", go)
        const cic = (window as any).cancelIdleCallback
        cic ? cic(t) : clearTimeout(t)
    }
}

function StripPanel({ panel, index, eager, stagger, radius, sizes, active, still, onPoster }: {
    panel: Panel; index: number; eager: boolean; stagger: number; radius: number; sizes: string
    active: boolean; still: boolean; onPoster: () => void
}) {
    const ref = React.useRef<HTMLVideoElement>(null)
    const [src, setSrc] = React.useState<string | undefined>()
    const [playing, setPlaying] = React.useState(false)
    const pos = `${panel.focus ?? 50}% 50%`

    // Load: first panels right after the first paint, the others after the page load.
    React.useEffect(() => {
        if (still || !panel.video) return
        return eager ? afterFirstPaint(() => setSrc(panel.video)) : afterPageLoad(() => setSrc(panel.video))
    }, [still, eager, panel.video])

    // Play (staggered) while the strip is on screen, pause when it is not.
    React.useEffect(() => {
        const v = ref.current
        if (!v || !src) return
        if (!active) { v.pause(); return }
        const t = setTimeout(() => v.play().catch(() => {}), index * stagger * 1000)
        return () => clearTimeout(t)
    }, [src, active, index, stagger])

    const fill: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, display: "block" }
    const poster = panel.poster
    return (
        <div style={{ position: "relative", flex: "1 1 0", minWidth: 0, height: "100%", borderRadius: radius, overflow: "hidden", background: "rgba(127,127,127,0.12)" }}>
            {poster?.src && (
                <img
                    src={poster.src}
                    srcSet={poster.srcSet}
                    sizes={sizes}
                    alt={poster.alt || ""}
                    decoding="async"
                    // lazy: hidden breakpoints (display: none) never fetch their posters; visible ones load at once
                    loading="lazy"
                    // @ts-ignore
                    fetchpriority={eager ? "high" : "auto"}
                    onLoad={onPoster}
                    onError={onPoster}
                    style={fill}
                />
            )}
            {src && (
                <video
                    ref={ref}
                    src={src}
                    muted
                    loop
                    playsInline
                    preload="auto"
                    aria-hidden="true"
                    tabIndex={-1}
                    disablePictureInPicture
                    onPlaying={() => setPlaying(true)}
                    // Same first frame as the poster, so the switch is invisible (no fade from transparent).
                    style={{ ...fill, visibility: playing ? "visible" : "hidden" }}
                />
            )}
        </div>
    )
}

export default function VideoStrip(props: any) {
    const { panels = [], count = 4, gap = 6, inset = 6, radius = 4, stagger = 0.3, eagerCount = 2, fallback, fallbackFade = 600, style } = props
    const reduced = useReducedMotion()
    const canvas = RenderTarget.current() === RenderTarget.canvas
    const still = !!reduced || canvas
    const list: Panel[] = (panels as Panel[]).slice(0, Math.max(1, count))
    const box = React.useRef<HTMLDivElement>(null)
    const [active, setActive] = React.useState(false)
    const [loaded, setLoaded] = React.useState(0)
    const ready = canvas || loaded >= Math.min(list.length, Math.max(1, eagerCount))

    React.useEffect(() => {
        const el = box.current
        if (!el || still) return
        const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { threshold: 0.05 })
        io.observe(el)
        const vis = () => document.hidden && setActive(false)
        document.addEventListener("visibilitychange", vis)
        return () => { io.disconnect(); document.removeEventListener("visibilitychange", vis) }
    }, [still])

    const sizes = `${Math.ceil(100 / Math.max(1, list.length))}vw`
    return (
        <div ref={box} style={{ ...style, position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset, display: "flex", gap }}>
                {list.map((p, i) => (
                    <StripPanel
                        key={i}
                        panel={p}
                        index={i}
                        eager={i < eagerCount}
                        stagger={stagger}
                        radius={radius}
                        sizes={sizes}
                        active={active}
                        still={still}
                        onPoster={() => setLoaded((n) => n + 1)}
                    />
                ))}
            </div>
            {fallback?.src && (
                <img
                    src={fallback.src}
                    srcSet={fallback.srcSet}
                    sizes="50vw"
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    style={{
                        position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "70% 35%",
                        opacity: ready ? 0 : 1, transition: `opacity ${fallbackFade}ms ${EASE}`, pointerEvents: "none",
                    }}
                />
            )}
        </div>
    )
}

VideoStrip.displayName = "Video Strip"

const panelControl = {
    type: ControlType.Object,
    controls: {
        video: { type: ControlType.File, title: "Video", allowedFileTypes: ["mp4", "webm", "mov"], description: "Vertical 9:16, muted 6–8s loop, under ~4 MB." },
        poster: { type: ControlType.ResponsiveImage, title: "Poster", description: "The clip's first frame. Its alt text describes the shot." },
        focus: { type: ControlType.Number, title: "Focus X", min: 0, max: 100, step: 1, unit: "%", defaultValue: 50 },
    },
}

addPropertyControls(VideoStrip, {
    panels: { type: ControlType.Array, title: "Panels", control: panelControl as any, maxCount: 6 },
    count: { type: ControlType.Number, title: "Show", min: 1, max: 6, step: 1, defaultValue: 4, displayStepper: true },
    gap: { type: ControlType.Number, title: "Gap", min: 0, max: 24, step: 1, unit: "px", defaultValue: 6 },
    inset: { type: ControlType.Number, title: "Edge", min: 0, max: 48, step: 1, unit: "px", defaultValue: 6 },
    radius: { type: ControlType.Number, title: "Radius", min: 0, max: 16, step: 1, unit: "px", defaultValue: 4 },
    stagger: { type: ControlType.Number, title: "Stagger", min: 0, max: 1.5, step: 0.05, unit: "s", defaultValue: 0.3 },
    eagerCount: { type: ControlType.Number, title: "Load first", min: 0, max: 6, step: 1, defaultValue: 2, description: "Panels that load right after first paint; the rest wait for page load." },
    fallback: { type: ControlType.ResponsiveImage, title: "Fallback photo", description: "Covers the strip until the posters are ready." },
    fallbackFade: { type: ControlType.Number, title: "Fallback fade", min: 0, max: 1500, step: 50, unit: "ms", defaultValue: 600 },
})
