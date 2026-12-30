import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"
import { createPortal } from "react-dom"

type Img = { src?: string; srcSet?: string; alt?: string }
type Panel = { photo1?: Img; photo2?: Img; photo3?: Img; focus1?: number; focus2?: number; focus3?: number; video?: string; phoneVideo?: string; phonePoster?: Img; phoneFocus?: number }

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
function useLoadLater(delay = 2500) {
    const [later, setLater] = React.useState(false)
    React.useEffect(() => {
        const go = () => {
            const idle = (window as any).requestIdleCallback || ((f: () => void) => setTimeout(f, 300))
            setTimeout(() => idle(() => setLater(true)), delay)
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
 * Arrange = Slider shows one full-width panel that slides through Photo 1 of each shown panel (phones):
 * auto-advance with a horizontal slide, finger swipe, small position dots; no auto-advance with reduced motion.
 * Space above keeps the slider photo clear of a fixed header; Focus Y 0% never crops the top of a photo (hair).
 * Hero media = Panel videos keeps the panels but plays a short muted loop in each one: Photo 1 is the
 * poster (shown first), the clip loads after the page and fades in over it, plays only while on screen,
 * and reduced motion, Pause motion and Save-Data keep the poster only.
 * Hero media = Video swaps the panels for one muted background video (file or Vimeo/YouTube link):
 * poster first, video after page load, poster only for reduced motion, Save-Data and phones without a phone video.
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */
export default function PhotoStrip(props) {
    if (props.media === "Video") return <HeroVideo {...props} />
    return <PhotoPanels {...props} />
}

function PhotoPanels(props) {
    const { panels = [], show, gap, gapColor, inset, radius, fade, hold, zoom, stagger, placeholder, style, media } = props
    const reduce = useReducedMotion()
    const later = useLoadLater(media === "Panels" ? 600 : 2500)
    const phone = useMatch("(max-width: 809.98px)")
    const [saveData, setSaveData] = React.useState(false)
    React.useEffect(() => setSaveData(!!(navigator as any).connection?.saveData), [])
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const animate = !reduce && !isCanvas

    const order: number[] = String(show || "")
        .split(/[ ,]+/)
        .map((s) => parseInt(s, 10) - 1)
        .filter((i) => i >= 0 && i < panels.length)
    const list = order.length ? order : panels.map((_, i) => i)

    if (props.arrange === "Slider") {
        const photos = list
            .map((pi) => ({ img: (panels[pi] || {}).photo1 as Img, focus: ((panels[pi] || {}).focus1 ?? 50) as number }))
            .filter((p) => p.img && p.img.src)
        return (
            <SlidePhotos
                photos={photos}
                every={props.slideEvery ?? 4}
                speed={props.slideSpeed ?? 0.7}
                dotsBottom={props.dotsBottom ?? 74}
                dotsLeft={props.dotsLeft ?? 20}
                dotsHost={props.dotsHost ?? "Hero"}
                canvasSlide={props.canvasSlide ?? 1}
                radius={radius}
                placeholder={placeholder}
                inset={inset}
                spaceAbove={props.spaceAbove ?? inset}
                focusY={props.photoFocusY ?? 50}
                gapColor={gapColor}
                style={style}
                reduce={reduce}
                isCanvas={isCanvas || RenderTarget.current() === RenderTarget.export || RenderTarget.current() === RenderTarget.thumbnail}
                later={later}
            />
        )
    }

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
                    focusY={props.photoFocusY ?? 50}
                    animate={animate}
                    later={later || isCanvas}
                    videoMode={media === "Panels"}
                    canPlay={!isCanvas && !saveData && !reduce && later}
                    phone={phone}
                />
            ))}
        </div>
    )
}

function PanelView(props) {
    const { panel, videoMode, phone } = props
    const clip: string = videoMode ? (phone ? panel.phoneVideo || panel.video : panel.video) || "" : ""
    return clip ? <PanelClip {...props} clip={clip} /> : <PanelPhotos {...props} />
}

