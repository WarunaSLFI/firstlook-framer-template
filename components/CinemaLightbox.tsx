import * as React from "react"
import { createPortal } from "react-dom"
import { addPropertyControls, ControlType, RenderTarget, Link } from "framer"

/**
 * Story Lightbox: one per page (or on the layout). Story Previews open it.
 * A calm photo slideshow. Inside one story the photos slide: the next photo comes in from the
 * right while the old one leaves to the left, side by side (Previous goes the other way). Moving
 * on to another story is a soft crossfade. Each photo has a slow zoom.
 * Previous / Next step through the photos and on into the next story.
 * Esc closes, arrow keys step, focus stays inside, smooth scroll pauses (aria-modal).
 * Manual by default (Autoplay off). A photo only slides in once it is loaded and decoded.
 * Reduced motion: no autoplay, no zoom, no slide; a photo changes with a short soft fade.
 * Pause motion: photos change at once.
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */

type Img = { src?: string; srcSet?: string; alt?: string }
type Story = { id: string; title: string; photos: Img[]; el: HTMLElement; href?: string; trigger?: boolean }
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)"
const CURTAIN = "cubic-bezier(0.76, 0, 0.24, 1)"
const FADE_EASE = "cubic-bezier(0.45, 0, 0.55, 1)"
const SOFT_FADE = 250 // ms, the photo change with reduced motion
const mod = (a: number, n: number) => ((a % n) + n) % n
// The slide eases in and out (the same curve as cubic-bezier(0.65, 0, 0.35, 1)). A click while a
// slide is still moving carries on from where the photos are and only eases out.
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

// Same rule as in FilmPreview (the two lists must match): on the page now, in page order, each
// story once. A story on a button (Trigger) and on a card is counted once, at the card's place.
const storyKey = (f: Story) => f.title + ((f.photos[0] && f.photos[0].src) || "").split("?")[0]
function storiesInOrder(): Story[] {
    const all = Array.from(((window as any).__flFilms || new Map()).values() as Iterable<Story>).filter(
        (f) => f.photos && f.photos.length && f.el.isConnected && f.el.getClientRects().length > 0
    )
    all.sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
    const cards = new Set(all.filter((f) => !f.trigger).map(storyKey))
    const seen = new Set<string>()
    return all.filter((f) => {
        const key = storyKey(f)
        if (f.trigger && cards.has(key)) return false
        return seen.has(key) ? false : (seen.add(key), true)
    })
}

// The "Read the full story" link. Framer's Link adds data-framer-page-link-current when the link
// points at the page the visitor is already on; then the link is not drawn. (No address check:
// in the Framer preview the address never changes.)
const StoryAnchor = React.forwardRef<HTMLAnchorElement, any>(function StoryAnchor(props, ref) {
    if (props["data-framer-page-link-current"]) return null
    return <a ref={ref} {...props} />
})

