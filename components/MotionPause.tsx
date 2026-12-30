import { useEffect, useState } from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

// Site-wide "Pause motion" switch. It remembers the choice for this visit (sessionStorage),
// sets html[data-firstlook-motion="paused"] and tells PhotoStrip, FilmPreview, FilmWall and the
// small looping hints to hold still. While motion runs it shows a pause icon and "Pause motion";
// when paused it shows a play icon and "Play motion". Visitors who prefer reduced motion already
// get a still site, so for them it shows the play icon and does nothing.
// Screen readers hear one steady name, "Pause motion", with aria-pressed on or off.
const KEY = "firstlook-motion"
const EVENT = "firstlook-motion"
const STYLE_ID = "firstlook-motion-style"

function readPaused() {
    try {
        return sessionStorage.getItem(KEY) === "paused"
    } catch {
        return false
    }
}

function apply(paused: boolean) {
    if (typeof document === "undefined") return
    if (!document.getElementById(STYLE_ID)) {
        const tag = document.createElement("style")
        tag.id = STYLE_ID
        tag.textContent = 'html[data-firstlook-motion="paused"] *,html[data-firstlook-motion="paused"] *::before,html[data-firstlook-motion="paused"] *::after{animation-play-state:paused!important}'
        document.head.appendChild(tag)
    }
    if (paused) document.documentElement.setAttribute("data-firstlook-motion", "paused")
    else document.documentElement.removeAttribute("data-firstlook-motion")
    window.dispatchEvent(new Event(EVENT))
}

interface Props {
    label: string
    playLabel: string
    iconColor: string
    borderColor: string
    hoverColor: string
    size: number
    showText: boolean
    style?: React.CSSProperties
}

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight fixed
 */
export default function MotionPause(props: Props) {
    const { label, playLabel, iconColor, borderColor, hoverColor, size, showText, style } = props
    const [paused, setPaused] = useState(false)
    const [reduce, setReduce] = useState(false)
    const [hover, setHover] = useState(false)
    const onCanvas = RenderTarget.current() === RenderTarget.canvas

    useEffect(() => {
        if (onCanvas) return
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
        const sync = () => setReduce(mq.matches)
        sync()
        mq.addEventListener("change", sync)
        const stored = readPaused()
        setPaused(stored)
        if (stored) apply(true)
        const other = () => setPaused(readPaused())
        window.addEventListener(EVENT, other)
        return () => {
            mq.removeEventListener("change", sync)
            window.removeEventListener(EVENT, other)
        }
    }, [onCanvas])

    const toggle = () => {
        if (reduce) return
        const next = !paused
        setPaused(next)
        if (onCanvas) return
        try {
            if (next) sessionStorage.setItem(KEY, "paused")
            else sessionStorage.removeItem(KEY)
        } catch {}
        apply(next)
    }

    // Running: pause icon + "Pause motion". Paused (or reduced motion): play icon + "Play motion".
    const stopped = paused || reduce
    const current = reduce ? "Motion is off on this device" : paused ? playLabel : label

    return (
        <button
            type="button"
            onClick={toggle}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            aria-disabled={reduce || undefined}
            aria-pressed={reduce ? undefined : paused}
            aria-label={reduce ? current : label}
            title={current}
            style={{
                ...style,
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                padding: showText ? "0 14px" : 0,
                boxSizing: "border-box",
                whiteSpace: "nowrap",
                fontFamily: 'var(--fl-text-font, "Lato", sans-serif)',
                fontSize: 13,
                fontWeight: 400,
                lineHeight: 1.4,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                margin: 0,
                background: "transparent",
                border: "1px solid " + (hover && !reduce ? hoverColor : borderColor),
                borderRadius: 4,
                cursor: reduce ? "default" : "pointer",
                color: iconColor,
                transition: "border-color 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
        >
            <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {stopped ? <path d="M8 5.5v13l10.5-6.5L8 5.5Z" /> : <path d="M9 5.5v13M15 5.5v13" />}
            </svg>
            {showText ? <span>{current}</span> : null}
        </button>
    )
}

MotionPause.defaultProps = {
    label: "Pause motion",
    playLabel: "Play motion",
    iconColor: "rgb(243, 238, 230)",
    borderColor: "rgba(243, 238, 230, 0.32)",
    hoverColor: "rgb(243, 238, 230)",
    size: 16,
    showText: false,
}

addPropertyControls(MotionPause, {
    label: { type: ControlType.String, title: "Pause label", defaultValue: "Pause motion" },
    playLabel: { type: ControlType.String, title: "Play label", defaultValue: "Play motion" },
    iconColor: { type: ControlType.Color, title: "Icon", defaultValue: "rgb(243, 238, 230)" },
    borderColor: { type: ControlType.Color, title: "Border", defaultValue: "rgba(243, 238, 230, 0.32)" },
    hoverColor: { type: ControlType.Color, title: "Hover", defaultValue: "rgb(243, 238, 230)" },
    size: { type: ControlType.Number, title: "Icon Size", defaultValue: 16, min: 10, max: 32, step: 1 },
    showText: { type: ControlType.Boolean, title: "Show Label", defaultValue: false },
})
