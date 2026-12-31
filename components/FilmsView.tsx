import * as React from "react"
import type { ComponentType } from "react"
import { createPortal } from "react-dom"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

/**
 * Films view: a quiet "Films / Index" switch for the Films page.
 * Put the View Toggle in the toolbar, the "showInFilms" override on the rows list
 * and the "showInIndex" override on the index list.
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */

type View = "films" | "index"
const KEY = "fl-films-view"
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)"

function getView(): View {
    if (typeof window === "undefined") return "films"
    return ((window as any).__flView as View) || "films"
}
function setView(v: View) {
    ;(window as any).__flView = v
    window.dispatchEvent(new CustomEvent(KEY, { detail: v }))
}
function useView(): View {
    const [v, setV] = React.useState<View>("films")
    React.useEffect(() => {
        setV(getView())
        const on = (e: any) => setV(e.detail)
        window.addEventListener(KEY, on)
        return () => window.removeEventListener(KEY, on)
    }, [])
    return v
}

export default function ViewToggle({ filmsLabel, indexLabel, color, activeColor }) {
    const v = useView()
    const item = (value: View, text: string) => {
        const active = v === value
        return (
            <button
                type="button"
                aria-pressed={active}
                onClick={() => setView(value)}
                style={{
                    background: "none", border: "none", padding: "6px 0", cursor: "pointer", position: "relative",
                    color: active ? activeColor : color, fontFamily: 'var(--fl-text-font, "Lato", sans-serif)',
                    fontSize: 13, fontWeight: 400, letterSpacing: "0.15em", textTransform: "uppercase", lineHeight: 1.4,
                    transition: `color 250ms ${EASE}`,
                }}
            >
                {text}
                {/* Taller touch area (44px), nothing to see and no change in the layout. */}
                <span aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: "50%", height: 44, transform: "translateY(-50%)" }} />
                <span aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 1, background: "currentColor", transform: `scaleX(${active ? 1 : 0})`, transformOrigin: "left", transition: `transform 250ms ${EASE}` }} />
            </button>
        )
    }
    return (
        <div role="group" aria-label="View" style={{ display: "inline-flex", gap: 20, alignItems: "center" }}>
            {item("films", filmsLabel)}
            {item("index", indexLabel)}
        </div>
    )
}
ViewToggle.defaultProps = { filmsLabel: "Stories", indexLabel: "Index", color: "rgba(242,238,231,0.5)", activeColor: "#F2EEE7" }
addPropertyControls(ViewToggle, {
    filmsLabel: { type: ControlType.String, title: "Stories label", defaultValue: "Stories" },
    indexLabel: { type: ControlType.String, title: "Index label", defaultValue: "Index" },
    color: { type: ControlType.Color, title: "Color", defaultValue: "rgba(242,238,231,0.5)" },
    activeColor: { type: ControlType.Color, title: "Active", defaultValue: "#F2EEE7" },
})

function showIn(view: View, Component: any) {
    return (props: any) => {
        const v = useView()
        if (RenderTarget.current() === RenderTarget.canvas) return <Component {...props} />
        const hidden = v !== view
        return <Component {...props} aria-hidden={hidden || undefined} style={{ ...props.style, display: hidden ? "none" : undefined }} />
    }
}
export function showInFilms(Component: any): ComponentType<any> {
    return showIn("films", Component)
}
export function showInIndex(Component: any): ComponentType<any> {
    return showIn("index", Component)
}

const HEADER = 72 // the fixed header at the top

/**
 * Float Preview: put inside an index row. While the row is hovered, the image follows the pointer
 * sideways, just under the row (or above it when there is no room). It stays whole, inside the
 * width of the row, and never covers the text of its own row. Mouse only; nothing on touch or with reduced motion.
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */
export function FloatPreview({ image, previewWidth, radius }) {
    const width = Number(previewWidth) || 320
    const ref = React.useRef<HTMLDivElement>(null)
    const pic = React.useRef<HTMLDivElement>(null)
    React.useEffect(() => {
        const el = ref.current
        if (!el || RenderTarget.current() === RenderTarget.canvas) return
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        const row = (el.closest("a") as HTMLElement) || el.parentElement
        if (!row) return
        const height = width * 0.625, gap = 12
        let x = 0, y = 0, px = 0, raf = 0, on = false
        // Where the photo should be now. Read again in every frame, because the page can scroll under the pointer.
        const place = () => {
            const r = row.getBoundingClientRect()
            const page = document.documentElement.clientWidth
            const left = Math.max(r.left, gap), right = Math.min(r.right, page - gap)
            const tx = Math.max(left, Math.min(px - width / 2, right - width))
            const under = r.bottom + gap, above = r.top - gap - height
            const roomUnder = window.innerHeight - gap - (under + height), roomAbove = above - HEADER - gap
            return { tx, ty: roomUnder >= 0 || roomUnder >= roomAbove ? under : above }
        }
        const paint = () => {
            if (pic.current) pic.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${on ? 1 : 0.96})`
        }
        const loop = () => {
            const { tx, ty } = place()
            x += (tx - x) * 0.18
            y = ty // no glide up or down: it would cross the text of the row
            paint()
            raf = requestAnimationFrame(loop)
        }
        const move = (e: MouseEvent) => { px = e.clientX }
        const enter = (e: MouseEvent) => { on = true; move(e); const p = place(); x = p.tx; y = p.ty; paint(); if (pic.current) pic.current.style.opacity = "1"; cancelAnimationFrame(raf); raf = requestAnimationFrame(loop) }
        const leave = () => { on = false; if (pic.current) pic.current.style.opacity = "0"; setTimeout(() => !on && cancelAnimationFrame(raf), 400) }
        row.addEventListener("mouseenter", enter); row.addEventListener("mousemove", move); row.addEventListener("mouseleave", leave)
        return () => { row.removeEventListener("mouseenter", enter); row.removeEventListener("mousemove", move); row.removeEventListener("mouseleave", leave); cancelAnimationFrame(raf) }
    }, [width])
    const src = image?.src || image
    const [mounted, setMounted] = React.useState(false)
    React.useEffect(() => setMounted(true), [])
    // Portal to <body> so parent transforms or clipping never trap the floating image.
    return (
        <div ref={ref} aria-hidden="true" style={{ width: 1, height: 1, position: "relative", pointerEvents: "none" }}>
            {src && mounted ? createPortal(
                <div ref={pic} style={{ position: "fixed", left: 0, top: 0, width, height: width * 0.625, borderRadius: radius, backgroundImage: `url(${src})`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0, transition: `opacity 350ms ${EASE}`, zIndex: 9, pointerEvents: "none", willChange: "transform" }} />,
                document.body
            ) : null}
        </div>
    )
}
FloatPreview.defaultProps = { previewWidth: 320, radius: 6 }
addPropertyControls(FloatPreview, {
    image: { type: ControlType.ResponsiveImage, title: "Image" },
    previewWidth: { type: ControlType.Number, title: "Width", min: 160, max: 520, step: 10, defaultValue: 320 },
    radius: { type: ControlType.Number, title: "Radius", min: 0, max: 12, step: 1, defaultValue: 6 },
})
