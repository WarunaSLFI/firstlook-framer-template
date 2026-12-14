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

// 3. Masked line reveal for serif headings (not the hero headline, so it paints at once).
// Each line rises 14px and fades in inside its mask over 700ms, once, when it scrolls into view;
// each new line starts 80ms after the one above. Pause motion shows the heading in place.
const PAUSED = 'html[data-firstlook-motion="paused"]'
const LINES_CSS = `@media ${MOTION_OK}{.fl-mask{display:inline-block;overflow:hidden;vertical-align:top;padding:.14em .04em .2em;margin:-.14em -.04em -.2em}.fl-word{display:inline-block;transform:translateY(14px);opacity:0;transition:transform 700ms ${EASE_OUT},opacity 700ms ${EASE_OUT}}.fl-in .fl-word{transform:none;opacity:1}${PAUSED} .fl-word{transform:none;opacity:1;transition:none}}`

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


// 4. Photo-only hover zoom: put on the frame that clips a card's photo.
// While the pointer is over the card (the nearest link around the frame), the photo inside
// scales 1.00 to 1.04 over 800ms. The frame, title and buttons never move.
// storyZoom also shows a cream "View story" label that follows the pointer (desktop only).
// Off on touch screens; reduced motion and Pause motion keep the photo still (the label still shows).
const CURSOR_LABEL_CSS = "position:absolute;left:0;top:0;z-index:5;pointer-events:none;padding:7px 12px;border-radius:4px;background:#F3EFE8;color:#24201C;font:500 12px/1.4 'Instrument Sans','Instrument Sans Placeholder',sans-serif;letter-spacing:.15em;text-transform:uppercase;white-space:nowrap;opacity:0;transition:opacity 250ms " + EASE_OUT

function makeZoom(Component: any, label: string): ComponentType<any> {
    return (props: any) => {
        const mark = useMarker("fl-zoom-")
        useEffect(() => {
            if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return
            const offs: Array<() => void> = []
            all(mark).forEach((frame) => {
                const card = (frame.closest("a") as HTMLElement) || frame
                let tag: HTMLDivElement | null = null
                if (label) {
                    tag = document.createElement("div")
                    tag.setAttribute("aria-hidden", "true")
                    tag.style.cssText = CURSOR_LABEL_CSS
                    tag.textContent = label
                    frame.appendChild(tag)
                    frame.style.cursor = "none"
                }
                const still = () => !motionOk() || document.documentElement.getAttribute("data-firstlook-motion") === "paused"
                const on = () => {
                    if (!still()) frame.classList.add("fl-zoomed")
                    if (tag) tag.style.opacity = "1"
                }
                const off = () => {
                    frame.classList.remove("fl-zoomed")
                    if (tag) tag.style.opacity = "0"
                }
                const move = (e: MouseEvent) => {
                    if (!tag) return
                    const r = frame.getBoundingClientRect()
                    tag.style.transform = `translate3d(${e.clientX - r.left + 14}px, ${e.clientY - r.top + 18}px, 0)`
                }
                card.addEventListener("mouseenter", on)
                card.addEventListener("mouseleave", off)
                frame.addEventListener("mousemove", move)
                offs.push(() => {
                    card.removeEventListener("mouseenter", on)
                    card.removeEventListener("mouseleave", off)
                    frame.removeEventListener("mousemove", move)
                    tag?.remove()
                })
            })
            return () => offs.forEach((o) => o())
        }, [mark])
        const css = `.${mark}{overflow:hidden}@media ${MOTION_OK}{.${mark} img:not([data-fl-film] img){transform:scale(1);transition:transform 800ms ${EASE_OUT}}.${mark}.fl-zoomed img:not([data-fl-film] img){transform:scale(1.04)}}`
        return (
            <>
                <style>{css}</style>
                <Component {...withMark(props, mark)} />
            </>
        )
    }
}

export function hoverZoom(Component: any): ComponentType<any> {
    return makeZoom(Component, "")
}

export function storyZoom(Component: any): ComponentType<any> {
    return makeZoom(Component, "View story")
}

// 5. Touch only: hide this layer where a mouse can hover (the cursor label does the job there).
export function touchOnly(Component: any): ComponentType<any> {
    return (props: any) => {
        const mark = useMarker("fl-touch-")
        return (
            <>
                <style>{`@media (hover: hover) and (pointer: fine){.${mark}{display:none!important}}`}</style>
                <Component {...withMark(props, mark)} />
            </>
        )
    }
}

// 6. Fonts first: put on the hero headline. It stays hidden only until its own serif font has
// loaded, then shows at once, with no movement. A CSS timer shows it after 1.2s at the latest,
// even before the page script runs. The fallback font wraps the headline differently, so showing
// it earlier would make the hero jump when the font swaps in. Pause motion shows it at once.
export function fontsFirst(Component: any): ComponentType<any> {
    return (props: any) => {
        const mark = useMarker("fl-font-")
        useEffect(() => {
            let done = false
            const show = () => {
                if (done) return
                done = true
                all(mark).forEach((el) => el.classList.add("fl-font-ok"))
            }
            const timer = setTimeout(show, 1200)
            const fonts = (document as any).fonts
            if (!fonts) show()
            else
                Promise.all([fonts.load('400 1em "Instrument Serif"'), fonts.load('italic 400 1em "Instrument Serif"')])
                    .then(show, show)
            return () => clearTimeout(timer)
        }, [mark])
        return (
            <>
                <style>{`@keyframes flFontShow{to{visibility:visible}}.${mark}:not(.fl-font-ok){visibility:hidden;animation:flFontShow 0s linear 1.2s forwards}html[data-firstlook-motion] .${mark}{visibility:visible}`}</style>
                <Component {...withMark(props, mark)} />
            </>
        )
    }
}
