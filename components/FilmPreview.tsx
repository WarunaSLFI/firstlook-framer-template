import * as React from "react"
import type { ComponentType } from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

/**
 * Film Preview: sits on top of a film still.
 * - Hover (mouse only): plays a short muted loop, other cards in the same group dim.
 * - A small "Watch · 0:08" tag follows the pointer (the real length of the linked film file).
 * - Click opens the Cinema lightbox (add one Cinema Lightbox to the page or layout).
 * Off for touch screens and reduced motion: the still stays, a tap still opens the film.
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */

type Film = { id: string; title: string; url: string; el: HTMLElement }

declare global {
    interface Window {
        __flFilms?: Map<string, Film>
        __flPreviews?: Set<HTMLElement>
    }
}

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)"

// Real length of the linked film file, read from its metadata (not the CMS runtime).
const lengthCache = new Map<string, Promise<number>>()
export function fmtLength(sec: number) {
    if (!isFinite(sec) || sec <= 0) return ""
    const s = Math.round(sec)
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`
}
export function filmLength(url: string): Promise<number> {
    if (!url || /vimeo\.com|youtu\.?be/.test(url)) return Promise.resolve(0)
    if (!lengthCache.has(url))
        lengthCache.set(
            url,
            new Promise((resolve) => {
                const v = document.createElement("video")
                v.preload = "metadata"
                v.muted = true
                v.onloadedmetadata = () => resolve(v.duration || 0)
                v.onerror = () => resolve(0)
                v.src = url
            })
        )
    return lengthCache.get(url)!
}

export function filmsInOrder(): Film[] {
    const all = Array.from((window.__flFilms || new Map()).values()).filter(
        (f) => f.url && f.el.isConnected && f.el.getClientRects().length > 0
    )
    all.sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
    const seen = new Set<string>()
    return all.filter((f) => (seen.has(f.title + f.url) ? false : (seen.add(f.title + f.url), true)))
}

export function openCinemaFor(el: HTMLElement | null) {
    if (!el) return false
    const list = filmsInOrder()
    const i = list.findIndex((f) => f.el === el)
    if (i < 0) return false
    window.dispatchEvent(new CustomEvent("fl-cinema", { detail: { index: i, opener: document.activeElement } }))
    return true
}

// The card to dim: climb from the preview until the parent also holds another preview of the same group.
function cardOf(el: HTMLElement, group: string) {
    const others = Array.from(document.querySelectorAll<HTMLElement>(`[data-fl-group="${group}"]`)).filter((o) => o !== el)
    let node: HTMLElement = el
    while (node.parentElement && !others.some((o) => node.parentElement!.contains(o)) && node.parentElement !== document.body)
        node = node.parentElement
    return node
}

export default function FilmPreview(props) {
    const { video, poster, title, filmUrl, label, group, dim, fade, tagColor, tagFill, tagLine, openOnClick, style } = props
    const [length, setLength] = React.useState("")
    const ref = React.useRef<HTMLDivElement>(null)
    const vid = React.useRef<HTMLVideoElement>(null)
    const tag = React.useRef<HTMLDivElement>(null)
    const id = React.useId()
    const [on, setOn] = React.useState(false)
    const [canHover, setCanHover] = React.useState(false)
    const isCanvas = RenderTarget.current() === RenderTarget.canvas

    React.useEffect(() => {
        const ok =
            window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
            !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        setCanHover(ok)
    }, [])

    // Register for the lightbox (Prev / Film 1 of 6 / Next).
    React.useEffect(() => {
        const el = ref.current
        if (!el || isCanvas) return
        window.__flFilms = window.__flFilms || new Map()
        if (filmUrl) window.__flFilms.set(id, { id, title: title || "", url: filmUrl, el })
        return () => {
            window.__flFilms?.delete(id)
        }
    }, [id, title, filmUrl, isCanvas])

    const setDim = (active: boolean) => {
        const el = ref.current
        if (!el || !group) return
        const mine = cardOf(el, group)
        document.querySelectorAll<HTMLElement>(`[data-fl-group="${group}"]`).forEach((o) => {
            if (o === el) return
            const card = cardOf(o, group)
            if (card === mine || card.contains(mine)) return
            // Dim the card's children, so Framer's own appear opacity on the card is left alone.
            Array.from(card.children).forEach((c) => {
                const h = c as HTMLElement
                h.style.transition = `opacity ${fade}ms ${EASE}`
                h.style.opacity = active ? String(dim) : ""
            })
        })
    }

    const enter = () => {
        if (!canHover) return
        setOn(true)
        if (filmUrl && !length) filmLength(filmUrl).then((d) => setLength(fmtLength(d)))
        setDim(true)
        const v = vid.current
        if (v) {
            v.currentTime = 0
            v.play().catch(() => {})
        }
    }
    const leave = () => {
        setOn(false)
        setDim(false)
        vid.current?.pause()
    }
    const move = (e: React.MouseEvent) => {
        const t = tag.current
        const el = ref.current
        if (!t || !el) return
        const r = el.getBoundingClientRect()
        t.style.transform = `translate3d(${e.clientX - r.left + 14}px, ${e.clientY - r.top + 18}px, 0)`
    }
    const click = (e: React.MouseEvent) => {
        if (!openOnClick || !filmUrl) return
        if (openCinemaFor(ref.current)) {
            e.preventDefault()
            e.stopPropagation()
        }
    }

    // Listen on the parent frame, so text or shades layered above the preview still trigger it.
    const handlers = React.useRef({ enter, leave, move, click })
    handlers.current = { enter, leave, move, click }
    React.useEffect(() => {
        // Framer wraps code components in a "-container" div; listen on the frame around it.
        let host = ref.current?.parentElement || null
        if (host && /-container/.test(String(host.className)) && host.parentElement) host = host.parentElement
        if (!host || isCanvas) return
        const en = () => handlers.current.enter()
        const lv = () => handlers.current.leave()
        const mv = (e: MouseEvent) => handlers.current.move(e as any)
        const ck = (e: MouseEvent) => handlers.current.click(e as any)
        host.addEventListener("click", ck)
        host.addEventListener("mouseenter", en)
        host.addEventListener("mouseleave", lv)
        host.addEventListener("mousemove", mv)
        return () => {
            host.removeEventListener("click", ck)
            host.removeEventListener("mouseenter", en)
            host.removeEventListener("mouseleave", lv)
            host.removeEventListener("mousemove", mv)
        }
    }, [isCanvas])

    const tagText = length ? `${label} · ${length}` : label
    return (
        <div
            ref={ref}
            data-fl-film={filmUrl ? "1" : undefined}
            data-fl-group={group || undefined}
            role={openOnClick && filmUrl ? "button" : undefined}
            tabIndex={openOnClick && filmUrl ? 0 : undefined}
            aria-label={openOnClick && filmUrl ? `Watch ${title || "the film"}` : undefined}
            onKeyDown={(e) => {
                if ((e.key === "Enter" || e.key === " ") && openOnClick && filmUrl && openCinemaFor(ref.current)) e.preventDefault()
            }}
            style={{
                ...style,
                position: "relative",
                width: "100%",
                height: "100%",
                overflow: "hidden",
                cursor: canHover && label ? "none" : openOnClick && filmUrl ? "pointer" : "default",
                outlineOffset: -2,
            }}
        >
            {video && (canHover || isCanvas) ? (
                <video
                    ref={vid}
                    src={video}
                    poster={poster?.src || poster}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-hidden="true"
                    style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        opacity: on ? 1 : 0,
                        transition: `opacity ${fade}ms ${EASE}`,
                        pointerEvents: "none",
                    }}
                />
            ) : null}
            {label && canHover ? (
                <div
                    ref={tag}
                    aria-hidden="true"
                    style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        pointerEvents: "none",
                        padding: "9px 12px",
                        borderRadius: 4,
                        background: tagFill,
                        border: `1px solid ${tagLine}`,
                        backdropFilter: "blur(8px)",
                        WebkitBackdropFilter: "blur(8px)",
                        color: tagColor,
                        fontFamily: '"Instrument Sans", "Instrument Sans Placeholder", sans-serif',
                        fontSize: 12,
                        lineHeight: 1,
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        whiteSpace: "nowrap",
                        fontVariantNumeric: "tabular-nums",
                        opacity: on ? 1 : 0,
                        transition: `opacity 250ms ${EASE}`,
                        willChange: "transform",
                    }}
                >
                    {tagText}
                </div>
            ) : null}
        </div>
    )
}

FilmPreview.defaultProps = {
    label: "Watch",
    group: "films",
    dim: 0.5,
    fade: 380,
    openOnClick: true,
    tagColor: "#F2EEE7",
    tagFill: "rgba(14,14,13,0.35)",
    tagLine: "rgba(242,238,231,0.28)",
}

addPropertyControls(FilmPreview, {
    video: { type: ControlType.File, title: "Preview video", allowedFileTypes: ["mp4", "webm", "mov"], description: "Muted 4–6s loop." },
    poster: { type: ControlType.ResponsiveImage, title: "Poster" },
    title: { type: ControlType.String, title: "Title" },
    filmUrl: { type: ControlType.Link, title: "Film URL", description: "Vimeo, YouTube or an MP4 link. Opens in the Cinema lightbox." },
    openOnClick: { type: ControlType.Boolean, title: "Open film", defaultValue: true },
    label: { type: ControlType.String, title: "Cursor label", defaultValue: "Watch" },
    group: { type: ControlType.String, title: "Dim group", defaultValue: "films", description: "Cards with the same group dim each other." },
    dim: { type: ControlType.Number, title: "Dim to", min: 0.2, max: 1, step: 0.05, defaultValue: 0.5 },
    fade: { type: ControlType.Number, title: "Fade (ms)", min: 150, max: 800, step: 10, defaultValue: 380 },
    tagColor: { type: ControlType.Color, title: "Tag text", defaultValue: "#F2EEE7" },
    tagFill: { type: ControlType.Color, title: "Tag fill", defaultValue: "rgba(14,14,13,0.35)" },
    tagLine: { type: ControlType.Color, title: "Tag line", defaultValue: "rgba(242,238,231,0.28)" },
})

// Put on a "Watch the film" link inside a card: opens the card's film in the Cinema lightbox.
export function openCinema(Component: any): ComponentType<any> {
    return (props: any) => {
        const onClick = (e) => {
            let node = (e.currentTarget as HTMLElement).parentElement
            let target: HTMLElement | null = null
            while (node && node !== document.body) {
                target = node.querySelector<HTMLElement>("[data-fl-film]")
                if (target) break
                node = node.parentElement
            }
            if (target && openCinemaFor(target)) {
                e.preventDefault()
                e.stopPropagation()
            }
        }
        return <Component {...props} onClickCapture={onClick} />
    }
}