export default function CinemaLightbox({ backdrop, textColor, mutedColor, lineColor, closeLabel, prevLabel, nextLabel, storyLabel, bottomSpace, hold, fade, slide, zoom, gap, autoplay }) {
    const [list, setList] = React.useState<Story[]>([])
    const [story, setStory] = React.useState(-1)
    const [photo, setPhoto] = React.useState(0)
    // turn: +1 on every change of story, so a new photo layer fades in. ghost: the layer of the
    // story before, kept under the new one while it fades in.
    const [turn, setTurn] = React.useState(0)
    const [ghost, setGhost] = React.useState<{ story: number; turn: number; shown: number[] } | null>(null)
    const [, setBump] = React.useState(0)
    const [tick, setTick] = React.useState(0)
    const [shown, setShown] = React.useState(false)
    const opener = React.useRef<HTMLElement | null>(null)
    const box = React.useRef<HTMLDivElement>(null)
    const closeBtn = React.useRef<HTMLButtonElement>(null)
    const stage = React.useRef<HTMLDivElement>(null)
    const [phone, setPhone] = React.useState(false)
    const [frame, setFrame] = React.useState<{ w: number; h: number }>({ w: 0, h: 0 })
    // "Pause motion" (MotionPause.tsx) counts as reduced motion: photos show at once, no fade, no zoom.
    // A paused CSS animation would hold the fade at its first frame (invisible), so none is used then.
    const [paused, setPaused] = React.useState(false)
    React.useEffect(() => {
        const read = () => {
            let p = document.documentElement.getAttribute("data-firstlook-motion") === "paused"
            try {
                p = p || sessionStorage.getItem("firstlook-motion") === "paused"
            } catch {}
            setPaused(p)
        }
        read()
        window.addEventListener("firstlook-motion", read)
        return () => window.removeEventListener("firstlook-motion", read)
    }, [])
    const osReduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const reduce = paused || osReduce
    const leaving = React.useRef(false)
    const open = story >= 0

    // --- The slide. The photos of a story sit on one endless strip: x is where the strip is (in
    // photo widths), target the photo it is moving to, want the photo last asked for. Only the
    // transform of the photo boxes changes, straight on the elements, so nothing else moves.
    const count = list[story]?.photos.length || 1
    const frameEl = React.useRef<HTMLDivElement>(null)
    const slideEls = React.useRef(new Map<number, HTMLDivElement>())
    const imgEls = React.useRef(new Map<number, HTMLImageElement>())
    const zooms = React.useRef(new Map<number, Animation>())
    const shownNow = React.useRef<number[]>([])
    const v = React.useRef({ x: 0, target: 0, want: 0, from: 0, t0: 0, dur: 0, out: false, raf: 0, job: 0, wait: 0 as any, fadeFrom: -1, fadeP: 1 })
    const cfg = React.useRef({ n: 1, slide: 0.85, zoom: 1.05, zoomTime: 7, paused: false, osReduce: false })
    cfg.current = { n: count, slide: slide || 0.85, zoom, zoomTime: hold + fade * 2, paused, osReduce }

    // Put every photo box where the strip says. At most two are in the frame, edge to edge.
    const place = React.useCallback(() => {
        const s = v.current
        const n = Math.max(1, cfg.current.n)
        const w = frameEl.current?.offsetWidth || 0
        const dpr = window.devicePixelRatio || 1
        const snap = (px: number) => Math.round(px * dpr) / dpr
        slideEls.current.forEach((el, k) => {
            let d = k - s.x
            d -= n * Math.round(d / n)
            if (Math.abs(d) < 0.0005) d = 0
            const under = s.fadeFrom === k && d !== 0 // reduced motion: the old photo stays under the fade
            const vis = Math.abs(d) < 1 || under
            el.style.visibility = vis ? "visible" : "hidden"
            // The right photo starts exactly one frame width after the left one: no gap, no overlap.
            el.style.transform = `translate3d(${!vis || under ? 0 : d <= 0 ? snap(d * w) : snap((d - 1) * w) + w}px,0,0)`
            el.style.zIndex = d === 0 ? "2" : "1"
            el.style.opacity = s.fadeFrom >= 0 && d === 0 ? String(s.fadeP) : ""
        })
    }, [])

    const zoomIn = React.useCallback((k: number) => {
        const im = imgEls.current.get(k)
        zooms.current.get(k)?.cancel()
        zooms.current.delete(k)
        if (!im || !im.animate || cfg.current.paused || cfg.current.osReduce) return
        zooms.current.set(k, im.animate([{ transform: "scale(1)" }, { transform: `scale(${cfg.current.zoom})` }], { duration: cfg.current.zoomTime * 1000, easing: "linear", fill: "forwards" }))
    }, [])

    const frameStep = React.useCallback((now: number) => {
        const s = v.current
        s.raf = 0
        if (s.fadeFrom >= 0) {
            s.fadeP = Math.min(1, Math.max(0, (now - s.t0) / SOFT_FADE))
            if (s.fadeP >= 1) s.fadeFrom = -1
        } else {
            const t = Math.min(1, Math.max(0, (now - s.t0) / s.dur))
            s.x = t >= 1 ? s.target : s.from + (s.target - s.from) * (s.out ? easeOut(t) : easeInOut(t))
        }
        place()
        if (s.fadeFrom >= 0 || s.x !== s.target) s.raf = requestAnimationFrame(frameStep)
    }, [place])

    // Start the move to photo "to" (a place on the strip). The counter changes with it.
    const start = React.useCallback((to: number) => {
        const s = v.current
        const c = cfg.current
        const k = mod(to, c.n)
        const flying = s.fadeFrom < 0 && s.x !== s.target
        // A photo that comes in from outside the frame starts its slow zoom again.
        let d = k - s.x
        d -= c.n * Math.round(d / c.n)
        if (Math.abs(d) >= 1) zoomIn(k)
        cancelAnimationFrame(s.raf)
        s.raf = 0
        if (c.paused) {
            s.fadeFrom = -1
            s.x = s.target = to
            place()
        } else if (c.osReduce) {
            s.fadeFrom = mod(s.target, c.n)
            s.fadeP = 0
            s.x = s.target = to
            s.t0 = performance.now()
            place()
            s.raf = requestAnimationFrame(frameStep)
        } else {
            s.fadeFrom = -1
            s.from = s.x
            s.target = to
            s.t0 = performance.now()
            s.dur = c.slide * 1000
            s.out = flying
            s.raf = requestAnimationFrame(frameStep)
        }
        setPhoto(k)
    }, [place, zoomIn, frameStep])

    // Go to the photo asked for, once it (and any photo passed on the way) is loaded and decoded.
    const run = React.useCallback(() => {
        const s = v.current
        const n = cfg.current.n
        const job = ++s.job
        clearTimeout(s.wait)
        if (s.want === s.target) return
        const want = s.want
        const step = want > s.target ? 1 : -1
        const need: HTMLImageElement[] = []
        let missing = false
        for (let i = s.target + step, c = 0; c < n && i !== want + step; i += step, c++) {
            const im = imgEls.current.get(mod(i, n))
            if (!im || !im.complete) missing = true
            else if (im.naturalWidth) need.push(im)
        }
        if (missing) {
            setBump((b) => b + 1) // draws the photo boxes that are still missing
            s.wait = setTimeout(run, 60)
            return
        }
        const go = () => {
            if (job === s.job) start(want)
        }
        Promise.all(need.map((im) => (im.decode ? im.decode().catch(() => {}) : null))).then(go, go)
    }, [start])

    // Another story (or the lightbox opens): the strip starts again on photo p.
    const restart = React.useCallback((p: number) => {
        const s = v.current
        cancelAnimationFrame(s.raf)
        clearTimeout(s.wait)
        s.job++
        s.raf = 0
        s.fadeFrom = -1
        s.x = s.target = s.want = p
        zooms.current = new Map()
    }, [])

    React.useEffect(() => {
        const onOpen = (e: any) => {
            const stories = storiesInOrder()
            if (!stories.length) return
            opener.current = (e.detail?.opener as HTMLElement) || null
            setList(stories)
            const at = Math.max(0, Math.min(stories.length - 1, e.detail?.index || 0))
            setStory(at)
            // "photo" (optional) opens on that photo of the story, e.g. the one clicked in a Story Gallery.
            const p = Math.max(0, Math.min((stories[at].photos.length || 1) - 1, e.detail?.photo || 0))
            restart(p)
            setPhoto(p)
            setGhost(null)
            setTurn((t) => t + 1)
        }
        window.addEventListener("fl-cinema", onOpen)
        return () => window.removeEventListener("fl-cinema", onOpen)
    }, [])

    // Hide the page behind once the curtain is down, so nothing shows through.
    const hidePage = (hide: boolean) => {
        const main = document.getElementById("main")
        if (!main) return
        main.style.visibility = hide ? "hidden" : ""
        if (hide) main.setAttribute("inert", "")
        else main.removeAttribute("inert")
    }

    const close = React.useCallback(() => {
        hidePage(false)
        setShown(false)
        setTimeout(() => {
            setStory(-1)
            opener.current?.focus?.()
        }, reduce ? 0 : 400)
    }, [reduce])

    // "Read the full story" is a Framer Link, so it moves to the page inside the site (no full page load).
    // The lightbox then gets out of the way: page shown again, scroll unlocked, focus on the new page.
    const leave = React.useCallback(() => {
        if (leaving.current) return
        leaving.current = true
        opener.current = null
        hidePage(false)
        setShown(false)
        window.setTimeout(() => {
            setStory(-1)
            const main = document.getElementById("main")
            if (main) {
                if (!main.hasAttribute("tabindex")) main.setAttribute("tabindex", "-1")
                main.style.outline = "none"
                main.focus({ preventScroll: true })
            }
        }, reduce ? 0 : 400)
    }, [reduce])

    React.useEffect(() => {
        if (open) leaving.current = false
    }, [open])

    // It leaves in two cases: a plain click or Enter on the link (see the link below), and when the page
    // it was opened from is gone (the link, the browser Back button, any other move). The second case
    // watches the story previews, not the address: in the Framer preview the address never changes.
    React.useEffect(() => {
        if (!open) return
        const els = list.map((s) => s.el)
        const poll = window.setInterval(() => {
            if (els.length && els.every((el) => !el.isConnected)) leave()
        }, 100)
        return () => window.clearInterval(poll)
    }, [open, list, leave])

    // Step one photo; past the last photo it moves on to the next story (and back).
    // Inside a story the photos slide. Another story fades in over the old one; with only one
    // story the photos keep sliding on, last to first.
    const go = React.useCallback(
        (d: number, user = true) => {
            if (!list.length) return
            const n = list[story]?.photos.length || 1
            const p = mod(v.current.want, n) + d
            if ((p >= n || p < 0) && list.length > 1) {
                const s = mod(story + (p >= n ? 1 : -1), list.length)
                const np = p >= n ? 0 : (list[s]?.photos.length || 1) - 1
                setGhost(reduce ? null : { story, turn, shown: shownNow.current })
                restart(np)
                setStory(s)
                setPhoto(np)
                setTurn((t) => t + 1)
            } else if (n > 1) {
                v.current.want += d
                run()
            }
            if (user) setTick((t) => t + 1)
        },
        [list, story, turn, reduce, run, restart]
    )

    // Autoplay within the story (loops its own photos); any click restarts the timer.
    React.useEffect(() => {
        if (!open || !shown || reduce || !autoplay) return
        const count = list[story]?.photos.length || 1
        if (count < 2) return
        const t = setTimeout(() => {
            v.current.want += 1 // always forward, also from the last photo to the first
            run()
        }, hold * 1000)
        return () => clearTimeout(t)
    }, [open, shown, reduce, story, photo, tick, hold, list, autoplay, run])

    React.useEffect(() => {
        if (!ghost) return
        const t = setTimeout(() => setGhost(null), (reduce ? 0 : fade * 1000) + 60)
        return () => clearTimeout(t)
    }, [ghost, fade, reduce])

    // Photo boxes get their place before every paint (new boxes, a new frame size).
    React.useLayoutEffect(() => {
        if (open) place()
    })
    // The slow zoom of the photo a story opens on.
    React.useEffect(() => {
        if (!open) return
        zoomIn(mod(v.current.target, cfg.current.n))
    }, [open, story, turn, reduce, zoomIn])
    React.useEffect(() => {
        if (!open) return
        return () => restart(0)
    }, [open, restart])

    React.useEffect(() => {
        if (!open) return
        const html = document.documentElement
        const prev = html.style.overflow
        html.style.overflow = "hidden"
        requestAnimationFrame(() => {
            setShown(true)
            closeBtn.current?.focus()
        })
        const hideTimer = setTimeout(() => hidePage(true), reduce ? 0 : 400)
        return () => {
            clearTimeout(hideTimer)
            hidePage(false)
            html.style.overflow = prev
        }
    }, [open, reduce])

    React.useEffect(() => {
        if (!open) return
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") { e.preventDefault(); close() }
            else if (e.key === "ArrowRight") { e.preventDefault(); go(1) }
            else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1) }
            else if (e.key === "Tab" && box.current) {
                const f = Array.from(box.current.querySelectorAll<HTMLElement>("button, a[href]"))
                if (!f.length) return
                const first = f[0], last = f[f.length - 1]
                if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
                else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
                else if (!box.current.contains(document.activeElement)) { e.preventDefault(); first.focus() }
            }
        }
        document.addEventListener("keydown", onKey)
        return () => document.removeEventListener("keydown", onKey)
    }, [open, close, go])

    // Size the photo to the space between the top row and the Previous / Next row (16:9, never overlapping them).
    React.useLayoutEffect(() => {
        const el = stage.current
        if (!open || !el) return
        const fit = () => {
            const small = window.innerWidth < 600
            setPhone(small)
            const cw = el.clientWidth
            const ch = el.clientHeight
            const w = small ? Math.min(cw, 1440) : Math.max(0, Math.min(cw, (ch * 16) / 9, 1440))
            setFrame({ w: Math.floor(w), h: Math.floor((w * 9) / 16) })
        }
        fit()
        const ro = new ResizeObserver(fit)
        ro.observe(el)
        window.addEventListener("resize", fit)
        return () => { ro.disconnect(); window.removeEventListener("resize", fit) }
    }, [open])

    if (RenderTarget.current() === RenderTarget.canvas)
        return <div style={{ width: "100%", height: "100%", border: `1px dashed ${lineColor}`, color: mutedColor, font: "13px var(--fl-text-font, Lato, sans-serif)", display: "flex", alignItems: "center", justifyContent: "center", letterSpacing: "0.15em", textTransform: "uppercase" }}>Story lightbox</div>
    if (!open || typeof document === "undefined") return <div aria-hidden="true" style={{ width: 1, height: 1 }} />

    const cur = list[story]
    const label: React.CSSProperties = { fontFamily: 'var(--fl-text-font, "Lato", sans-serif)', fontSize: 13, fontWeight: 400, letterSpacing: "0.15em", textTransform: "uppercase", lineHeight: 1.4 }
    // Link to the full story page: the Story link set on the preview, or the link around the card.
    // Hidden when the visitor is already on that page (StoryAnchor below; Framer's Link marks such links).
    let storyHref: string | null = null
    try {
        const raw = cur.href || cur.el.closest("a[href]")?.getAttribute("href") || ""
        if (raw) {
            const u = new URL(raw, document.baseURI)
            storyHref = u.pathname + u.search + u.hash
        }
    } catch {}
    const btn: React.CSSProperties = { ...label, background: "none", border: "none", color: textColor, cursor: "pointer", padding: "12px 0", minHeight: 44, minWidth: 44, position: "relative", whiteSpace: "nowrap" }
    // The photo boxes drawn now: the photo on screen, the ones a slide passes, and one more on
    // each side, so the next and the previous photo are loaded before they are asked for.
    const pos = v.current
    const lo = Math.floor(Math.min(pos.x, pos.target, pos.want)) - 1
    const hi = Math.ceil(Math.max(pos.x, pos.target, pos.want)) + 1
    const live: number[] = []
    for (let i = lo; i <= hi && live.length < count; i++) if (live.indexOf(mod(i, count)) < 0) live.push(mod(i, count))
    live.sort((a, b) => a - b)
    shownNow.current = live
    const layers: { key: string; story: number; shown: number[]; live: boolean }[] = []
    if (ghost && ghost.story !== story && list[ghost.story]) layers.push({ key: `${ghost.story}-${ghost.turn}`, story: ghost.story, shown: ghost.shown, live: false })
    layers.push({ key: `${story}-${turn}`, story, shown: live, live: true })

    return createPortal(
        <div
            ref={box}
            role="dialog"
            aria-modal="true"
            aria-label={`${cur.title}, photos`}
            data-lenis-prevent
            onClick={(e) => { if (e.target === e.currentTarget) close() }}
            style={{
                position: "fixed", inset: 0, zIndex: 9999, background: backdrop,
                display: "flex", flexDirection: "column", justifyContent: phone ? "flex-start" : "space-between",
                padding: "clamp(16px, 3vw, 40px)", paddingBottom: `max(clamp(16px, 3vw, 40px), ${bottomSpace ?? 92}px)`, boxSizing: "border-box", gap: 0,
                opacity: shown ? 1 : 0, transition: reduce ? "none" : `opacity 400ms ${CURTAIN}`,
            }}
        >
            <style>{".slb-short{display:none}@media (max-width:600px){.slb-long{display:none}.slb-short{display:inline}}"}</style>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                <span style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap", minWidth: 0 }}>
                    <span style={{ ...label, color: mutedColor, lineHeight: 1.5 }}>{cur.title}</span>
                    {storyHref ? (
                        <Link href={storyHref}>
                            <StoryAnchor
                                href={storyHref}
                                onClick={(e: React.MouseEvent) => {
                                    // New-tab clicks (cmd/ctrl/shift/alt, middle button) keep the lightbox open.
                                    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                                    leave()
                                }}
                                style={{ ...btn, textDecoration: "underline", textUnderlineOffset: 4, display: "inline-flex", alignItems: "center" }}
                            >
                                {storyLabel || "Read the full story"} →
                            </StoryAnchor>
                        </Link>
                    ) : null}
                </span>
                <button ref={closeBtn} type="button" onClick={close} style={btn}>{closeLabel}</button>
            </div>
            <div ref={stage} style={{ flex: phone ? "0 0 auto" : "1 1 auto", display: "flex", alignItems: "center", justifyContent: "center", minHeight: 0, margin: `${gap}px 0`, overflow: "hidden" }}>
                <div
                    ref={frameEl}
                    style={{
                        position: "relative", overflow: "hidden", borderRadius: 4,
                        width: frame.w || "100%", height: frame.h || "auto", aspectRatio: frame.w ? undefined : "16 / 9", flex: "0 0 auto", background: "rgba(128,120,110,0.12)",
                        transform: shown || reduce ? "scale(1)" : "scale(0.97)", transition: reduce ? "none" : `transform 500ms ${EASE}`,
                    }}
                >
                    {layers.map((layer) => (
                        // One layer per story. A new story fades in over the old one; inside a
                        // layer the photo boxes only slide (their transform is set by place()).
                        <div
                            key={layer.key}
                            style={{ position: "absolute", inset: 0, zIndex: layer.live ? 2 : 1, animation: reduce ? "none" : `slbIn ${fade}s ${FADE_EASE} both` }}
                        >
                            {layer.shown.map((k) => {
                                const img = list[layer.story]?.photos[k]
                                if (!img) return null
                                const active = layer.live && k === photo
                                return (
                                    <div
                                        key={k}
                                        ref={layer.live ? (el) => { if (el) slideEls.current.set(k, el); else slideEls.current.delete(k) } : undefined}
                                        data-slb-photo={layer.live ? k : undefined}
                                        style={{ position: "absolute", inset: 0, overflow: "hidden", visibility: "hidden", willChange: "transform" }}
                                    >
                                        <img
                                            ref={layer.live ? (el) => { if (el) imgEls.current.set(k, el); else imgEls.current.delete(k) } : undefined}
                                            src={img.src}
                                            srcSet={img.srcSet}
                                            sizes="(max-width: 1440px) 100vw, 1440px"
                                            alt={active ? img.alt || "" : ""}
                                            aria-hidden={active ? undefined : true}
                                            decoding="async"
                                            draggable={false}
                                            style={{
                                                position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover",
                                                objectPosition: `${(img as any).positionX || "50%"} ${(img as any).positionY || "50%"}`,
                                                userSelect: "none",
                                            }}
                                        />
                                    </div>
                                )
                            })}
                        </div>
                    ))}
                    <style>{"@keyframes slbIn{from{opacity:0}to{opacity:1}}"}</style>
                </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `1px solid ${lineColor}`, paddingTop: 8 }}>
                <button type="button" onClick={() => go(-1)} style={btn} aria-label="Previous photo">← {prevLabel}</button>
                <span style={{ ...label, color: mutedColor, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }} aria-live="polite" aria-label={`Photo ${photo + 1} of ${cur.photos.length}`}>
                    <span className="slb-long">Photo </span>{photo + 1}<span className="slb-long"> of </span><span className="slb-short"> / </span>{cur.photos.length}
                    {list.length > 1 ? <span className="slb-long">{` · Story ${story + 1} of ${list.length}`}</span> : null}
                </span>
                <button type="button" onClick={() => go(1)} style={btn} aria-label="Next photo">{nextLabel} →</button>
            </div>
        </div>,
        document.body
    )
}