function PanelPhotos({ panel, slot, count, fade, hold, zoom, stagger, radius, placeholder, focusY, animate, later }) {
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

    // Panels crop a tall photo with object-fit: cover, so the photo is drawn about as wide as
    // 0.6 × the panel height (a 100vh hero, min 680px), not just one panel wide. Tell the browser
    // that, so it picks a sharp enough file on Retina screens and phones.
    const sizes = `max(${Math.ceil(100 / Math.max(1, count))}vw, 60vh, 408px)`
    return (
        <div ref={root} style={{ position: "relative", flex: "1 1 0", minWidth: 0, height: "100%", overflow: "hidden", borderRadius: radius, background: placeholder, isolation: "isolate" }}>
            {photos.map((p, k) => {
                if (k > 0 && (!later || !cycle || k > Math.min(n - 1, Math.max(ready, cur + 1)))) return null
                const active = k === cur
                const leaving = k === prev
                const run = runs[k]
                const moving = animate && zoom > 1 && run > 0 && (active || leaving)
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
                                objectPosition: `${p.focus}% ${focusY}%`,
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

// ---------- Arrange = Slider (one full-width panel, used on phones) ----------

const SLIDE_EASE = "cubic-bezier(0.65, 0, 0.35, 1)"

// One full-width panel that slides through Photo 1 of every shown panel, in order, looping.
// Auto-advances every `every` seconds (paused while touched, off screen, in a hidden tab, with reduced
// motion or Pause motion). A finger swipe left/right always works. Photo 1 loads with the page; the
// others load after page load (or on the first swipe). The canvas shows `canvasSlide`, still.
function SlidePhotos({ photos, every, speed, dotsBottom, dotsLeft, dotsHost, canvasSlide, radius, placeholder, inset, spaceAbove, focusY, gapColor, style, reduce, isCanvas, later }) {
    const n = photos.length
    // Track = [clone of last, ...photos, clone of first], so both directions can loop smoothly.
    // Starts on "Canvas slide" (1 on the live site), so editor screenshots can show any photo.
    const [idx, setIdx] = React.useState(() => Math.min(n, Math.max(1, Math.round(canvasSlide || 1))))
    const [anim, setAnim] = React.useState(false)
    const [drag, setDrag] = React.useState(0)
    const [touching, setTouching] = React.useState(false)
    const [woke, setWoke] = React.useState(false) // first swipe loads the rest at once
    const root = React.useRef<HTMLDivElement>(null)
    const imgs = React.useRef<(HTMLImageElement | null)[]>([])
    const onScreen = React.useRef(true)
    const loadAll = later || woke
    // The dots go into the hero layer named in "Dots layer" (default "Hero"), so they sit above the
    // hero shade instead of under it. Without that layer they stay inside the strip.
    const [host, setHost] = React.useState<HTMLElement | null>(null)
    React.useEffect(() => {
        const name = String(dotsHost || "").replace(/"/g, "")
        const el = name ? (root.current?.closest(`[data-framer-name="${name}"]`) as HTMLElement | null) : null
        setHost(el)
    }, [dotsHost])

    const shown = isCanvas ? Math.min(n, Math.max(1, Math.round(canvasSlide || 1))) : idx
    const real = ((shown - 1 + n) % n) // 0-based photo in view

    const go = React.useCallback((step: number) => {
        setAnim(true)
        setDrag(0)
        setIdx((i) => Math.min(n + 1, Math.max(0, i + step)))
    }, [n])

    // Jump from a clone back to the real slide, without animation.
    const onEnd = (e: React.TransitionEvent) => {
        if (e.target !== e.currentTarget) return
        if (idx === n + 1 || idx === 0) {
            setAnim(false)
            setIdx(idx === 0 ? n : 1)
        }
    }

    React.useEffect(() => {
        const el = root.current
        if (!el || typeof IntersectionObserver === "undefined") return
        const io = new IntersectionObserver((e) => (onScreen.current = e[0].isIntersecting))
        io.observe(el)
        return () => io.disconnect()
    }, [])

    // Auto-advance.
    React.useEffect(() => {
        if (isCanvas || reduce || touching || n < 2 || idx === 0 || idx === n + 1) return
        let t: any
        const tick = () => {
            const nextReal = real === n - 1 ? 0 : real + 1
            const el = imgs.current[nextReal + 1]
            const ready = nextReal === 0 || (el && el.complete && el.naturalWidth)
            if (document.hidden || !onScreen.current || !ready) {
                t = setTimeout(tick, 700)
                return
            }
            go(1)
        }
        t = setTimeout(tick, every * 1000)
        return () => clearTimeout(t)
    }, [idx, touching, reduce, isCanvas, n, every, real, go])

    // Swipe. Listens on the document because the hero text sits on top of the strip; only touches that
    // start inside the strip and not on a link or button count. Vertical drags are left to the page.
    React.useEffect(() => {
        if (isCanvas || n < 2) return
        let x0 = 0, y0 = 0, dx = 0, dir = "", active = false
        const start = (e: TouchEvent) => {
            const el = root.current
            const t = e.touches[0]
            if (!el || !t || e.touches.length > 1) return
            if ((e.target as Element)?.closest?.("a, button, input, textarea, select, [role=button]")) return
            const r = el.getBoundingClientRect()
            if (t.clientX < r.left || t.clientX > r.right || t.clientY < r.top || t.clientY > r.bottom) return
            x0 = t.clientX
            y0 = t.clientY
            dx = 0
            dir = ""
            active = true
            setTouching(true)
            setWoke(true)
        }
        const move = (e: TouchEvent) => {
            if (!active) return
            const t = e.touches[0]
            dx = t.clientX - x0
            const dy = t.clientY - y0
            if (!dir && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) dir = Math.abs(dx) > Math.abs(dy) ? "x" : "y"
            if (dir === "x") {
                setAnim(false)
                setDrag(dx)
            }
        }
        const end = () => {
            if (!active) return
            active = false
            setTouching(false)
            const w = root.current?.clientWidth || 1
            if (dir === "x" && Math.abs(dx) > Math.min(60, w * 0.18)) go(dx < 0 ? 1 : -1)
            else {
                setAnim(true)
                setDrag(0)
            }
        }
        document.addEventListener("touchstart", start, { passive: true })
        document.addEventListener("touchmove", move, { passive: true })
        document.addEventListener("touchend", end)
        document.addEventListener("touchcancel", end)
        return () => {
            document.removeEventListener("touchstart", start)
            document.removeEventListener("touchmove", move)
            document.removeEventListener("touchend", end)
            document.removeEventListener("touchcancel", end)
        }
    }, [isCanvas, n, go])

    const dots = (left: number, bottom: number) => (
        <div aria-hidden style={{ position: "absolute", left, bottom, display: "flex", gap: 6, pointerEvents: "none", zIndex: 3 }}>
            {photos.map((_, k) => (
                <span key={k} style={{ width: 6, height: 6, borderRadius: 2, background: "#F2EEE7", opacity: k === real ? 1 : 0.4, transition: `opacity ${speed}s ${SLIDE_EASE}` }} />
            ))}
        </div>
    )

    const track = n > 1 ? [photos[n - 1], ...photos, photos[0]] : photos
    const offset = n > 1 ? shown : 0
    return (
        <div style={{ ...style, position: "relative", width: "100%", height: "100%", padding: `${spaceAbove}px ${inset}px ${inset}px`, boxSizing: "border-box", background: gapColor }}>
            <div
                ref={root}
                role="group"
                aria-roledescription="carousel"
                aria-label="Couple photos"
                style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: radius, background: placeholder, isolation: "isolate" }}
            >
                <div
                    onTransitionEnd={onEnd}
                    style={{
                        display: "flex",
                        width: "100%",
                        height: "100%",
                        transform: `translate3d(calc(${-offset * 100}% + ${drag}px), 0, 0)`,
                        transition: anim ? `transform ${speed}s ${SLIDE_EASE}` : "none",
                    }}
                >
                    {track.map((p, k) => {
                        const photoIndex = n > 1 ? (k - 1 + n) % n : k
                        const isClone = n > 1 && (k === 0 || k === n + 1)
                        const first = photoIndex === 0
                        const render = first || loadAll || isCanvas ? (isCanvas ? k === offset : true) : false
                        return (
                            <div key={k} aria-hidden={isClone || k !== offset ? true : undefined} style={{ position: "relative", flex: "0 0 100%", height: "100%", overflow: "hidden" }}>
                                {render && (
                                    <img
                                        ref={(el) => {
                                            if (!isClone) imgs.current[k] = el
                                        }}
                                        src={p.img.src}
                                        srcSet={p.img.srcSet}
                                        sizes="max(100vw, 60vh, 408px)"
                                        alt={isClone ? "" : p.img.alt || ""}
                                        loading="eager" // later photos are only rendered after page load, so no lazy needed (lazy would never fire off to the side)
                                        decoding="async"
                                        // @ts-ignore fetchpriority is valid HTML
                                        fetchpriority={first && !isClone ? "high" : "low"}
                                        draggable={false}
                                        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: `${p.focus}% ${focusY}%`, userSelect: "none" }}
                                    />
                                )}
                            </div>
                        )
                    })}
                </div>
                {n > 1 && !host && dots(dotsLeft - inset, dotsBottom - inset)}
            </div>
            {n > 1 && host && createPortal(dots(dotsLeft, dotsBottom), host)}
        </div>
    )
}

// ---------- Hero media: Panel videos ----------

// One panel with a muted loop. Photo 1 is the poster and stays underneath, so the clip can fade in
// over the same frame without a milky flash. Mounted once motion is allowed; Pause motion / reduced
// motion then pause it and show the poster again.
// True once the element is on screen or within `margin` of it (stays true after that).
// Clips are not even created before this, so offscreen panels download nothing.
function useNear(ref: React.RefObject<HTMLElement>, margin = "200px") {
    const [near, setNear] = React.useState(false)
    React.useEffect(() => {
        const el = ref.current
        if (!el || near) return
        if (typeof IntersectionObserver === "undefined") return setNear(true)
        const io = new IntersectionObserver((e) => {
            if (e.some((x) => x.isIntersecting)) setNear(true)
        }, { rootMargin: margin })
        io.observe(el)
        return () => io.disconnect()
    }, [near, margin])
    return near
}

function PanelClip({ panel, clip, slot, count, radius, placeholder, canPlay, phone }) {
    // Phones can use their own framing: a phone clip cut around the face, its first frame as the poster.
    const poster: Img = (phone && panel.phonePoster?.src ? panel.phonePoster : panel.photo1) || {}
    const focus = (phone && panel.phoneFocus != null ? panel.phoneFocus : panel.focus1) ?? 50
    const [mounted, setMounted] = React.useState(false)
    const [playing, setPlaying] = React.useState(false)
    const vid = React.useRef<HTMLVideoElement>(null)
    const root = React.useRef<HTMLDivElement>(null)
    const onScreen = React.useRef(false)
    const allow = React.useRef(canPlay)
    allow.current = canPlay
    const near = useNear(root)

    // No <video> (so no download) until motion is allowed and the panel is on screen or about to be.
    React.useEffect(() => {
        if (!canPlay || !near || mounted) return
        const t = setTimeout(() => setMounted(true), slot * 350)
        return () => clearTimeout(t)
    }, [canPlay, near, mounted, slot])

    const sync = React.useCallback(() => {
        const v = vid.current
        if (!v) return
        v.muted = true
        if (allow.current && onScreen.current && !document.hidden) v.play().catch(() => {})
        else {
            v.pause()
            if (!allow.current) setPlaying(false)
        }
    }, [])
    React.useEffect(sync, [canPlay, mounted, clip, sync])
    React.useEffect(() => {
        const el = root.current
        const io = el && typeof IntersectionObserver !== "undefined" ? new IntersectionObserver((e) => {
            onScreen.current = e[0].isIntersecting
            sync()
        }) : null
        if (el) io?.observe(el)
        document.addEventListener("visibilitychange", sync)
        return () => {
            io?.disconnect()
            document.removeEventListener("visibilitychange", sync)
        }
    }, [sync])

    const pos = `${focus}% 50%`
    return (
        <div ref={root} style={{ position: "relative", flex: "1 1 0", minWidth: 0, height: "100%", overflow: "hidden", borderRadius: radius, background: placeholder, isolation: "isolate" }}>
            {poster.src && (
                <img
                    src={poster.src}
                    srcSet={poster.srcSet}
                    sizes={`${Math.ceil(100 / Math.max(1, count))}vw`}
                    alt={poster.alt || ""}
                    loading="eager"
                    decoding="async"
                    // @ts-ignore fetchpriority is valid HTML
                    fetchpriority={slot === 0 ? "high" : undefined}
                    draggable={false}
                    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, userSelect: "none" }}
                />
            )}
            {mounted && (
                <video
                    ref={vid}
                    src={clip}
                    muted
                    loop
                    playsInline
                    autoPlay={canPlay}
                    preload="auto"
                    disablePictureInPicture
                    aria-hidden
                    tabIndex={-1}
                    onPlaying={() => setPlaying(true)}
                    onLoadedData={sync}
                    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, pointerEvents: "none", opacity: playing && canPlay ? 1 : 0, transition: "opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1)" }}
                />
            )}
        </div>
    )
}

