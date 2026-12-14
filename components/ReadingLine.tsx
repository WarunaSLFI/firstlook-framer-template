import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

/**
 * Reading Line: a 1px line pinned to the very top of the window that fills from left to right
 * as the visitor scrolls the page. It follows the scroll directly (no easing), so it never moves
 * on its own; it is decoration only and hidden from screen readers.
 * Put one on a story or journal page. Its own layer can be any size; the line is fixed to the window.
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 */
export default function ReadingLine(props) {
    const { color, thickness, style } = props
    const ref = React.useRef<HTMLDivElement>(null)
    const onCanvas = RenderTarget.current() === RenderTarget.canvas
    React.useEffect(() => {
        if (onCanvas) return
        let raf = 0
        const update = () => {
            cancelAnimationFrame(raf)
            raf = requestAnimationFrame(() => {
                const el = ref.current
                if (!el) return
                const max = document.documentElement.scrollHeight - window.innerHeight
                const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
                el.style.transform = `scaleX(${p})`
            })
        }
        update()
        window.addEventListener("scroll", update, { passive: true })
        window.addEventListener("resize", update)
        return () => {
            cancelAnimationFrame(raf)
            window.removeEventListener("scroll", update)
            window.removeEventListener("resize", update)
        }
    }, [onCanvas])
    return (
        <div style={{ ...style, width: "100%", height: "100%", pointerEvents: "none" }} aria-hidden="true">
            <div
                ref={ref}
                style={{
                    position: onCanvas ? "absolute" : "fixed",
                    left: 0,
                    top: 0,
                    width: onCanvas ? "100%" : "100vw",
                    height: thickness,
                    background: color,
                    transform: onCanvas ? "scaleX(0.4)" : "scaleX(0)",
                    transformOrigin: "0 50%",
                    zIndex: 10000,
                    pointerEvents: "none",
                    willChange: "transform",
                }}
            />
        </div>
    )
}

ReadingLine.defaultProps = { color: "#24201C", thickness: 1 }

addPropertyControls(ReadingLine, {
    color: { type: ControlType.Color, title: "Colour", defaultValue: "#24201C" },
    thickness: { type: ControlType.Number, title: "Thickness", min: 1, max: 4, step: 1, unit: "px", defaultValue: 1 },
})