CinemaLightbox.defaultProps = {
    backdrop: "rgba(0,0,0,0.96)", textColor: "#F2EEE7", mutedColor: "rgba(242,238,231,0.6)", lineColor: "rgba(242,238,231,0.14)",
    closeLabel: "Close", prevLabel: "Previous", nextLabel: "Next", storyLabel: "Read the full story", bottomSpace: 92, hold: 4.5, fade: 1.2, slide: 0.85, zoom: 1.05, gap: 24, autoplay: false,
}

addPropertyControls(CinemaLightbox, {
    backdrop: { type: ControlType.Color, title: "Backdrop", defaultValue: "rgba(0,0,0,0.96)" },
    textColor: { type: ControlType.Color, title: "Text", defaultValue: "#F2EEE7" },
    mutedColor: { type: ControlType.Color, title: "Muted", defaultValue: "rgba(242,238,231,0.6)" },
    lineColor: { type: ControlType.Color, title: "Line", defaultValue: "rgba(242,238,231,0.14)" },
    closeLabel: { type: ControlType.String, title: "Close", defaultValue: "Close" },
    prevLabel: { type: ControlType.String, title: "Previous", defaultValue: "Previous" },
    nextLabel: { type: ControlType.String, title: "Next", defaultValue: "Next" },
    storyLabel: { type: ControlType.String, title: "Story link", defaultValue: "Read the full story" },
    autoplay: { type: ControlType.Boolean, title: "Autoplay", defaultValue: false, description: "Off: visitors step through photos themselves." },
    hold: { type: ControlType.Number, title: "Hold", min: 2, max: 12, step: 0.5, unit: "s", defaultValue: 4.5 },
    slide: { type: ControlType.Number, title: "Slide", min: 0.4, max: 1.6, step: 0.05, unit: "s", defaultValue: 0.85, description: "How long a photo takes to slide to the next one of the same story." },
    fade: { type: ControlType.Number, title: "Fade", min: 0.3, max: 3, step: 0.1, unit: "s", defaultValue: 1.2, description: "The crossfade when the lightbox moves on to another story." },
    zoom: { type: ControlType.Number, title: "Zoom", min: 1, max: 1.15, step: 0.01, defaultValue: 1.05 },
    gap: { type: ControlType.Number, title: "Photo gap", min: 0, max: 64, step: 4, unit: "px", defaultValue: 24, description: "Space above and below the photo." },
    bottomSpace: { type: ControlType.Number, title: "Bottom space", min: 0, max: 120, step: 4, defaultValue: 92, description: "Keeps Previous / Next clear of the Framer badge on free plans." },
})