// ---------- Hero media: Video ----------

// A Vimeo or YouTube page link becomes a muted, looping background embed (no controls, no cookies where possible).
export function embedUrl(link?: string): string | null {
    const u = String(link || "").trim()
    if (!u) return null
    let m = u.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/)
    if (m) {
        const id = m[1]
        return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1&rel=0&disablekb=1&iv_load_policy=3&fs=0`
    }
    m = u.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([0-9a-f]{6,}))?/i)
    if (m) {
        const h = m[2] || (u.match(/[?&]h=([0-9a-f]+)/i) || [])[1]
        return `https://player.vimeo.com/video/${m[1]}?background=1&autoplay=1&loop=1&muted=1&dnt=1${h ? `&h=${h}` : ""}`
    }
    return null
}

function useMatch(query: string) {
    const [on, setOn] = React.useState(false)
    React.useEffect(() => {
        const mq = window.matchMedia(query)
        const f = () => setOn(mq.matches)
        f()
        mq.addEventListener("change", f)
        return () => mq.removeEventListener("change", f)
    }, [query])
    return on
}

function HeroVideo(props) {
    const { video, phoneVideo, videoLink, poster, posterFocus = 50, posterFocusY = 50, videoShade = 0.15, inset, radius, gapColor, placeholder, style } = props
    const reduce = useReducedMotion()
    const later = useLoadLater(300)
    const phone = useMatch("(max-width: 809.98px)")
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const saveData = typeof navigator !== "undefined" && !!(navigator as any).connection?.saveData

    const file: string = (phone ? phoneVideo : video) || ""
    const embed = !phone && !video ? embedUrl(videoLink) : null
    const allowed = !isCanvas && !saveData && later && (file || embed)

    // Mount once motion is allowed and the hero is on screen or about to be; after that, Pause motion only
    // pauses (the frame stays) instead of unmounting.
    const box = React.useRef<HTMLDivElement>(null)
    const near = useNear(box)
    const [mounted, setMounted] = React.useState(false)
    React.useEffect(() => {
        if (allowed && near && !reduce) setMounted(true)
        if (!allowed) setMounted(false)
    }, [allowed, near, reduce])

    const [shown, setShown] = React.useState(false)
    React.useEffect(() => setShown(false), [file, embed])

    const vid = React.useRef<HTMLVideoElement>(null)
    const onScreen = React.useRef(true)
    const [size, setSize] = React.useState({ w: 0, h: 0 })

    React.useEffect(() => {
        const el = box.current
        if (!el) return
        const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight })) : null
        ro?.observe(el)
        setSize({ w: el.clientWidth, h: el.clientHeight })
        const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver((e) => {
            onScreen.current = e[0].isIntersecting
            sync()
        }) : null
        io?.observe(el)
        return () => {
            ro?.disconnect()
            io?.disconnect()
        }
    }, [])

    const sync = () => {
        const v = vid.current
        if (!v) return
        v.muted = true
        if (!reduceRef.current && onScreen.current && !document.hidden) v.play().catch(() => {})
        else v.pause()
    }
    const reduceRef = React.useRef(reduce)
    reduceRef.current = reduce
    React.useEffect(sync, [reduce, mounted, file])
    React.useEffect(() => {
        document.addEventListener("visibilitychange", sync)
        return () => document.removeEventListener("visibilitychange", sync)
    }, [])

    // Embeds can't be paused from outside, so Pause motion / reduced motion falls back to the poster.
    const showEmbed = mounted && !!embed && !reduce
    const cover = size.w && size.h ? { w: Math.max(size.w, (size.h * 16) / 9), h: Math.max(size.h, (size.w * 9) / 16) } : { w: 0, h: 0 }
    const fadeIn = { opacity: shown ? 1 : 0, transition: "opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1)" }

    return (
        <div style={{ ...style, position: "relative", width: "100%", height: "100%", padding: inset, boxSizing: "border-box", background: gapColor }}>
            <div ref={box} style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: radius, background: placeholder, isolation: "isolate" }}>
                {poster?.src && (
                    <img
                        src={poster.src}
                        srcSet={poster.srcSet}
                        sizes="100vw"
                        alt={poster.alt || ""}
                        loading="eager"
                        decoding="async"
                        // @ts-ignore fetchpriority is valid HTML
                        fetchpriority="high"
                        draggable={false}
                        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: `${posterFocus}% ${posterFocusY}%`, userSelect: "none" }}
                    />
                )}
                {mounted && file && (
                    <video
                        ref={vid}
                        src={file}
                        muted
                        loop
                        playsInline
                        autoPlay={!reduce}
                        preload="auto"
                        disablePictureInPicture
                        aria-hidden
                        tabIndex={-1}
                        onPlaying={() => setShown(true)}
                        onLoadedData={sync}
                        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: `${posterFocus}% ${posterFocusY}%`, pointerEvents: "none", ...fadeIn }}
                    />
                )}
                {showEmbed && (
                    <iframe
                        src={embed!}
                        title="Background video"
                        aria-hidden
                        tabIndex={-1}
                        allow="autoplay; encrypted-media; picture-in-picture"
                        loading="eager"
                        onLoad={() => setTimeout(() => setShown(true), 900)}
                        style={{ position: "absolute", left: "50%", top: "50%", width: cover.w, height: cover.h, transform: "translate(-50%, -50%)", border: 0, pointerEvents: "none", ...fadeIn }}
                    />
                )}
                {videoShade > 0 && <div aria-hidden style={{ position: "absolute", inset: 0, background: `rgba(14,14,13,${videoShade})`, pointerEvents: "none" }} />}
            </div>
        </div>
    )
}

