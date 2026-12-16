import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

// Film Player: optional, click-to-load player for a film page.
// - Film URL (Vimeo / YouTube): nothing is requested until the visitor clicks "Watch film".
//   Uses youtube-nocookie.com and Vimeo's dnt=1 (do-not-track).
// - Clip (an MP4 from the CMS), used when there is no Film URL: "Play sample clip" swaps the poster for a
//   plain video player with normal controls, sound off to start. The button shows the clip's
//   length ("Play sample clip · 0:07"), read from the first 8 KB of the file once the player is
//   near the screen (or typed in Clip length). The clip itself only downloads on the click.
//   Phones use the Phone clip if there is one. The player always plays on click, also with
//   reduced motion or Pause motion (those only stop the automatic previews elsewhere).
// Neither = renders nothing (the photo story stays on its own).

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function FilmEmbed(props) {
    const { url, runtime, poster, title, label, clip, phoneClip, clipLabel, clipLength, maxSize, sidePadding, topSpace, bottomSpace, textColor, fill, lineColor } = props
    const [playing, setPlaying] = React.useState(false)
    const src = React.useMemo(() => toEmbed(url), [url])
    const onCanvas = RenderTarget.current() === RenderTarget.canvas
    const [narrow, setNarrow] = React.useState(false)
    React.useEffect(() => {
        const mq = window.matchMedia("(max-width: 809px)")
        const on = () => setNarrow(mq.matches)
        on()
        mq.addEventListener("change", on)
        return () => mq.removeEventListener("change", on)
    }, [])
    const clipSrc = src ? "" : (narrow && phoneClip) || clip || ""
    const vid = React.useRef<HTMLVideoElement>(null)
    React.useEffect(() => {
        const v = vid.current
        if (!playing || !v) return
        v.muted = true
        v.play()?.catch(() => {})
        v.focus({ preventScroll: true })
    }, [playing])

    // Clip length for the button: typed in, or read from the clip's header once near the screen.
    const box = React.useRef<HTMLDivElement>(null)
    const [secs, setSecs] = React.useState(0)
    React.useEffect(() => {
        const el = box.current
        if (!clipSrc || clipLength || !el || typeof IntersectionObserver === "undefined") return
        let done = false
        const io = new IntersectionObserver((e) => {
            if (done || !e.some((x) => x.isIntersecting)) return
            done = true
            io.disconnect()
            clipSeconds(clipSrc).then((s) => s > 0 && setSecs(s))
        }, { rootMargin: "400px" })
        const start = () => io.observe(el)
        if (document.readyState === "complete") start()
        else window.addEventListener("load", start, { once: true })
        return () => {
            io.disconnect()
            window.removeEventListener("load", start)
        }
    }, [clipSrc, clipLength])
    const length = clipLength || (secs ? clock(secs) : "")

    if (!src && !clipSrc) {
        if (!onCanvas) return null
        return (
            <div style={wrap(sidePadding, topSpace, bottomSpace)}>
                <div style={{ ...frame(maxSize), display: "flex", alignItems: "center", justifyContent: "center", border: `1px dashed ${lineColor}`, color: textColor, font: "500 12px/1.5 'Instrument Sans', sans-serif", letterSpacing: "0.15em", textTransform: "uppercase", textAlign: "center", padding: 24, boxSizing: "border-box", aspectRatio: "auto", minHeight: 96 }}>
                    {url ? "Film URL not recognised. Paste a Vimeo or YouTube link." : "Film player: hidden until this film has a Film URL or a Clip in the CMS"}
                </div>
            </div>
        )
    }

    const button = clipSrc ? clipLabel + (length ? ` · ${length}` : "") : label + (runtime ? ` · ${runtime}` : "")
    return (
        <div ref={box} style={wrap(sidePadding, topSpace, bottomSpace)}>
            <div style={{ ...frame(maxSize), position: "relative", overflow: "hidden", borderRadius: 4, background: "#0E0E0D" }}>
                {playing && clipSrc ? (
                    <video
                        ref={vid}
                        src={clipSrc}
                        poster={poster?.src}
                        controls
                        muted
                        autoPlay
                        playsInline
                        preload="auto"
                        aria-label={title ? `${title}, wedding film` : "Wedding film"}
                        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", background: "#0E0E0D", outline: "none" }}
                    />
                ) : playing ? (
                    <iframe
                        src={src}
                        title={title ? `${title}, wedding film` : "Wedding film"}
                        allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                        allowFullScreen
                        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
                    />
                ) : (
                    <button
                        type="button"
                        onClick={() => setPlaying(true)}
                        aria-label={`${button}${title ? `: ${title}` : ""}`}
                        className="fe-btn"
                        style={{ all: "unset", cursor: "pointer", position: "absolute", inset: 0, display: "block" }}
                    >
                        {poster?.src && (
                            <img src={poster.src} srcSet={poster.srcSet} sizes={`min(100vw, ${maxSize}px)`} alt="" decoding="async"
                                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
                        )}
                        <span style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(14,14,13,0.05), rgba(14,14,13,0.45))" }} />
                        <span className="fe-pill" style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", display: "inline-flex", alignItems: "center", gap: 12, padding: "14px 22px", minHeight: 44, boxSizing: "border-box", borderRadius: 4, background: fill, color: textColor, font: "500 12px/1 'Instrument Sans', sans-serif", letterSpacing: "0.15em", textTransform: "uppercase", whiteSpace: "nowrap", backdropFilter: "blur(8px)" }}>
                            <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true"><path d="M0 0l10 6-10 6z" fill="currentColor" /></svg>
                            {button}
                        </span>
                    </button>
                )}
            </div>
            <style>{`.fe-btn:focus-visible .fe-pill{outline:2px solid ${textColor};outline-offset:3px}`}</style>
        </div>
    )
}

