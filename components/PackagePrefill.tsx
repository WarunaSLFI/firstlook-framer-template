import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

// Package Prefill: picks the right option in the inquiry form's "Package" select
// when the visitor arrives from a package button, e.g. /inquire#package-feature
// (also works with /inquire?package=Feature). Invisible on the live site.

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */
export default function PackagePrefill({ fieldName }) {
    React.useEffect(() => {
        const pick = () => {
            const q = new URLSearchParams(window.location.search).get("package")
            const h = (window.location.hash.match(/package-([\w-]+)/i) || [])[1]
            const wanted = (q || h || "").replace(/-/g, " ").trim().toLowerCase()
            if (!wanted) return true
            const sel = document.querySelector(`select[name="${fieldName}"]`) as HTMLSelectElement | null
            if (!sel) return false
            const opt = Array.from(sel.options).find((o) => o.value.toLowerCase() === wanted || o.text.toLowerCase() === wanted)
            if (!opt) return true
            const setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value")?.set
            setter ? setter.call(sel, opt.value) : (sel.value = opt.value)
            sel.dispatchEvent(new Event("input", { bubbles: true }))
            sel.dispatchEvent(new Event("change", { bubbles: true }))
            return true
        }
        let tries = 0
        const t = window.setInterval(() => { if (pick() || ++tries > 40) window.clearInterval(t) }, 100)
        const onHash = () => pick()
        window.addEventListener("hashchange", onHash)
        return () => { window.clearInterval(t); window.removeEventListener("hashchange", onHash) }
    }, [fieldName])

    if (RenderTarget.current() !== RenderTarget.canvas) return null
    return <div style={{ font: "500 10px/1.3 sans-serif", color: "#9C968C", padding: 4, border: "1px dashed #9C968C", borderRadius: 4 }}>Package prefill (invisible)</div>
}

PackagePrefill.displayName = "Package Prefill"
PackagePrefill.defaultProps = { fieldName: "Package" }

addPropertyControls(PackagePrefill, {
    fieldName: { type: ControlType.String, title: "Field name", defaultValue: "Package", description: "Name of the select in the form. Package buttons link to /inquire#package-<option>." },
})
