import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

// Menu Helper: lives inside the header's open phone-menu variant (invisible).
// While the menu is open it locks page scroll, closes the menu with Esc,
// and keeps keyboard focus inside the menu. Closing is done by clicking
// the menu's own Close button, so Framer's variant logic stays in charge.

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */
export default function MenuHelper({ closeLabel }) {
    const ref = React.useRef<HTMLDivElement>(null)
    React.useEffect(() => {
        if (RenderTarget.current() === RenderTarget.canvas) return
        const root = ref.current?.closest("header") || ref.current?.parentElement
        const html = document.documentElement
        const prev = html.style.overflow
        html.style.overflow = "hidden"
        const lenis = (window as any).__lenis
        lenis?.stop?.()
        const closeBtn = () => root?.querySelector(`[aria-label="${closeLabel}"]`) as HTMLElement | null
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                e.preventDefault()
                const el = closeBtn()
                if (!el) return
                // Framer taps listen to pointer events, so send a full tap.
                const o = { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true, pointerType: "mouse" }
                el.dispatchEvent(new PointerEvent("pointerdown", o))
                el.dispatchEvent(new PointerEvent("pointerup", o))
                el.click()
                setTimeout(() => (document.querySelector('[aria-label="Open menu"]') as HTMLElement | null)?.focus(), 50)
            }
            if (e.key === "Tab" && root) {
                const f = Array.from(root.querySelectorAll<HTMLElement>("a[href],button,[tabindex='0']")).filter((el) => el.offsetParent !== null)
                if (!f.length) return
                const first = f[0], last = f[f.length - 1]
                if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
                else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
            }
        }
        document.addEventListener("keydown", onKey)
        return () => {
            document.removeEventListener("keydown", onKey)
            html.style.overflow = prev
            lenis?.start?.()
        }
    }, [closeLabel])

    if (RenderTarget.current() === RenderTarget.canvas)
        return <div ref={ref} style={{ font: "500 10px/1.3 sans-serif", color: "#9C968C", border: "1px dashed #9C968C", borderRadius: 4, padding: 2 }}>menu helper</div>
    return <div ref={ref} aria-hidden="true" style={{ width: 0, height: 0, overflow: "hidden" }} />
}

MenuHelper.displayName = "Menu Helper"
MenuHelper.defaultProps = { closeLabel: "Close menu" }

addPropertyControls(MenuHelper, {
    closeLabel: { type: ControlType.String, title: "Close label", defaultValue: "Close menu", description: "Must match the aria-label of the menu's Close button." },
})