PhotoStrip.defaultProps = { media: "Photos", posterFocus: 50, posterFocusY: 50, videoShade: 0.15, panels: [], show: "1,2,3,4", gap: 6, gapColor: "rgba(0,0,0,0)", inset: 6, radius: 4, fade: 1.2, hold: 5, zoom: 1.06, stagger: 1.3, placeholder: "rgba(128,120,110,0.12)", arrange: "Panels", slideEvery: 4, slideSpeed: 0.7, dotsBottom: 74, dotsLeft: 20, dotsHost: "Hero", canvasSlide: 1, spaceAbove: 6, photoFocusY: 50 }

const isVideo = (p) => p.media === "Video"
const isPhotos = (p) => p.media !== "Video"
const notSlider = (p) => p.media === "Video" || p.arrange !== "Slider"

addPropertyControls(PhotoStrip, {
    media: { type: ControlType.Enum, title: "Hero media", options: ["Photos", "Panels", "Video"], optionTitles: ["Photos", "Panel videos", "Video"], displaySegmentedControl: true, defaultValue: "Photos", description: "Panel videos: a short muted loop in each panel (Photo 1 = poster)." },
    poster: { type: ControlType.ResponsiveImage, title: "Poster", hidden: isPhotos, description: "Shows first, on phones without a phone video, and when motion is paused or reduced." },
    posterFocus: { type: ControlType.Number, title: "Focus X", min: 0, max: 100, step: 1, unit: "%", defaultValue: 50, hidden: isPhotos },
    posterFocusY: { type: ControlType.Number, title: "Focus Y", min: 0, max: 100, step: 1, unit: "%", defaultValue: 50, hidden: isPhotos, description: "Keep faces in frame: lower = show more of the top." },
    video: { type: ControlType.File, title: "Video", allowedFileTypes: ["mp4", "webm"], hidden: isPhotos, description: "Muted loop, 10–20 s, 1920 wide, under 8 MB. Plays on desktop and tablet." },
    videoLink: { type: ControlType.String, title: "Or link", placeholder: "Vimeo or YouTube link", hidden: isPhotos, description: "Used when Video is empty. Desktop and tablet only." },
    phoneVideo: { type: ControlType.File, title: "Phone video", allowedFileTypes: ["mp4", "webm"], hidden: isPhotos, description: "Optional lighter file (720 wide, under 3 MB). Empty = poster on phones." },
    videoShade: { type: ControlType.Number, title: "Extra shade", min: 0, max: 0.6, step: 0.05, defaultValue: 0.15, hidden: isPhotos, description: "Darkens the video a little so the hero text stays readable." },
    panels: {
        type: ControlType.Array,
        title: "Panels",
        hidden: isVideo,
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
                video: { type: ControlType.File, title: "Clip", allowedFileTypes: ["mp4", "webm"], description: "Panel videos only. Vertical, muted, 6–10 s loop, about 720×1280, 1–2 MB. Photo 1 = its first frame." },
                phoneVideo: { type: ControlType.File, title: "Phone clip", allowedFileTypes: ["mp4", "webm"], description: "Panel videos only. Lighter copy (about 540×960, under 1 MB). Phone panels are narrow: cut it around the face if it moves." },
                phonePoster: { type: ControlType.ResponsiveImage, title: "Phone poster", description: "Panel videos only. First frame of the phone clip. Empty = Photo 1." },
                phoneFocus: { type: ControlType.Number, title: "Phone focus X", min: 0, max: 100, step: 1, unit: "%", defaultValue: 50, description: "Panel videos only. Where the crop sits on phones." },
            },
        },
    },
    show: { hidden: isVideo, type: ControlType.String, title: "Show", defaultValue: "1,2,3,4", description: "Which panels to show, e.g. 1,3 on phone." },
    arrange: { hidden: isVideo, type: ControlType.Enum, title: "Arrange", options: ["Panels", "Slider"], optionTitles: ["Side by side", "Slider"], displaySegmentedControl: true, defaultValue: "Panels", description: "Slider: one full-width panel that slides through Photo 1 of each shown panel. Good for phones." },
    slideEvery: { hidden: notSlider, type: ControlType.Number, title: "Every", min: 2, max: 12, step: 0.5, unit: "s", defaultValue: 4 },
    slideSpeed: { hidden: notSlider, type: ControlType.Number, title: "Slide", min: 0.3, max: 1.5, step: 0.05, unit: "s", defaultValue: 0.7 },
    photoFocusY: { hidden: isVideo, type: ControlType.Number, title: "Focus Y", min: 0, max: 100, step: 1, unit: "%", defaultValue: 50, description: "All photos. 0% keeps the top of every photo, so hair is never cut when the screen is short or wide." },
    spaceAbove: { hidden: notSlider, type: ControlType.Number, title: "Space above", min: 0, max: 120, step: 1, unit: "px", defaultValue: 6, description: "Where the photo starts. Use it when a fixed header covers the top." },
    dotsBottom: { hidden: notSlider, type: ControlType.Number, title: "Dots bottom", min: 0, max: 400, step: 1, unit: "px", defaultValue: 74, description: "From the bottom of the Dots layer. Keep the dots between the buttons and the bottom line." },
    dotsLeft: { hidden: notSlider, type: ControlType.Number, title: "Dots left", min: 0, max: 200, step: 1, unit: "px", defaultValue: 20 },
    dotsHost: { hidden: notSlider, type: ControlType.String, title: "Dots layer", defaultValue: "Hero", description: "Name of the layer the dots sit in, so they show above the hero shade. Empty = inside the strip." },
    canvasSlide: { hidden: notSlider, type: ControlType.Number, title: "Canvas slide", min: 1, max: 4, step: 1, defaultValue: 1, description: "Which photo the editor canvas shows." },
    fade: { hidden: isVideo, type: ControlType.Number, title: "Fade", min: 0.3, max: 4, step: 0.1, unit: "s", defaultValue: 1.2 },
    hold: { hidden: isVideo, type: ControlType.Number, title: "Hold", min: 2, max: 15, step: 0.5, unit: "s", defaultValue: 5 },
    zoom: { hidden: isVideo, type: ControlType.Number, title: "Zoom", min: 1, max: 1.2, step: 0.01, defaultValue: 1.06, description: "1 = still photos (no zoom or drift)." },
    stagger: { hidden: isVideo, type: ControlType.Number, title: "Stagger", min: 0, max: 5, step: 0.1, unit: "s", defaultValue: 1.3 },
    gap: { hidden: isVideo, type: ControlType.Number, title: "Gap", min: 0, max: 24, step: 1, unit: "px", defaultValue: 6 },
    gapColor: { type: ControlType.Color, title: "Gap colour", defaultValue: "rgba(0,0,0,0)", description: "Use the page Background token so gaps follow light/dark." },
    inset: { type: ControlType.Number, title: "Edge", min: 0, max: 48, step: 1, unit: "px", defaultValue: 6 },
    radius: { type: ControlType.Number, title: "Radius", min: 0, max: 12, step: 1, unit: "px", defaultValue: 4 },
    placeholder: { type: ControlType.Color, title: "Placeholder", defaultValue: "rgba(128,120,110,0.12)" },
})