const wrap = (side, top, bottom) => ({ width: "100%", padding: `${top}px ${side}px ${bottom}px`, boxSizing: "border-box" as const, display: "flex", justifyContent: "center" })
const frame = (max) => ({ width: "100%", maxWidth: max, aspectRatio: "16 / 9" })

// Seconds of an MP4, from its mvhd box. Reads at most the first 8 KB (a range request; the
// stream is cancelled after 8 KB if the server ignores the range). 0 when unknown.
async function clipSeconds(url: string) {
    try {
        const ctl = new AbortController()
        const r = await fetch(url, { headers: { Range: "bytes=0-8191" }, signal: ctl.signal })
        if (!r.ok || !r.body) return 0
        const reader = r.body.getReader()
        const parts: Uint8Array[] = []
        let n = 0
        while (n < 8192) {
            const { done, value } = await reader.read()
            if (done || !value) break
            parts.push(value)
            n += value.length
        }
        ctl.abort()
        const b = new Uint8Array(n)
        let o = 0
        for (const p of parts) (b.set(p, o), (o += p.length))
        const dv = new DataView(b.buffer)
        for (let i = 4; i < b.length - 36; i++) {
            if (b[i] !== 0x6d || b[i + 1] !== 0x76 || b[i + 2] !== 0x68 || b[i + 3] !== 0x64) continue // "mvhd"
            if (b[i + 4] === 1) {
                const ts = dv.getUint32(i + 24)
                return ts ? (dv.getUint32(i + 28) * 2 ** 32 + dv.getUint32(i + 32)) / ts : 0
            }
            const ts = dv.getUint32(i + 16)
            return ts ? dv.getUint32(i + 20) / ts : 0
        }
    } catch (e) {}
    return 0
}

const clock = (s: number) => {
    const t = Math.round(s)
    return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`
}

function toEmbed(raw) {
    const u = (raw || "").trim()
    if (!u) return null
    let m = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/i)
    if (m) return `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0&modestbranding=1&playsinline=1`
    m = u.match(/vimeo\.com\/(?:.*\/)?(?:video\/)?(\d+)(?:\/([\da-f]+))?(?:.*[?&]h=([\da-f]+))?/i)
    if (m) {
        const hash = m[2] || m[3]
        return `https://player.vimeo.com/video/${m[1]}?dnt=1&autoplay=1&title=0&byline=0&portrait=0${hash ? `&h=${hash}` : ""}`
    }
    return null
}

FilmEmbed.displayName = "Film Player"
FilmEmbed.defaultProps = {
    url: "", runtime: "", title: "", label: "Watch film", clipLabel: "Play sample clip", clipLength: "", maxSize: 1104, sidePadding: 48, topSpace: 0, bottomSpace: 48,
    textColor: "#F2EEE7", fill: "rgba(14,14,13,0.68)", lineColor: "rgba(36,32,28,0.22)",
}

addPropertyControls(FilmEmbed, {
    url: { type: ControlType.String, title: "Film URL", placeholder: "https://vimeo.com/… or YouTube link", description: "Leave empty to hide the player." },
    runtime: { type: ControlType.String, title: "Runtime", placeholder: "12:48" },
    poster: { type: ControlType.ResponsiveImage, title: "Poster" },
    title: { type: ControlType.String, title: "Film title" },
    label: { type: ControlType.String, title: "Button", defaultValue: "Watch film" },
    clip: { type: ControlType.File, title: "Clip", allowedFileTypes: ["mp4", "webm", "mov"], description: "Optional MP4 played on the page when there is no Film URL. Starts muted, with normal controls." },
    phoneClip: { type: ControlType.File, title: "Phone clip", allowedFileTypes: ["mp4", "webm", "mov"], description: "Optional lighter clip for phones. Empty: phones use the Clip.", hidden: (p: any) => !p.clip },
    clipLabel: { type: ControlType.String, title: "Clip button", defaultValue: "Play sample clip", hidden: (p: any) => !p.clip },
    clipLength: { type: ControlType.String, title: "Clip length", placeholder: "auto", description: "Shown after the button, e.g. 0:08. Empty: read from the clip.", hidden: (p: any) => !p.clip },
    maxSize: { type: ControlType.Number, title: "Max size", min: 320, max: 1920, step: 8, unit: "px", defaultValue: 1104 },
    sidePadding: { type: ControlType.Number, title: "Side space", min: 0, max: 120, unit: "px", defaultValue: 48 },
    topSpace: { type: ControlType.Number, title: "Top space", min: 0, max: 240, unit: "px", defaultValue: 0 },
    bottomSpace: { type: ControlType.Number, title: "Bottom space", min: 0, max: 240, unit: "px", defaultValue: 48 },
    textColor: { type: ControlType.Color, title: "Text", defaultValue: "#F2EEE7" },
    fill: { type: ControlType.Color, title: "Button fill", defaultValue: "rgba(14,14,13,0.68)" },
    lineColor: { type: ControlType.Color, title: "Hint line", defaultValue: "rgba(36,32,28,0.22)" },
})
