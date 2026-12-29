import * as React from "react"
import { createPortal } from "react-dom"
import { addPropertyControls, ControlType, RenderTarget, Link } from "framer"

/**
 * Story Lightbox: one per page (or on the layout). Story Previews open it.
 * A calm photo slideshow: the story's photos crossfade with a slow zoom.
 * Previous / Next step through the photos and on into the next story.
 * Esc closes, arrow keys step, focus stays inside, smooth scroll pauses (aria-modal).
 * Manual by default (Autoplay off). Reduced motion: no autoplay, no zoom, photos change without a fade.
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */

type Img = { src?: string; srcSet?: string; alt?: string }
type Story = { id: string; title: string; photos: Img[]; el: HTMLElement; href?: string; trigger?: boolean }
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)"
const CURTAIN = "cubic-bezier(0.76, 0, 0.24, 1)"
const FADE_EASE = "cubic-bezier(0.45, 0, 0.55, 1)"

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

export default function CinemaLightbox({ backdrop, textColor, mutedColor, lineColor, closeLabel, prevLabel, nextLabel, storyLabel, bottomSpace, hold, fade, zoom, gap, autoplay }) {
    const [list, setList] = React.useState<Story[]>([])
    const [story, setStory] = React.useState(-1)
    const [photo, setPhoto] = React.useState(0)
    const [prevKey, setPrevKey] = React.useState<string | null>(null)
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
    const reduce = paused || (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    const leaving = React.useRef(false)
    const open = story >= 0

    React.useEffect(() => {
        const onOpen = (e: any) => {
            const stories = storiesInOrder()
            if (!stories.length) return
            opener.current = (e.detail?.opener as HTMLElement) || null
            setList(stories)
            const at = Math.max(0, Math.min(stories.length - 1, e.detail?.index || 0))
            setStory(at)
            // "photo" (optional) opens on that photo of the story, e.g. the one clicked in a Story Gallery.
            setPhoto(Math.max(0, Math.min((stories[at].photos.length || 1) - 1, e.detail?.photo || 0)))
            setPrevKey(null)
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
    const go = React.useCallback(
        (d: number, user = true) => {
            if (!list.length) return
            let s = story
            let p = photo + d
            const count = list[s]?.photos.length || 1
            if (p >= count) {
                s = (s + 1) % list.length
                p = 0
            } else if (p < 0) {
                s = (s - 1 + list.length) % list.length
                p = (list[s]?.photos.length || 1) - 1
            }
            setPrevKey(`${story}-${photo}`)
            setStory(s)
            setPhoto(p)
            if (user) setTick((t) => t + 1)
        },
        [list, story, photo]
    )

    // Autoplay within the story (loops its own photos); any click restarts the timer.
    React.useEffect(() => {
        if (!open || !shown || reduce || !autoplay) return
        const count = list[story]?.photos.length || 1
        if (count < 2) return
        const t = setTimeout(() => {
            setPrevKey(`${story}-${photo}`)
            setPhoto((p) => (p + 1) % count)
        }, hold * 1000)
        return () => clearTimeout(t)
    }, [open, shown, reduce, story, photo, tick, hold, list, autoplay])

    React.useEffect(() => {
        if (!prevKey) return
        const t = setTimeout(() => setPrevKey(null), (reduce ? 0 : fade * 1000) + 60)
        return () => clearTimeout(t)
    }, [prevKey, fade, reduce])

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

    // Warm the next photo so the crossfade never shows a blank frame.
    React.useEffect(() => {
        if (!open) return
        const s = list[story]
        if (!s) return
        const nxt = s.photos[(photo + 1) % s.photos.length]
        if (nxt?.src) {
            const im = new Image()
            if (nxt.srcSet) { im.srcset = nxt.srcSet; im.sizes = "100vw" }
            im.src = nxt.src
        }
    }, [open, story, photo, list])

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
    const slides: { key: string; img: Img; active: boolean }[] = []
    if (prevKey) {
        const [ps, pp] = prevKey.split("-").map(Number)
        const img = list[ps]?.photos[pp]
        if (img) slides.push({ key: prevKey, img, active: false })
    }
    slides.push({ key: `${story}-${photo}`, img: cur.photos[photo], active: true })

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
            <style>{"@keyframes slbKb{from{transform:scale(1)}to{transform:scale(var(--slb-z))}}.slb-short{display:none}@media (max-width:600px){.slb-long{display:none}.slb-short{display:inline}}"}</style>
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
                    style={{
                        position: "relative", overflow: "hidden", borderRadius: 4,
                        width: frame.w || "100%", height: frame.h || "auto", aspectRatio: frame.w ? undefined : "16 / 9", flex: "0 0 auto", background: "rgba(128,120,110,0.12)",
                        transform: shown || reduce ? "scale(1)" : "scale(0.97)", transition: reduce ? "none" : `transform 500ms ${EASE}`,
                    }}
                >
                    {slides.map((s) => (
                        <img
                            key={s.key}
                            src={s.img.src}
                            srcSet={s.img.srcSet}
                            sizes="(max-width: 1440px) 100vw, 1440px"
                            alt={s.active ? s.img.alt || "" : ""}
                            aria-hidden={s.active ? undefined : true}
                            decoding="async"
                            draggable={false}
                            style={
                                {
                                    position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover",
                                    objectPosition: `${(s.img as any).positionX || "50%"} ${(s.img as any).positionY || "50%"}`,
                                    zIndex: s.active ? 2 : 1,
                                    animation: reduce ? "none" : `slbIn ${fade}s ${FADE_EASE} both, slbKb ${hold + fade * 2}s linear forwards`,
                                    "--slb-z": String(zoom),
                                    userSelect: "none",
                                } as React.CSSProperties
                            }
                        />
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
    closeLabel: "Close", prevLabel: "Previous", nextLabel: "Next", storyLabel: "Read the full story", bottomSpace: 92, hold: 4.5, fade: 1.2, zoom: 1.05, gap: 24, autoplay: false,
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
    fade: { type: ControlType.Number, title: "Fade", min: 0.3, max: 3, step: 0.1, unit: "s", defaultValue: 1.2 },
    zoom: { type: ControlType.Number, title: "Zoom", min: 1, max: 1.15, step: 0.01, defaultValue: 1.05 },
    gap: { type: ControlType.Number, title: "Photo gap", min: 0, max: 64, step: 4, unit: "px", defaultValue: 24, description: "Space above and below the photo." },
    bottomSpace: { type: ControlType.Number, title: "Bottom space", min: 0, max: 120, step: 4, defaultValue: 92, description: "Keeps Previous / Next clear of the Framer badge on free plans." },
})
