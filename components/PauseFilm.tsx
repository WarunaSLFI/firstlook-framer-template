import { useEffect, useRef, useState } from "react"
import { addPropertyControls, ControlType } from "framer"
import { useReducedMotion } from "framer-motion"

/**
 * Pause Film: a quiet text control that pauses and plays every video inside the same section
 * (the hero by default). Hidden when the visitor prefers reduced motion, because the video is hidden then too.
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export default function PauseFilm({ pauseLabel, playLabel, color, section }) {
    const ref = useRef<HTMLButtonElement>(null)
    const [paused, setPaused] = useState(false)
    const [hover, setHover] = useState(false)
    const reduce = useReducedMotion()

    const videos = () => {
        const el = ref.current
        if (!el) return [] as HTMLVideoElement[]
        const scope = el.closest(`[data-framer-name="${section}"]`) || el.closest("section") || document
        return Array.from(scope.querySelectorAll("video"))
    }

    useEffect(() => {
        const vs = videos()
        vs.forEach((v) => (paused ? v.pause() : v.play().catch(() => {})))
    }, [paused])

    if (reduce) return null
    return (
        <button
            ref={ref}
            type="button"
            aria-pressed={paused}
            onClick={() => setPaused((p) => !p)}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{
                fontFamily: '"Instrument Sans", "Instrument Sans Placeholder", sans-serif', fontWeight: 400,
                display: "inline-flex", alignItems: "center", gap: 10, padding: "6px 0", margin: 0,
                background: "none", border: "none", cursor: "pointer", color,
                textTransform: "uppercase", letterSpacing: "0.15em", fontSize: 12, lineHeight: 1,
                position: "relative",
            }}
        >
            <span aria-hidden="true" style={{ display: "inline-flex", gap: 3, width: 9, height: 9, alignItems: "center" }}>
                {paused ? (
                    <svg width="9" height="9" viewBox="0 0 9 9"><path d="M1 0.5L8.5 4.5L1 8.5Z" fill="currentColor" /></svg>
                ) : (
                    <>
                        <span style={{ width: 2, height: 9, background: "currentColor" }} />
                        <span style={{ width: 2, height: 9, background: "currentColor" }} />
                    </>
                )}
            </span>
            <span style={{ position: "relative" }}>
                {paused ? playLabel : pauseLabel}
                <span
                    aria-hidden="true"
                    style={{
                        position: "absolute", left: 0, right: 0, bottom: -4, height: 1, background: "currentColor",
                        transform: `scaleX(${hover ? 1 : 0})`, transformOrigin: hover ? "left" : "right",
                        transition: "transform 250ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                />
            </span>
        </button>
    )
}

PauseFilm.defaultProps = { pauseLabel: "Pause film", playLabel: "Play film", color: "rgba(242, 238, 231, 0.75)", section: "Hero" }

addPropertyControls(PauseFilm, {
    pauseLabel: { type: ControlType.String, title: "Pause label", defaultValue: "Pause film" },
    playLabel: { type: ControlType.String, title: "Play label", defaultValue: "Play film" },
    color: { type: ControlType.Color, title: "Color", defaultValue: "rgba(242, 238, 231, 0.75)" },
    section: { type: ControlType.String, title: "Section layer", defaultValue: "Hero", description: "Name of the layer whose videos it controls." },
})
