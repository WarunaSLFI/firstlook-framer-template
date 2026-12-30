import type { ComponentType } from "react"

/**
 * Back to top (code override). Put it on the "Back to top" text in the footer.
 * Smoothly scrolls to the very top: uses Lenis when Smooth Scroll is active, the browser otherwise,
 * and jumps instantly for visitors who prefer reduced motion or pressed "Pause motion". Works with mouse, Enter and Space,
 * then moves keyboard focus to the start of the page content.
 */
const EASE = (t: number) => 1 - Math.pow(1 - t, 4)

function focusTop() {
    const target = (document.querySelector("[data-skip-target]") as HTMLElement) || document.getElementById("main") || document.body
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1")
    target.focus({ preventScroll: true })
}

// "Pause motion" (MotionPause.tsx) is kept for the visit.
function motionPaused() {
    try {
        return sessionStorage.getItem("firstlook-motion") === "paused"
    } catch {
        return false
    }
}

export function scrollToTop() {
    if (typeof window === "undefined") return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const lenis = (window as any).__lenis
    if (!reduce && motionPaused()) {
        if (lenis) {
            lenis.start && lenis.start()
            lenis.scrollTo(0, { immediate: true, force: true })
        } else window.scrollTo({ top: 0, behavior: "auto" })
        focusTop()
        return
    }
    if (lenis && !reduce) {
        lenis.start && lenis.start()
        lenis.scrollTo(0, { duration: 1.2, easing: EASE, force: true, onComplete: focusTop })
        return
    }
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
    focusTop()
}

export function backToTop(Component): ComponentType {
    return (props: any) => (
        <Component
            {...props}
            role="button"
            tabIndex={0}
            aria-label="Back to top"
            style={{ ...props.style, cursor: "pointer" }}
            onClick={(e) => {
                e.preventDefault()
                scrollToTop()
            }}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
                    e.preventDefault()
                    scrollToTop()
                }
            }}
        />
    )
}
