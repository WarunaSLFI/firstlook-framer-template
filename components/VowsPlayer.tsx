import * as React from "react"
import { addPropertyControls, ControlType } from "framer"
import { useReducedMotion } from "framer-motion"

// A calm audio player: up to 3 tracks (Vows, Toast, Ambience), one play button,
// a bar waveform, a 1px scrub bar and the time. The bars come from the audio file
// when the browser allows it, otherwise from "Bar shape".

type Track = { label: string; audio: string }

const DEFAULT_PEAKS =
    "0.12,0.82,0.76,0.71,0.48,0.38,0.24,0.82,0.83,0.73,0.60,0.41,0.28,0.56,0.99,0.74,0.67,0.66,0.41,0.20,0.97,0.80,0.70,0.47,0.37,0.20,0.80,0.85,0.69,0.64,0.40,0.29,0.43,1.00,0.77,0.69,0.45,0.37,0.21,0.90,0.80,0.71,0.66,0.51,0.27,0.74,0.91,0.71,0.67,0.36,0.22,0.12,0.12,0.12,0.12,0.12"
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)"

function parsePeaks(text: string, count: number): number[] {
    const raw = (text || DEFAULT_PEAKS).split(",").map((v) => parseFloat(v)).filter((v) => !isNaN(v))
    const list = raw.length ? raw : [0.5]
    return Array.from({ length: count }, (_, i) => Math.min(1, Math.max(0.12, list[Math.floor((i / count) * list.length)])))
}

