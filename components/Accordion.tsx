import { forwardRef, useCallback, useEffect, useId, useRef, type ComponentType } from "react"

// FAQ Item: links each question button to its answer (aria-controls / aria-labelledby)
// with ids that stay unique when the item is used many times on a page, and lets Space toggle it.
export function withAccordion(Component: ComponentType<any>): ComponentType<any> {
    return forwardRef<any, any>(function AccordionOverride(props, ref) {
        const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "")
        const local = useRef<HTMLElement | null>(null)
        const setRef = useCallback(
            (el: HTMLElement | null) => {
                local.current = el
                if (typeof ref === "function") ref(el)
                else if (ref) (ref as any).current = el
            },
            [ref]
        )
        useEffect(() => {
            const root = local.current
            if (!root) return
            const button = root.querySelector<HTMLElement>("button[aria-expanded]")
            const panel = root.querySelector<HTMLElement>('[data-framer-name="Answer Wrap"]')
            if (!button || !panel) return
            button.id = "faq-q-" + uid
            panel.id = "faq-a-" + uid
            button.setAttribute("aria-controls", panel.id)
            panel.setAttribute("role", "region")
            panel.setAttribute("aria-labelledby", button.id)
            // Enter already toggles; make Space do the same, like a native button.
            const relay = (type: string) => (e: KeyboardEvent) => {
                if (e.key !== " " && e.key !== "Spacebar") return
                e.preventDefault()
                if (type === "keydown" && e.repeat) return
                button.dispatchEvent(new KeyboardEvent(type, { key: "Enter", code: "Enter", bubbles: true }))
            }
            const down = relay("keydown")
            const up = relay("keyup")
            button.addEventListener("keydown", down)
            button.addEventListener("keyup", up)
            return () => {
                button.removeEventListener("keydown", down)
                button.removeEventListener("keyup", up)
            }
        })
        return <Component {...props} ref={setRef} />
    })
}
