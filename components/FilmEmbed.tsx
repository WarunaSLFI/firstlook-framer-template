import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

// Film Player: the film at the top of a story page.
// - Film URL (Vimeo / YouTube): nothing is requested until the visitor clicks "Watch film".
//   Uses youtube-nocookie.com and Vimeo's dnt=1 (do-not-track).
// - Clip (an MP4 from the CMS), used when there is no Film URL: "Play sample clip · 0:08" swaps the
//   poster for our own player (play/pause, thin progress bar, time, mute, fullscreen; keyboard:
//   Space/K, M, F, arrows), muted to start. The length is read from the first 8 KB of the clip once
//   the player is near the screen (or typed in Clip length); the clip itself only downloads on the
//   click. Phones use the Phone clip if there is one. The player always plays on click, also with
//   reduced motion or Pause motion (those only stop the automatic previews elsewhere).
// - Neither: the poster photo is shown as a still (Still without film on), so the page still opens
//   with a picture. Turn it off to hide the player.
// The poster loads with the page (it is usually the first thing on screen) and the box keeps its
// 16:9 shape, so nothing moves when the clip starts.

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function FilmEmbed(props) {
    const { url, runtime, poster, title, label, clip, phoneClip, clipLabel, clipLength, stillWithout, maxSize, sidePadding, topSpace, bottomSpace, textColor, fill, lineColor } = props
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
        if (stillWithout && poster?.src)
            return (
                <div style={wrap(sidePadding, topSpace, bottomSpace)}>
                    <div style={{ ...frame(maxSize), position: "relative", overflow: "hidden", borderRadius: 4, background: "#0E0E0D" }}>
                        <img src={poster.src} srcSet={poster.srcSet} sizes={`min(100vw, ${maxSize}px)`} alt={poster.alt || ""} decoding="async" fetchPriority="high"
                            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: poster.positionX ? `${poster.positionX} ${poster.positionY || "50%"}` : undefined }} />
                    </div>
                </div>
            )
        if (!onCanvas) return null
        return (
            <div style={wrap(sidePadding, topSpace, bottomSpace)}>
                <div style={{ ...frame(maxSize), display: "flex", alignItems: "center", justifyContent: "center", border: `1px dashed ${lineColor}`, color: textColor, font: "500 12px/1.5 'Instrument Sans', sans-serif", letterSpacing: "0.15em", textTransform: "uppercase", textAlign: "center", padding: 24, boxSizing: "border-box", aspectRatio: "auto", minHeight: 96 }}>
                    {url ? "Film URL not recognised. Paste a Vimeo or YouTube link." : "Film player: add a Film URL or a Clip in the CMS (or a Poster to show a still)"}
                </div>
            </div>
        )
    }

    const button = clipSrc ? clipLabel + (length ? ` · ${length}` : "") : label + (runtime ? ` · ${runtime}` : "")
    return (
        <div ref={box} style={wrap(sidePadding, topSpace, bottomSpace)}>
            <div style={{ ...frame(maxSize), position: "relative", overflow: "hidden", borderRadius: 4, background: "#0E0E0D" }}>
                {playing && clipSrc ? (
                    <ClipPlayer src={clipSrc} poster={poster?.src} title={title} textColor={textColor} />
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
                            <img src={poster.src} srcSet={poster.srcSet} sizes={`min(100vw, ${maxSize}px)`} alt="" decoding="async" fetchPriority="high"
                                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: poster.positionX ? `${poster.positionX} ${poster.positionY || "50%"}` : undefined }} />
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

// Our own clip player: muted autoplay on open, controls fade out after 2.5 s of playing without
// interaction and come back on pointer move, tap or focus.
function ClipPlayer({ src, poster, title, textColor }) {
    const box = React.useRef<HTMLDivElement>(null)
    const vid = React.useRef<HTMLVideoElement>(null)
    const playBtn = React.useRef<HTMLButtonElement>(null)
    const [paused, setPaused] = React.useState(false)
    const [muted, setMuted] = React.useState(true)
    const [t, setT] = React.useState(0)
    const [dur, setDur] = React.useState(0)
    const [awake, setAwake] = React.useState(true)
    const [full, setFull] = React.useState(false)
    const timer = React.useRef<any>(0)
    const wake = React.useCallback(() => {
        setAwake(true)
        clearTimeout(timer.current)
        timer.current = setTimeout(() => setAwake(false), 2500)
    }, [])
    React.useEffect(() => {
        const v = vid.current
        if (!v) return
        v.muted = true
        v.play()?.catch(() => setPaused(true))
        playBtn.current?.focus({ preventScroll: true })
        wake()
        const fs = () => setFull(!!(document.fullscreenElement || (document as any).webkitFullscreenElement))
        document.addEventListener("fullscreenchange", fs)
        document.addEventListener("webkitfullscreenchange", fs)
        return () => {
            clearTimeout(timer.current)
            document.removeEventListener("fullscreenchange", fs)
            document.removeEventListener("webkitfullscreenchange", fs)
        }
    }, [])
    const toggle = () => {
        const v = vid.current
        if (!v) return
        if (v.paused || v.ended) v.play()?.catch(() => {})
        else v.pause()
        wake()
    }
    const mute = () => {
        const v = vid.current
        if (!v) return
        v.muted = !v.muted
        setMuted(v.muted)
        wake()
    }
    const fullscreen = () => {
        const el: any = box.current
        const v: any = vid.current
        if (document.fullscreenElement || (document as any).webkitFullscreenElement) {
            ;(document.exitFullscreen || (document as any).webkitExitFullscreen)?.call(document)
        } else if (el?.requestFullscreen) el.requestFullscreen().catch(() => {})
        else if (el?.webkitRequestFullscreen) el.webkitRequestFullscreen()
        else if (v?.webkitEnterFullscreen) v.webkitEnterFullscreen()
        wake()
    }
    const seek = (s: number) => {
        const v = vid.current
        if (!v || !dur) return
        v.currentTime = Math.max(0, Math.min(dur, s))
        setT(v.currentTime)
        wake()
    }
    const onKey = (e: React.KeyboardEvent) => {
        const k = e.key.toLowerCase()
        if ((e.target as HTMLElement).tagName === "INPUT" && (k === "arrowleft" || k === "arrowright")) return
        if (k === " " || k === "k") (e.preventDefault(), toggle())
        else if (k === "m") mute()
        else if (k === "f") fullscreen()
        else if (k === "arrowleft") (e.preventDefault(), seek(t - 2))
        else if (k === "arrowright") (e.preventDefault(), seek(t + 2))
    }
    const show = awake || paused
    const pct = dur ? (t / dur) * 100 : 0
    const name = title ? `${title}, wedding film` : "Wedding film"
    return (
        <div
            ref={box}
            role="group"
            aria-label={name}
            onKeyDown={onKey}
            onPointerMove={wake}
            onFocus={wake}
            className="fe-player"
            style={{ position: "absolute", inset: 0, background: "#0E0E0D", cursor: show ? "default" : "none" }}
        >
            <video
                ref={vid}
                src={src}
                poster={poster}
                muted
                autoPlay
                playsInline
                preload="auto"
                disablePictureInPicture
                aria-hidden="true"
                tabIndex={-1}
                onClick={toggle}
                onPlay={() => setPaused(false)}
                onPause={() => setPaused(true)}
                onEnded={() => setPaused(true)}
                onLoadedMetadata={(e) => setDur(e.currentTarget.duration || 0)}
                onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
                onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", background: "#0E0E0D" }}
            />
            <div
                style={{
                    position: "absolute", left: 0, right: 0, bottom: 0, padding: "40px 12px 10px",
                    display: "flex", alignItems: "center", gap: 6,
                    background: "linear-gradient(180deg, rgba(14,14,13,0), rgba(14,14,13,0.62))",
                    color: textColor, opacity: show ? 1 : 0, transition: "opacity 300ms cubic-bezier(0.22,1,0.36,1)",
                    pointerEvents: show ? "auto" : "none",
                }}
            >
                <button ref={playBtn} type="button" className="fe-c" onClick={toggle} aria-label={paused ? "Play" : "Pause"}>
                    {paused ? (
                        <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><path d="M1 0.8l10.2 6.2L1 13.2z" fill="currentColor" /></svg>
                    ) : (
                        <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><path d="M1 1h3.4v12H1zM7.6 1H11v12H7.6z" fill="currentColor" /></svg>
                    )}
                </button>
                <span aria-hidden="true" style={{ font: "500 12px/1 'Instrument Sans', sans-serif", letterSpacing: "0.06em", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", padding: "0 6px", opacity: 0.9 }}>
                    {clock(t)} / {clock(dur)}
                </span>
                <div className="fe-track" style={{ position: "relative", flex: 1, height: 44, display: "flex", alignItems: "center" }}>
                    <span style={{ position: "absolute", left: 0, right: 0, height: 2, background: "rgba(242,238,231,0.28)", borderRadius: 1 }} />
                    <span style={{ position: "absolute", left: 0, width: `${pct}%`, height: 2, background: textColor, borderRadius: 1 }} />
                    <input
                        type="range"
                        min={0}
                        max={dur || 0}
                        step={0.1}
                        value={t}
                        aria-label="Seek"
                        aria-valuetext={`${clock(t)} of ${clock(dur)}`}
                        onChange={(e) => seek(Number(e.target.value))}
                        className="fe-range"
                    />
                </div>
                <button type="button" className="fe-c" onClick={mute} aria-label={muted ? "Turn sound on" : "Turn sound off"} aria-pressed={!muted}>
                    {muted ? (
                        <svg width="18" height="16" viewBox="0 0 18 16" aria-hidden="true"><path d="M1 5.5h3.2L8.5 2v12L4.2 10.5H1z" fill="currentColor" /><path d="M11.5 5.5l5 5M16.5 5.5l-5 5" stroke="currentColor" strokeWidth="1.4" fill="none" /></svg>
                    ) : (
                        <svg width="18" height="16" viewBox="0 0 18 16" aria-hidden="true"><path d="M1 5.5h3.2L8.5 2v12L4.2 10.5H1z" fill="currentColor" /><path d="M11.4 5.2a4 4 0 010 5.6M13.6 3a7 7 0 010 10" stroke="currentColor" strokeWidth="1.4" fill="none" /></svg>
                    )}
                </button>
                <button type="button" className="fe-c" onClick={fullscreen} aria-label={full ? "Exit full screen" : "Full screen"}>
                    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4">
                        {full ? <path d="M6 1v5H1M10 1v5h5M6 15v-5H1M10 15v-5h5" /> : <path d="M1 6V1h5M15 6V1h-5M1 10v5h5M15 10v5h-5" />}
                    </svg>
                </button>
            </div>
            <style>{`.fe-c{all:unset;box-sizing:border-box;width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;border-radius:4px;cursor:pointer;color:inherit;transition:background 200ms}.fe-c:hover{background:rgba(242,238,231,0.12)}.fe-c:focus-visible,.fe-range:focus-visible{outline:2px solid ${textColor};outline-offset:-2px}.fe-range{-webkit-appearance:none;appearance:none;position:absolute;left:0;right:0;width:100%;height:44px;margin:0;background:transparent;cursor:pointer;border-radius:4px}.fe-range::-webkit-slider-runnable-track{height:2px;background:transparent}.fe-range::-moz-range-track{height:2px;background:transparent}.fe-range::-webkit-slider-thumb{-webkit-appearance:none;width:10px;height:10px;margin-top:-4px;border-radius:2px;background:${textColor};opacity:0;transition:opacity 200ms}.fe-range::-moz-range-thumb{width:10px;height:10px;border:0;border-radius:2px;background:${textColor};opacity:0}.fe-track:hover .fe-range::-webkit-slider-thumb,.fe-range:focus-visible::-webkit-slider-thumb{opacity:1}.fe-track:hover .fe-range::-moz-range-thumb{opacity:1}.fe-player:fullscreen{width:100%;height:100%}`}</style>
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
    url: "", runtime: "", title: "", label: "Watch film", clipLabel: "Play sample clip", clipLength: "", stillWithout: true, maxSize: 1104, sidePadding: 48, topSpace: 0, bottomSpace: 48,
    textColor: "#F2EEE7", fill: "rgba(14,14,13,0.68)", lineColor: "rgba(36,32,28,0.22)",
}

addPropertyControls(FilmEmbed, {
    url: { type: ControlType.String, title: "Film URL", placeholder: "https://vimeo.com/… or YouTube link", description: "Optional. Wins over the Clip." },
    runtime: { type: ControlType.String, title: "Runtime", placeholder: "12:48" },
    poster: { type: ControlType.ResponsiveImage, title: "Poster" },
    title: { type: ControlType.String, title: "Film title" },
    label: { type: ControlType.String, title: "Button", defaultValue: "Watch film" },
    clip: { type: ControlType.File, title: "Clip", allowedFileTypes: ["mp4", "webm", "mov"], description: "Optional MP4 played on the page when there is no Film URL. Starts muted, with play/pause, progress, time, sound and full screen." },
    phoneClip: { type: ControlType.File, title: "Phone clip", allowedFileTypes: ["mp4", "webm", "mov"], description: "Optional lighter clip for phones. Empty: phones use the Clip.", hidden: (p: any) => !p.clip },
    clipLabel: { type: ControlType.String, title: "Clip button", defaultValue: "Play sample clip", hidden: (p: any) => !p.clip },
    clipLength: { type: ControlType.String, title: "Clip length", placeholder: "auto", description: "Shown after the button, e.g. 0:08. Empty: read from the clip.", hidden: (p: any) => !p.clip },
    stillWithout: { type: ControlType.Boolean, title: "No film", enabledTitle: "Photo", disabledTitle: "Hide", defaultValue: true, description: "With no Film URL and no Clip: show the poster as a still, or hide the player." },
    maxSize: { type: ControlType.Number, title: "Max size", min: 320, max: 1920, step: 8, unit: "px", defaultValue: 1104 },
    sidePadding: { type: ControlType.Number, title: "Side space", min: 0, max: 120, unit: "px", defaultValue: 48 },
    topSpace: { type: ControlType.Number, title: "Top space", min: 0, max: 240, unit: "px", defaultValue: 0 },
    bottomSpace: { type: ControlType.Number, title: "Bottom space", min: 0, max: 240, unit: "px", defaultValue: 48 },
    textColor: { type: ControlType.Color, title: "Text", defaultValue: "#F2EEE7" },
    fill: { type: ControlType.Color, title: "Button fill", defaultValue: "rgba(14,14,13,0.68)" },
    lineColor: { type: ControlType.Color, title: "Hint line", defaultValue: "rgba(36,32,28,0.22)" },
})
