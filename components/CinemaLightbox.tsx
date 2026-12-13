import * as React from "react"
import { createPortal } from "react-dom"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

/**
 * Cinema Lightbox: one per page (or on the layout). Film Preview opens it.
 * 96% black, Previous / Film 1 of 6 / Next, Esc and arrow keys, focus stays inside,
 * smooth scroll pauses while it is open (aria-modal).
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */

type Film = { id: string; title: string; url: string; el: HTMLElement }
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)"
const CURTAIN = "cubic-bezier(0.76, 0, 0.24, 1)"

function filmsInOrder(): Film[] {
    const all = Array.from(((window as any).__flFilms || new Map()).values() as Iterable<Film>).filter(
        (f) => f.url && f.el.isConnected && f.el.getClientRects().length > 0
    )
    all.sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
    const seen = new Set<string>()
    return all.filter((f) => (seen.has(f.title + f.url) ? false : (seen.add(f.title + f.url), true)))
}

function embed(url: string) {
    const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/)
    if (vimeo) return { kind: "iframe", src: `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1&dnt=1&title=0&byline=0&portrait=0` }
    const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{6,})/)
    if (yt) return { kind: "iframe", src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0` }
    return { kind: "video", src: url }
}

export default function CinemaLightbox({ backdrop, textColor, mutedColor, lineColor, closeLabel, prevLabel, nextLabel, bottomSpace, lengthLabel }) {
    const [length, setLength] = React.useState(0)
    const [list, setList] = React.useState<Film[]>([])
    const [index, setIndex] = React.useState(-1)
    const [shown, setShown] = React.useState(false)
    const opener = React.useRef<HTMLElement | null>(null)
    const box = React.useRef<HTMLDivElement>(null)
    const closeBtn = React.useRef<HTMLButtonElement>(null)
    const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const open = index >= 0

    React.useEffect(() => {
        const onOpen = (e: any) => {
            const films = filmsInOrder()
            if (!films.length) return
            opener.current = (e.detail?.opener as HTMLElement) || null
            setList(films)
            setIndex(Math.max(0, Math.min(films.length - 1, e.detail?.index || 0)))
        }
        window.addEventListener("fl-cinema", onOpen)
        return () => window.removeEventListener("fl-cinema", onOpen)
    }, [])

    // Hide the page behind (header, nav, CTA) once the curtain is down, so nothing shows through the 96% black.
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
            setIndex(-1)
            opener.current?.focus?.()
        }, reduce ? 0 : 400)
    }, [reduce])
    React.useEffect(() => setLength(0), [index])
    const go = React.useCallback((d: number) => setIndex((i) => (list.length ? (i + d + list.length) % list.length : i)), [list.length])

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
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") { e.preventDefault(); close() }
            else if (e.key === "ArrowRight") { e.preventDefault(); go(1) }
            else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1) }
            else if (e.key === "Tab" && box.current) {
                const f = Array.from(box.current.querySelectorAll<HTMLElement>("button, iframe, video[controls], a[href]"))
                if (!f.length) return
                const first = f[0], last = f[f.length - 1]
                if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
                else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
                else if (!box.current.contains(document.activeElement)) { e.preventDefault(); first.focus() }
            }
        }
        document.addEventListener("keydown", onKey)
        return () => {
            document.removeEventListener("keydown", onKey)
            clearTimeout(hideTimer)
            hidePage(false)
            html.style.overflow = prev
        }
    }, [open, close, go, reduce])

    if (RenderTarget.current() === RenderTarget.canvas)
        return <div style={{ width: "100%", height: "100%", border: `1px dashed ${lineColor}`, color: mutedColor, font: "12px Instrument Sans, sans-serif", display: "flex", alignItems: "center", justifyContent: "center", letterSpacing: "0.15em", textTransform: "uppercase" }}>Cinema lightbox</div>
    if (!open || typeof document === "undefined") return <div aria-hidden="true" style={{ width: 1, height: 1 }} />

    const film = list[index]
    const fmt = (sec: number) => { const s = Math.round(sec); return s > 0 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}` : "" }
    const lengthText = [lengthLabel, fmt(length)].filter(Boolean).join(" · ")
    const src = embed(film.url)
    const label: React.CSSProperties = { fontFamily: '"Instrument Sans", "Instrument Sans Placeholder", sans-serif', fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase", lineHeight: 1 }
    const btn: React.CSSProperties = { ...label, background: "none", border: "none", color: textColor, cursor: "pointer", padding: "12px 0", position: "relative" }

    return createPortal(
        <div
            ref={box}
            role="dialog"
            aria-modal="true"
            aria-label={`${film.title} film`}
            data-lenis-prevent
            onClick={(e) => { if (e.target === e.currentTarget) close() }}
            style={{
                position: "fixed", inset: 0, zIndex: 9999, background: backdrop,
                display: "flex", flexDirection: "column", justifyContent: "space-between",
                padding: "clamp(16px, 3vw, 40px)", paddingBottom: `max(clamp(16px, 3vw, 40px), ${bottomSpace ?? 92}px)`, boxSizing: "border-box", gap: 20,
                opacity: shown ? 1 : 0, transition: reduce ? "none" : `opacity 400ms ${CURTAIN}`,
            }}
        >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                <span style={{ ...label, color: mutedColor, lineHeight: 1.5 }}>{film.title}{lengthText ? ` · ${lengthText}` : ""}</span>
                <button ref={closeBtn} type="button" onClick={close} style={btn}>{closeLabel}</button>
            </div>
            <div style={{ flex: "1 1 auto", display: "flex", alignItems: "center", justifyContent: "center", minHeight: 0 }}>
                <div
                    key={film.id}
                    style={{
                        width: "min(100%, calc((100vh - 200px) * 16 / 9), 1440px)", aspectRatio: "16 / 9", background: "#000",
                        transform: shown || reduce ? "scale(1)" : "scale(0.97)", transition: reduce ? "none" : `transform 500ms ${EASE}`,
                    }}
                >
                    {src.kind === "iframe" ? (
                        <iframe src={src.src} title={film.title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen style={{ width: "100%", height: "100%", border: 0, display: "block" }} />
                    ) : (
                        <video src={src.src} controls autoPlay playsInline onLoadedMetadata={(e) => setLength(e.currentTarget.duration || 0)} style={{ width: "100%", height: "100%", display: "block", background: "#000" }} />
                    )}
                </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `1px solid ${lineColor}`, paddingTop: 8 }}>
                <button type="button" onClick={() => go(-1)} style={btn} aria-label="Previous film">← {prevLabel}</button>
                <span style={{ ...label, color: mutedColor, fontVariantNumeric: "tabular-nums" }} aria-live="polite">Film {index + 1} of {list.length}</span>
                <button type="button" onClick={() => go(1)} style={btn} aria-label="Next film">{nextLabel} →</button>
            </div>
        </div>,
        document.body
    )
}