function fmt(sec: number) {
    if (!isFinite(sec) || sec < 0) sec = 0
    return `${Math.floor(sec / 60)}:${Math.floor(sec % 60).toString().padStart(2, "0")}`
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function VowsPlayer(props) {
    const { audio, tracks, peaks, bars, barColor, playedColor, buttonColor, iconColor, timeColor, font, label, style } = props
    const list: Track[] = (tracks || []).filter((t: Track) => t && t.audio)
    const all: Track[] = list.length ? list : audio ? [{ label: label || "the vows", audio }] : []
    const reduce = useReducedMotion()
    const audioRef = React.useRef<HTMLAudioElement>(null)
    const frame = React.useRef<number>(0)
    const [current, setCurrent] = React.useState(0)
    const [playing, setPlaying] = React.useState(false)
    const [time, setTime] = React.useState(0)
    const [duration, setDuration] = React.useState(0)
    const [tick, setTick] = React.useState(0)
    const [shape, setShape] = React.useState<number[]>(() => parsePeaks(peaks, bars))
    const track = all[Math.min(current, Math.max(0, all.length - 1))]
    const src = track?.audio
    // Load nothing until the player is close to the screen (keeps first page load light).
    const rootRef = React.useRef<HTMLDivElement>(null)
    const [near, setNear] = React.useState(false)
    React.useEffect(() => {
        const el = rootRef.current
        if (!el || near) return
        if (typeof IntersectionObserver === "undefined") return setNear(true)
        const io = new IntersectionObserver((e) => e.some((x) => x.isIntersecting) && setNear(true), { rootMargin: "400px 0px" })
        io.observe(el)
        return () => io.disconnect()
    }, [near])

    React.useEffect(() => setShape(parsePeaks(peaks, bars)), [peaks, bars])

    // Read the real waveform from the file when possible.
    React.useEffect(() => {
        if (!src || !near || typeof window === "undefined") return
        const Ctx = (window as any).AudioContext || (window as any).webkitAudioContext
        if (!Ctx) return
        let cancelled = false
        fetch(src)
            .then((r) => r.arrayBuffer())
            .then((buf) => {
                const ctx = new Ctx()
                return ctx.decodeAudioData(buf).then((data: AudioBuffer) => {
                    ctx.close && ctx.close()
                    return data
                })
            })
            .then((data: AudioBuffer) => {
                if (cancelled) return
                const ch = data.getChannelData(0)
                const seg = Math.floor(ch.length / bars)
                const rms: number[] = []
                for (let i = 0; i < bars; i++) {
                    let sum = 0
                    for (let j = i * seg; j < (i + 1) * seg; j += 32) sum += ch[j] * ch[j]
                    rms.push(Math.sqrt(sum / (seg / 32)))
                }
                const max = Math.max(...rms) || 1
                setShape(rms.map((v) => Math.max(0.12, v / max)))
            })
            .catch(() => {})
        return () => {
            cancelled = true
        }
    }, [src, bars, near])

    React.useEffect(() => {
        const el = audioRef.current
        setTime(0)
        setDuration(0)
        if (el && el.readyState >= 1 && isFinite(el.duration)) setDuration(el.duration)
    }, [src])

    React.useEffect(() => {
        if (!playing) return
        const loop = () => {
            const el = audioRef.current
            if (el) {
                setTime(el.currentTime)
                if (isFinite(el.duration) && el.duration > 0) setDuration(el.duration)
            }
            if (!reduce) setTick((t) => t + 1)
            frame.current = requestAnimationFrame(loop)
        }
        frame.current = requestAnimationFrame(loop)
        return () => cancelAnimationFrame(frame.current)
    }, [playing, reduce])

    const toggle = () => {
        const el = audioRef.current
        if (!el) return
        if (el.paused) el.play().catch(() => {})
        else el.pause()
    }

    const pick = (i: number) => {
        if (i === current) return
        const wasPlaying = playing
        audioRef.current?.pause()
        setCurrent(i)
        if (wasPlaying) setTimeout(() => audioRef.current?.play().catch(() => {}), 60)
    }

    const seekTo = (ratio: number) => {
        const el = audioRef.current
        if (!el || !duration) return
        el.currentTime = Math.min(duration, Math.max(0, ratio * duration))
        setTime(el.currentTime)
    }
    const seekFromEvent = (clientX: number, target: HTMLElement) => {
        const r = target.getBoundingClientRect()
        seekTo((clientX - r.left) / r.width)
    }
    const dragging = React.useRef(false)

    const progress = duration ? time / duration : 0
    const t = tick / 60
    const labelFont: React.CSSProperties = { fontFamily: '"Instrument Sans", sans-serif', fontSize: 12, fontWeight: 500, letterSpacing: "0.15em", textTransform: "uppercase", lineHeight: 1.4, ...font }

    return (
        <div ref={rootRef} style={{ ...style, display: "flex", flexDirection: "column", gap: 6, width: "100%" }}>
            {all.length > 1 ? (
                <div role="tablist" aria-label="Audio tracks" style={{ display: "flex", gap: 24 }}>
                    {all.map((tr, i) => {
                        const active = i === current
                        return (
                            <button
                                key={i}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                onClick={() => pick(i)}
                                style={{ ...labelFont, background: "none", border: "none", padding: 0, minHeight: 44, display: "inline-flex", alignItems: "center", cursor: "pointer", color: active ? iconColor : timeColor, position: "relative", transition: `color 250ms ${EASE}` }}
                            >
                                {tr.label}
                                <span aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 9, height: 1, background: "currentColor", transform: `scaleX(${active ? 1 : 0})`, transformOrigin: "left", transition: `transform 250ms ${EASE}` }} />
                            </button>
                        )
                    })}
                </div>
            ) : null}
            <div style={{ display: "flex", alignItems: "center", gap: 20, width: "100%" }}>
                {src && near ? (
                    <audio
                        ref={audioRef}
                        src={src}
                        preload="metadata"
                        onPlay={() => setPlaying(true)}
                        onPause={() => setPlaying(false)}
                        onEnded={() => {
                            setPlaying(false)
                            setTime(0)
                        }}
                        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
                    />
                ) : null}
                <button
                    type="button"
                    onClick={toggle}
                    aria-label={playing ? `Pause ${track?.label || label}` : `Play ${track?.label || label}`}
                    style={{ flex: "0 0 auto", width: 52, height: 52, borderRadius: 4, border: `1px solid ${buttonColor}`, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}
                >
                    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
                        {playing ? (
                            <g fill={iconColor}>
                                <rect x="3" y="2" width="3.2" height="12" rx="0.6" />
                                <rect x="9.8" y="2" width="3.2" height="12" rx="0.6" />
                            </g>
                        ) : (
                            <path d="M4 2.2v11.6L13.5 8z" fill={iconColor} />
                        )}
                    </svg>
                </button>
                <div style={{ flex: "1 1 auto", minWidth: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                    <div
                        onClick={(e) => seekFromEvent(e.clientX, e.currentTarget)}
                        role="presentation"
                        style={{ height: 44, display: "flex", alignItems: "center", justifyContent: "space-between", cursor: duration ? "pointer" : "default" }}
                    >
                        {shape.map((h, i) => {
                            const played = i / shape.length < progress
                            const breathe = playing && !reduce ? 0.82 + 0.18 * Math.sin(t * 3 + i * 0.6) : 1
                            return <span key={i} style={{ width: 2, height: `${Math.round(h * breathe * 100)}%`, borderRadius: 1, background: played ? playedColor : barColor, transition: "background 0.3s ease" }} />
                        })}
                    </div>
                    <div
                        role="slider"
                        tabIndex={0}
                        aria-label={`Seek ${track?.label || label}`}
                        aria-valuemin={0}
                        aria-valuemax={Math.round(duration) || 0}
                        aria-valuenow={Math.round(time)}
                        aria-valuetext={`${fmt(time)} of ${fmt(duration)}`}
                        onKeyDown={(e) => {
                            if (!duration) return
                            if (e.key === "ArrowRight") { e.preventDefault(); seekTo((time + 5) / duration) }
                            if (e.key === "ArrowLeft") { e.preventDefault(); seekTo((time - 5) / duration) }
                            if (e.key === "Home") { e.preventDefault(); seekTo(0) }
                            if (e.key === "End") { e.preventDefault(); seekTo(1) }
                        }}
                        onPointerDown={(e) => {
                            dragging.current = true
                            e.currentTarget.setPointerCapture(e.pointerId)
                            seekFromEvent(e.clientX, e.currentTarget)
                        }}
                        onPointerMove={(e) => dragging.current && seekFromEvent(e.clientX, e.currentTarget)}
                        onPointerUp={() => (dragging.current = false)}
                        style={{ position: "relative", height: 13, cursor: duration ? "pointer" : "default", touchAction: "none", outlineOffset: 2 }}
                    >
                        <span aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: 6, height: 1, background: barColor }} />
                        <span aria-hidden="true" style={{ position: "absolute", left: 0, top: 6, height: 1, width: `${progress * 100}%`, background: playedColor }} />
                        <span aria-hidden="true" style={{ position: "absolute", top: 3, left: `calc(${progress * 100}% - 3.5px)`, width: 7, height: 7, borderRadius: 4, background: playedColor, opacity: duration ? 1 : 0 }} />
                    </div>
                </div>
                <span style={{ flex: "0 0 auto", color: timeColor, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", ...labelFont, textTransform: "none" }}>
                    {playing || time > 0 ? `${fmt(time)} / ${fmt(duration)}` : fmt(duration || 32)}
                </span>
            </div>
        </div>
    )
}

addPropertyControls(VowsPlayer, {
    tracks: {
        type: ControlType.Array,
        title: "Tracks",
        maxCount: 3,
        control: {
            type: ControlType.Object,
            controls: {
                label: { type: ControlType.String, title: "Label", defaultValue: "Vows" },
                audio: { type: ControlType.File, title: "Audio", allowedFileTypes: ["mp3", "m4a", "wav", "ogg"] },
            },
        },
    },
    audio: { type: ControlType.File, title: "Single audio", allowedFileTypes: ["mp3", "m4a", "wav", "ogg"], description: "Used when Tracks is empty." },
    label: { type: ControlType.String, title: "Label", defaultValue: "the vows" },
    bars: { type: ControlType.Number, title: "Bars", defaultValue: 56, min: 16, max: 120, step: 1 },
    peaks: { type: ControlType.String, title: "Bar shape", defaultValue: DEFAULT_PEAKS, displayTextArea: true },
    barColor: { type: ControlType.Color, title: "Bars", defaultValue: "rgba(36,32,28,0.25)" },
    playedColor: { type: ControlType.Color, title: "Played", defaultValue: "#8F6E3C" },
    buttonColor: { type: ControlType.Color, title: "Button", defaultValue: "rgba(36,32,28,0.32)" },
    iconColor: { type: ControlType.Color, title: "Icon", defaultValue: "#24201C" },
    timeColor: { type: ControlType.Color, title: "Time", defaultValue: "#5E574E" },
    font: { type: ControlType.Font, title: "Font", controls: "extended", defaultValue: { fontSize: 12, letterSpacing: "0.15em" } },
})
