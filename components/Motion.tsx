import { useEffect, useId } from "react"
import type { ComponentType } from "react"

// Firstlook signature motion. Code overrides, so every layer stays editable on the canvas.
// The starting states live in CSS inside (prefers-reduced-motion: no-preference),
// so visitors who prefer reduced motion simply see everything in place.
const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)"
const EASE_CURTAIN = "cubic-bezier(0.76, 0, 0.24, 1)"
const MOTION_OK = "(prefers-reduced-motion: no-preference)"

// useId is stable between the server render and hydration, so the class always matches.
function useMarker(prefix: string) {
    return prefix + useId().replace(/[^a-zA-Z0-9]/g, "")
}

function whenInView(el: Element, cb: () => void, margin = "0px 0px -10% 0px") {
    const io = new IntersectionObserver(
        (entries) => entries.forEach((e) => {
            if (e.isIntersecting) { cb(); io.disconnect() }
        }),
        { rootMargin: margin, threshold: 0 }
    )
    io.observe(el)
    return () => io.disconnect()
}

const motionOk = () => typeof window !== "undefined" && window.matchMedia(MOTION_OK).matches
const all = (mark: string) => Array.from(document.querySelectorAll<HTMLElement>("." + mark))
const withMark = (props: any, mark: string) => ({ ...props, className: `${props.className || ""} ${mark}` })

// 1. Image reveal: put on the clipping frame (the image's parent).
// A curtain opens upward: clip-path inset(12% 0 0 0) to 0 over 900ms.
export function clipReveal(Component: any): ComponentType<any> {
    return (props: any) => {
        const mark = useMarker("fl-clip-")
        useEffect(() => {
            if (!motionOk()) return
            const stops = all(mark).map((el) => whenInView(el, () => el.classList.add("fl-open")))
            return () => stops.forEach((s) => s())
        }, [mark])
        const css = `@media ${MOTION_OK}{.${mark}{clip-path:inset(12% 0% 0% 0%);transition:clip-path 900ms ${EASE_CURTAIN}}.${mark}.fl-open{clip-path:inset(0% 0% 0% 0%)}}`
        return (
            <>
                <style>{css}</style>
                <Component {...withMark(props, mark)} />
            </>
        )
    }
}

// 2. Image drift: put on the image inside the clipping frame.
// It settles from scale 1.07 to 1.0 over 1100ms, then drifts with scroll
// (inner-frame parallax, up to 40px each way). Drawn 120% tall so no edge shows.
// Uses the CSS `scale` and `translate` properties, so Framer hover effects keep working.
export function imageDrift(Component: any): ComponentType<any> {
    return (props: any) => {
        const mark = useMarker("fl-drift-")
        useEffect(() => {
            if (!motionOk()) return
            const els = all(mark)
            const stops = els.map((el) => whenInView(el.parentElement || el, () => el.classList.add("fl-settled")))
            let raf = 0
            const update = () => {
                cancelAnimationFrame(raf)
                raf = requestAnimationFrame(() => {
                    const vh = window.innerHeight
                    els.forEach((el) => {
                        const r = (el.parentElement || el).getBoundingClientRect()
                        if (r.width === 0 || r.bottom < -100 || r.top > vh + 100) return
                        const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)))
                        const amp = Math.min(40, r.height * 0.09)
                        el.style.translate = `0 ${(-p * amp).toFixed(1)}px`
                    })
                })
            }
            update()
            window.addEventListener("scroll", update, { passive: true })
            window.addEventListener("resize", update)
            return () => {
                stops.forEach((s) => s())
                window.removeEventListener("scroll", update)
                window.removeEventListener("resize", update)
                cancelAnimationFrame(raf)
            }
        }, [mark])
        const css = `@media ${MOTION_OK}{.${mark}{position:absolute!important;left:0!important;top:-10%!important;width:100%!important;height:120%!important;scale:1.07;transition:scale 1100ms ${EASE_OUT};will-change:translate,scale}.${mark}.fl-settled{scale:1}}`
        return (
            <>
                <style>{css}</style>
                <Component {...withMark(props, mark)} />
            </>
        )
    }
}

// 3. Masked line reveal for serif headings.
// Each word rises out of its own mask; words on one line move together,
// and each new line starts 80ms after the one above.
const LINES_CSS = `@media ${MOTION_OK}{.fl-mask{display:inline-block;overflow:hidden;vertical-align:top;padding:.14em .04em .2em;margin:-.14em -.04em -.2em}.fl-word{display:inline-block;transform:translateY(108%);transition:transform 1000ms ${EASE_OUT}}.fl-in .fl-word{transform:none}}`

export function maskedLines(Component: any): ComponentType<any> {
    return (props: any) => {
        const mark = useMarker("fl-lines-")
        useEffect(() => {
            if (!motionOk()) return
            const stops: Array<() => void> = []
            all(mark).forEach((el) => {
                if (!el.dataset.flSplit) {
                    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
                    const texts: Text[] = []
                    while (walker.nextNode()) texts.push(walker.currentNode as Text)
                    texts.forEach((t) => {
                        if (!t.nodeValue || !t.nodeValue.trim()) return
                        const frag = document.createDocumentFragment()
                        t.nodeValue.split(/(\s+)/).forEach((part) => {
                            if (!part) return
                            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return }
                            const m = document.createElement("span")
                            m.className = "fl-mask"
                            const w = document.createElement("span")
                            w.className = "fl-word"
                            w.textContent = part
                            m.appendChild(w)
                            frag.appendChild(m)
                        })
                        t.parentNode?.replaceChild(frag, t)
                    })
                    el.dataset.flSplit = "1"
                }
                const tops: number[] = []
                el.querySelectorAll<HTMLElement>(".fl-mask").forEach((m) => {
                    const top = Math.round(m.offsetTop)
                    let line = tops.findIndex((t) => Math.abs(t - top) < 6)
                    if (line === -1) { tops.push(top); line = tops.length - 1 }
                    ;(m.firstChild as HTMLElement).style.transitionDelay = `${line * 80}ms`
                })
                el.classList.add("fl-ready")
                stops.push(whenInView(el, () => requestAnimationFrame(() => el.classList.add("fl-in")), "0px 0px -6% 0px"))
            })
            return () => stops.forEach((s) => s())
        }, [mark])
        const css = `${LINES_CSS}@media ${MOTION_OK}{.${mark}:not(.fl-ready){opacity:0}}`
        return (
            <>
                <style>{css}</style>
                <Component {...withMark(props, mark)} />
            </>
        )
    }
}
