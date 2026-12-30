import { useEffect } from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"
// @ts-ignore URL import is resolved by Framer at runtime
import Lenis from "https://esm.sh/lenis@1.3.4"

/**
 * Smooth Scroll (Lenis). Drop one instance on the layout template.
 * Off when the visitor prefers reduced motion, paused while an overlay or modal is open,
 * and native scrolling stays on touch devices.
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */
export default function SmoothScroll({ smoothness }) {
    useEffect(() => {
        if (typeof window === "undefined" || RenderTarget.current() === RenderTarget.canvas) return
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
        if (mq.matches) return

        const style = document.createElement("style")
        style.textContent =
            "html.lenis,html.lenis body{height:auto}.lenis.lenis-smooth{scroll-behavior:auto!important}.lenis.lenis-smooth [data-lenis-prevent]{overscroll-behavior:contain}.lenis.lenis-stopped{overflow:hidden}"
        document.head.appendChild(style)

        const lenis = new Lenis({ lerp: smoothness, smoothWheel: true, syncTouch: false })
        // Shared so other parts (Back to top) can scroll with Lenis.
        ;(window as any).__lenis = lenis
        let raf = 0
        let left = -1 // where the last glide step put the page
        const loop = (t: number) => {
            // Something else moved the page during a glide (a new page opened at its top, Back, a link to a section):
            // let go of the old target, or the glide would pull the page away again.
            if (lenis.isScrolling === "smooth" && left >= 0 && Math.abs(window.scrollY - left) > 2) {
                lenis.scrollTo(window.scrollY, { immediate: true, force: true })
            }
            lenis.raf(t)
            left = lenis.isScrolling === "smooth" ? window.scrollY : -1
            raf = requestAnimationFrame(loop)
        }
        raf = requestAnimationFrame(loop)

        // Pause while a Framer overlay (lightbox, menu, modal) is open.
        const isModalOpen = () => {
            const overlay = document.getElementById("overlay")
            if (overlay && overlay.childElementCount > 0) return true
            if (document.querySelector('[aria-modal="true"], dialog[open]')) return true
            const o = (document.body.style.overflow || "") + (document.documentElement.style.overflow || "")
            return o.includes("hidden")
        }
        const sync = () => (isModalOpen() ? lenis.stop() : lenis.start())
        // Layers that come and go, and the scroll lock on <html> / <body> (the phone menu sets it).
        // Style changes inside the page (photo slides, the wall) are not watched.
        const mo = new MutationObserver(sync)
        mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-modal", "open"] })
        const lock = new MutationObserver(sync)
        lock.observe(document.body, { attributes: true, attributeFilter: ["style"] })
        lock.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] })

        // Reduced motion switched on during the visit: everything stops, the page scrolls natively.
        const onMq = () => {
            if (!mq.matches) return
            cancelAnimationFrame(raf)
            mo.disconnect()
            lock.disconnect()
            lenis.destroy()
            if ((window as any).__lenis === lenis) delete (window as any).__lenis
        }
        mq.addEventListener("change", onMq)
        return () => {
            cancelAnimationFrame(raf)
            mo.disconnect()
            lock.disconnect()
            mq.removeEventListener("change", onMq)
            lenis.destroy()
            if ((window as any).__lenis === lenis) delete (window as any).__lenis
            style.remove()
        }
    }, [smoothness])

    return <div aria-hidden="true" style={{ width: 1, height: 1, pointerEvents: "none" }} />
}

SmoothScroll.defaultProps = { smoothness: 0.09 }

addPropertyControls(SmoothScroll, {
    smoothness: { type: ControlType.Number, title: "Smoothness", min: 0.04, max: 0.2, step: 0.01, defaultValue: 0.09, description: "Lower is smoother. 0.08–0.1 feels cinematic." },
})
