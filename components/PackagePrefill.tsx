import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

// Form Prefill (file name kept as PackagePrefill for older remixes).
// Reads the link the visitor arrived from and fills the enquiry form:
//   /enquire#package-feature            → picks "Feature" in the Package select
//   /enquire#date-2027-05               → sets the date field to 1 May 2027 (or a full date: date-2027-05-14)
//   /enquire#package-feature&addons=Drone|Super%208&total=4550&deposit=1365&pct=30
//                                       → package + a short estimate note, sent with the form as "Estimate"
// Also works with ?package=Feature. Shows a small note above the fields only when something was filled.

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function PackagePrefill(props) {
    const { fieldName, dateField, estimateField, textColor, lineColor, style } = props
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const [note, setNote] = React.useState("")
    const [estimate, setEstimate] = React.useState("")

    React.useEffect(() => {
        if (isCanvas) return
        const read = () => {
            const q = new URLSearchParams(window.location.search)
            const raw = decodeURIComponent(window.location.hash.replace(/^#/, ""))
            const kv: Record<string, string> = {}
            let pkg = q.get("package") || ""
            let date = q.get("date") || ""
            for (const p of raw.split("&")) {
                const m = p.match(/^package-([\w-]+)$/i)
                const d = p.match(/^date-(\d{4}-\d{2}(?:-\d{2})?)$/)
                if (m) pkg = m[1]
                else if (d) date = d[1]
                else if (p.includes("=")) {
                    const [k, ...v] = p.split("=")
                    kv[k.toLowerCase()] = v.join("=")
                }
            }
            return { pkg: pkg.replace(/-/g, " ").trim().toLowerCase(), date, kv }
        }
        const setValue = (el: HTMLInputElement | HTMLSelectElement, value: string) => {
            const proto = el instanceof HTMLSelectElement ? HTMLSelectElement.prototype : HTMLInputElement.prototype
            const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set
            setter ? setter.call(el, value) : (el.value = value)
            el.dispatchEvent(new Event("input", { bubbles: true }))
            el.dispatchEvent(new Event("change", { bubbles: true }))
        }
        const longDate = (iso: string) =>
            new Date(iso + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
        const money = (n: string) => "€" + Number(n).toLocaleString("en-GB")

        const apply = () => {
            const { pkg, date, kv } = read()
            const lines: string[] = []
            let pending = false
            let pkgTitle = ""
            if (pkg) {
                const sel = document.querySelector(`select[name="${fieldName}"]`) as HTMLSelectElement | null
                if (!sel) pending = true
                else {
                    const opt = Array.from(sel.options).find((o) => o.value.toLowerCase() === pkg || o.text.toLowerCase() === pkg)
                    if (opt) {
                        setValue(sel, opt.value)
                        pkgTitle = opt.text
                    }
                }
            }
            if (date) {
                const input = document.querySelector(`input[name="${dateField}"]`) as HTMLInputElement | null
                if (!input) pending = true
                else {
                    const full = date.length === 7 ? date + "-01" : date
                    setValue(input, full)
                    lines.push(
                        date.length === 7
                            ? `Date set to ${longDate(full)} from our example availability. Change it to your exact day.`
                            : `Date set to ${longDate(full)} from our example availability.`
                    )
                }
            }
            const addons = (kv.addons || "").split("|").map((s) => s.trim()).filter(Boolean)
            if (pkgTitle && (addons.length || kv.total)) {
                let est = pkgTitle + (addons.length ? " + " + addons.join(", ") : "")
                if (kv.total) est += ` · estimate from ${money(kv.total)}`
                if (kv.deposit) est += `, deposit ${money(kv.deposit)}${kv.pct ? ` (${kv.pct}%)` : ""}`
                setEstimate(est)
                lines.unshift(`From your estimate: ${est}. We confirm the final price in your quote.`)
            } else setEstimate("")
            setNote(lines.join(" "))
            return !pending
        }
        let tries = 0
        const t = window.setInterval(() => {
            if (apply() || ++tries > 40) window.clearInterval(t)
        }, 100)
        const onHash = () => apply()
        window.addEventListener("hashchange", onHash)
        return () => {
            window.clearInterval(t)
            window.removeEventListener("hashchange", onHash)
        }
    }, [fieldName, dateField, isCanvas])

    if (isCanvas) {
        return (
            <div style={{ ...style, width: "100%", font: "500 10px/1.3 sans-serif", color: "#9C968C", padding: 4, border: "1px dashed #9C968C", borderRadius: 4, boxSizing: "border-box" }}>
                Form prefill (shows a note only when a link filled the form)
            </div>
        )
    }
    if (!note && !estimate) return null
    return (
        <div style={{ ...style, width: "100%" }}>
            {estimate ? <input type="hidden" name={estimateField} value={estimate} /> : null}
            {note ? (
                <p
                    role="status"
                    style={{
                        margin: 0,
                        padding: "12px 14px",
                        border: `1px solid ${lineColor}`,
                        borderRadius: 4,
                        color: textColor,
                        fontFamily: '"Instrument Sans", "Instrument Sans Placeholder", sans-serif',
                        fontSize: 14,
                        fontWeight: 450,
                        lineHeight: 1.5,
                        boxSizing: "border-box",
                    }}
                >
                    {note}
                </p>
            ) : null}
        </div>
    )
}

PackagePrefill.displayName = "Form Prefill"
PackagePrefill.defaultProps = {
    fieldName: "Package",
    dateField: "Wedding date",
    estimateField: "Estimate",
    textColor: "#9C968C",
    lineColor: "rgba(156,150,140,0.5)",
}

addPropertyControls(PackagePrefill, {
    fieldName: { type: ControlType.String, title: "Package field", defaultValue: "Package", description: "Name of the Package select. Package buttons link to /enquire#package-<option>." },
    dateField: { type: ControlType.String, title: "Date field", defaultValue: "Wedding date", description: "Name of the date input. Availability rows link to /enquire#date-2027-05." },
    estimateField: { type: ControlType.String, title: "Estimate field", defaultValue: "Estimate", description: "Sent with the form when a visitor comes from the Package Calculator." },
    textColor: { type: ControlType.Color, title: "Text", defaultValue: "#9C968C" },
    lineColor: { type: ControlType.Color, title: "Line", defaultValue: "rgba(156,150,140,0.5)" },
})