CinemaLightbox.defaultProps = {
    backdrop: "rgba(0,0,0,0.96)", textColor: "#F2EEE7", mutedColor: "rgba(242,238,231,0.6)", lineColor: "rgba(242,238,231,0.14)",
    closeLabel: "Close", prevLabel: "Previous", nextLabel: "Next", bottomSpace: 92, lengthLabel: "Film preview",
}

addPropertyControls(CinemaLightbox, {
    backdrop: { type: ControlType.Color, title: "Backdrop", defaultValue: "rgba(0,0,0,0.96)" },
    textColor: { type: ControlType.Color, title: "Text", defaultValue: "#F2EEE7" },
    mutedColor: { type: ControlType.Color, title: "Muted", defaultValue: "rgba(242,238,231,0.6)" },
    lineColor: { type: ControlType.Color, title: "Line", defaultValue: "rgba(242,238,231,0.14)" },
    closeLabel: { type: ControlType.String, title: "Close", defaultValue: "Close" },
    prevLabel: { type: ControlType.String, title: "Previous", defaultValue: "Previous" },
    nextLabel: { type: ControlType.String, title: "Next", defaultValue: "Next" },
    lengthLabel: { type: ControlType.String, title: "Length label", defaultValue: "Film preview", description: "Shown before the clip's real length, e.g. Film preview · 0:08. Use \"Full film\" when you link full films." },
    bottomSpace: { type: ControlType.Number, title: "Bottom space", min: 0, max: 120, step: 4, defaultValue: 92, description: "Keeps Previous / Next clear of the Framer badge on free plans." },
})
