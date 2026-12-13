import * as React from "react"
import { addPropertyControls, ControlType } from "framer"
import { useReducedMotion } from "framer-motion"

// A calm audio clip player: one small play button, a bar waveform and the time.
// The bars come from the audio file itself when the browser allows it,
// otherwise from the "Bar shape" list below.

interface Props {
    audio: string
    peaks: string
    bars: number
    barColor: string
    playedColor: string
    buttonColor: string
    iconColor: string
    timeColor: string
    font: React.CSSProperties
    label: string
    style?: React.CSSProperties
}

const DEFAULT_PEAKS =
    "0.12,0.82,0.76,0.71,0.48,0.38,0.24,0.82,0.83,0.73,0.60,0.41,0.28,0.56,0.99,0.74,0.67,0.66,0.41,0.20,0.97,0.80,0.70,0.47,0.37,0.20,0.80,0.85,0.69,0.64,0.40,0.29,0.43,1.00,0.77,0.69,0.45,0.37,0.21,0.90,0.80,0.71,0.66,0.51,0.27,0.74,0.91,0.71,0.67,0.36,0.22,0.12,0.12,0.12,0.12,0.12"

function parsePeaks(text: string, count: number): number[] {
    const raw = (text || DEFAULT_PEAKS)
        .split(",")
        .map((v) => parseFloat(v))
        .filter((v) => !isNaN(v))
    const list = raw.length ? raw : [0.5]
    return Array.from({ length: count }, (_, i) => {
        const v = list[Math.floor((i / count) * list.length)]
        return Math.min(1, Math.max(0.12, v))
    })
}

function fmt(sec: number) {
    if (!isFinite(sec) || sec < 0) sec = 0
    const m = Math.floor(sec / 60)
    const s = Math.floor(sec % 60)
    return `${m}:${s.toString().padStart(2, "0")}`
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function VowsPlayer(props: Props) {
    const {
        audio,
        peaks,
        bars,
        barColor,
        playedColor,
        buttonColor,
        iconColor,
        timeColor,
        font,
        label,
        style,
    } = props
    const reduce = useReducedMotion()
    const audioRef = React.useRef<HTMLAudioElement>(null)
    const frame = React.useRef<number>(0)
    const [playing, setPlaying] = React.useState(false)
    const [time, setTime] = React.useState(0)
    const [duration, setDuration] = React.useState(0)
    const [tick, setTick] = React.useState(0)
    const [shape, setShape] = React.useState<number[]>(() =>
        parsePeaks(peaks, bars)
    )

    React.useEffect(() => setShape(parsePeaks(peaks, bars)), [peaks, bars])

    // Read the real waveform from the file when possible.
    React.useEffect(() => {
        if (!audio || typeof window === "undefined") return
        const Ctx =
            (window as any).AudioContext || (window as any).webkitAudioContext
        if (!Ctx) return
        let cancelled = false
        fetch(audio)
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
                    for (let j = i * seg; j < (i + 1) * seg; j += 32)
                        sum += ch[j] * ch[j]
                    rms.push(Math.sqrt(sum / (seg / 32)))
                }
                const max = Math.max(...rms) || 1
                setShape(rms.map((v) => Math.max(0.12, v / max)))
            })
            .catch(() => {})
        return () => {
            cancelled = true
        }
    }, [audio, bars])

    // Metadata can load before the page is interactive, so read it once on mount too.
    React.useEffect(() => {
        const el = audioRef.current
        if (el && el.readyState >= 1 && isFinite(el.duration)) setDuration(el.duration)
    }, [audio])

    // Smooth progress while playing.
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

    const seek = (e: React.MouseEvent<HTMLDivElement>) => {
        const el = audioRef.current
        if (!el || !duration) return
        const rect = e.currentTarget.getBoundingClientRect()
        el.currentTime = ((e.clientX - rect.left) / rect.width) * duration
        setTime(el.currentTime)
    }

    const progress = duration ? time / duration : 0
    const t = tick / 60

    return (
        <div
            style={{
                ...style,
                display: "flex",
                alignItems: "center",
                gap: 20,
                width: "100%",
            }}
        >
            {audio ? (
                <audio
                    ref={audioRef}
                    src={audio}
                    preload="metadata"
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                    onEnded={() => {
                        setPlaying(false)
                        setTime(0)
                    }}
                    onLoadedMetadata={(e) =>
                        setDuration(e.currentTarget.duration)
                    }
                    onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
                />
            ) : null}
            <button
                type="button"
                onClick={toggle}
                aria-label={playing ? `Pause ${label}` : `Play ${label}`}
                style={{
                    flex: "0 0 auto",
                    width: 52,
                    height: 52,
                    borderRadius: 4,
                    border: `1px solid ${buttonColor}`,
                    background: "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    padding: 0,
                }}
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
            <div
                onClick={seek}
                role="presentation"
                style={{
                    flex: "1 1 auto",
                    height: 56,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    cursor: duration ? "pointer" : "default",
                    minWidth: 0,
                }}
            >
                {shape.map((h, i) => {
                    const played = i / shape.length < progress
                    const breathe =
                        playing && !reduce
                            ? 0.82 + 0.18 * Math.sin(t * 3 + i * 0.6)
                            : 1
                    return (
                        <span
                            key={i}
                            style={{
                                width: 2,
                                height: `${Math.round(h * breathe * 100)}%`,
                                borderRadius: 1,
                                background: played ? playedColor : barColor,
                                transition: "background 0.3s ease",
                            }}
                        />
                    )
                })}
            </div>
            <span
                style={{
                    flex: "0 0 auto",
                    color: timeColor,
                    fontVariantNumeric: "tabular-nums",
                    whiteSpace: "nowrap",
                    fontFamily: '"Instrument Sans", sans-serif',
                    fontSize: 12,
                    letterSpacing: "0.15em",
                    ...font,
                }}
            >
                {playing || time > 0
                    ? `${fmt(time)} / ${fmt(duration)}`
                    : fmt(duration || 32)}
            </span>
        </div>
    )
}

addPropertyControls(VowsPlayer, {
    audio: {
        type: ControlType.File,
        title: "Audio",
        allowedFileTypes: ["mp3", "m4a", "wav", "ogg"],
    },
    label: { type: ControlType.String, title: "Label", defaultValue: "the vows" },
    bars: {
        type: ControlType.Number,
        title: "Bars",
        defaultValue: 56,
        min: 16,
        max: 120,
        step: 1,
    },
    peaks: {
        type: ControlType.String,
        title: "Bar shape",
        defaultValue: DEFAULT_PEAKS,
        displayTextArea: true,
    },
    barColor: {
        type: ControlType.Color,
        title: "Bars",
        defaultValue: "rgba(36,32,28,0.25)",
    },
    playedColor: {
        type: ControlType.Color,
        title: "Played",
        defaultValue: "#8F6E3C",
    },
    buttonColor: {
        type: ControlType.Color,
        title: "Button",
        defaultValue: "rgba(36,32,28,0.32)",
    },
    iconColor: { type: ControlType.Color, title: "Icon", defaultValue: "#24201C" },
    timeColor: { type: ControlType.Color, title: "Time", defaultValue: "#5E574E" },
    font: {
        type: ControlType.Font,
        title: "Font",
        controls: "extended",
        defaultValue: { fontSize: 12, letterSpacing: "0.15em" },
    },
})
