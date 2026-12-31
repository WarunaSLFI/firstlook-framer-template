import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

// Form Prefill (file name kept as PackagePrefill for older remixes).
// Reads the link the visitor arrived from and fills the enquiry form:
//   /enquire#package-feature            → picks "Feature" in the Package select
//   /enquire#month=May%202027           → notes the month (sent as "Preferred month"); the visitor picks the exact day
//   /enquire#date-2027-05-14            → sets a full, valid date (impossible dates like 31 February are ignored)
//   /enquire#package-feature&addons=Drone|Super%208&total=4550&deposit=1365&pct=30
//                                       → package + a short estimate note, sent with the form as "Estimate"
// Fields are split first, then each value is decoded, so names with "&" arrive intact.
// The estimate is cleared as soon as the visitor picks a different package.
// Also works with ?package=Feature. Shows a small note above the fields only when something was filled.
// The closing band of the page layout is hidden on the page that holds this component (control "Closing band"):
// the visitor is already at the form. The rule comes and goes with the page, so it also works when the visitor
// moves from page to page and the layout stays.
// On the enquiry page itself, a link to this same page (the header button, the phone menu button) scrolls to the form.

// A plain click on a link to the page we are already on (Framer marks it) goes to the form.
// Links with a #hash, links inside the form, and cmd / ctrl / shift / middle clicks are left alone.
function sameLinkToForm(e: MouseEvent, fieldName: string) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return false
    const target = e.target as Element | null
    const link = target && target.closest ? (target.closest("a[data-framer-page-link-current]") as HTMLAnchorElement | null) : null
    if (!link || (link.getAttribute("href") || "").includes("#") || link.target === "_blank") return false
    const field = document.querySelector('select[name="' + fieldName + '"]')
    const form = (field && field.closest("form")) || document.querySelector("main form") || document.querySelector("form")
    if (!form || form.contains(link)) return false
    e.preventDefault()
    e.stopPropagation()
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.getAttribute("data-firstlook-motion") === "paused"
    const top = Math.max(0, form.getBoundingClientRect().top + window.scrollY - 104)
    const lenis = (window as any).__lenis
    if (lenis && lenis.scrollTo) lenis.scrollTo(top, { immediate: still })
    else window.scrollTo({ top, behavior: still ? "auto" : "smooth" })
    // keyboard and mouse visitors land in the first field; on touch screens the keyboard stays closed
    const first = form.querySelector("input:not([type=hidden]), select, textarea") as HTMLElement | null
    if (first && !window.matchMedia("(pointer: coarse)").matches) first.focus({ preventScroll: true })
    return true
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function PackagePrefill(props) {
    const { fieldName, dateField, estimateField, monthField, hideBand, textColor, lineColor, style } = props
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const [note, setNote] = React.useState("")
    const [estimate, setEstimate] = React.useState("")
    const [month, setMonth] = React.useState("")

    React.useEffect(() => {
        if (isCanvas) return
        const dec = (v: string) => {
            try {
                return decodeURIComponent(v.replace(/\+/g, " "))
            } catch {
                return v
            }
        }
        const read = () => {
            const q = new URLSearchParams(window.location.search)
            const raw = window.location.hash.replace(/^#/, "")
            const kv: Record<string, string> = {}
            let pkg = q.get("package") || ""
            let date = q.get("date") || ""
            let mon = q.get("month") || ""
            // split first, decode each part after
            for (const part of raw.split("&")) {
                if (!part) continue
                const eq = part.indexOf("=")
                if (eq > 0) {
                    kv[dec(part.slice(0, eq)).toLowerCase()] = dec(part.slice(eq + 1))
                    continue
                }
                const p = dec(part)
                const m = p.match(/^package-([\w-]+)$/i)
                const d = p.match(/^date-(\d{4}-\d{2}(?:-\d{2})?)$/)
                if (m) pkg = m[1]
                else if (d) date = d[1]
            }
            if (kv.package) pkg = kv.package
            if (kv.month) mon = kv.month
            if (kv.date) date = kv.date
            return { pkg: pkg.replace(/-/g, " ").trim().toLowerCase(), date, mon: mon.trim(), kv }
        }
        // a real calendar date, or "" (31 February → "")
        const validDate = (v: string) => {
            const m = v.match(/^(\d{4})-(\d{2})-(\d{2})$/)
            if (!m) return ""
            const y = +m[1], mo = +m[2], d = +m[3]
            const dt = new Date(Date.UTC(y, mo - 1, d))
            return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d ? v : ""
        }
        const monthLabel = (v: string) => {
            const m = v.match(/^(\d{4})-(\d{2})$/)
            if (!m || +m[2] < 1 || +m[2] > 12) return ""
            return new Date(Date.UTC(+m[1], +m[2] - 1, 15)).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" })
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

        let chosenPkg = "" // option value we set from the estimate link
        const apply = () => {
            const { pkg, date, mon, kv } = read()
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
                        if (sel.value === opt.value) pkgTitle = opt.text
                    }
                }
            }
            // month or season from the availability list: a note only, the visitor picks the day
            let monthText = mon
            if (!monthText && date && date.length === 7) monthText = monthLabel(date)
            if (monthText) lines.push(`You picked ${monthText} from our example availability. Choose your exact day in the date field.`)
            setMonth(monthText)
            // a full date: only if it is a real date and the field took it
            const full = date && date.length === 10 ? validDate(date) : ""
            if (full) {
                const input = document.querySelector(`input[name="${dateField}"]`) as HTMLInputElement | null
                if (!input) pending = true
                else {
                    setValue(input, full)
                    if (input.value === full) lines.push(`Date set to ${longDate(full)}. Change it if your plans move.`)
                }
            }
            const addons = (kv.addons || "").split("|").map((s) => s.trim()).filter(Boolean)
            if (pkgTitle && (addons.length || kv.total)) {
                let est = pkgTitle + (addons.length ? " + " + addons.join(", ") : "")
                if (kv.total && !isNaN(+kv.total)) est += ` · estimate from ${money(kv.total)}`
                if (kv.deposit && !isNaN(+kv.deposit)) est += `, deposit ${money(kv.deposit)}${kv.pct ? ` (${kv.pct}%)` : ""}`
                chosenPkg = pkgTitle
                setEstimate(est)
                lines.unshift(`From your estimate: ${est}. We confirm the final price in your quote.`)
            } else {
                chosenPkg = ""
                setEstimate("")
            }
            setNote(lines.join(" "))
            return !pending
        }
        // a different package makes the estimate wrong: drop it (note and hidden field)
        const onChange = (e: Event) => {
            const sel = e.target as HTMLSelectElement
            if (!(sel instanceof HTMLSelectElement) || sel.name !== fieldName || !chosenPkg) return
            const text = sel.options[sel.selectedIndex]?.text || ""
            if (text === chosenPkg) return
            chosenPkg = ""
            setEstimate("")
            setNote((n) => n.replace(/^From your estimate:.*?We confirm the final price in your quote\.\s*/, ""))
        }
        document.addEventListener("change", onChange, true)
        let tries = 0
        const t = window.setInterval(() => {
            if (apply() || ++tries > 40) window.clearInterval(t)
        }, 100)
        const onHash = () => apply()
        window.addEventListener("hashchange", onHash)
        return () => {
            window.clearInterval(t)
            window.removeEventListener("hashchange", onHash)
            document.removeEventListener("change", onChange, true)
        }
    }, [fieldName, dateField, isCanvas])

    React.useEffect(() => {
        if (isCanvas) return
        const onClick = (e: MouseEvent) => sameLinkToForm(e, fieldName)
        // On window, not document: a published Framer site delays click listeners on document,
        // and then it is too late to stop the link from jumping to the top of the page.
        window.addEventListener("click", onClick, true)
        return () => window.removeEventListener("click", onClick, true)
    }, [fieldName, isCanvas])

    if (isCanvas) {
        return (
            <div style={{ ...style, width: "100%", font: "400 10px/1.3 sans-serif", color: "#9C968C", padding: 4, border: "1px dashed #9C968C", borderRadius: 4, boxSizing: "border-box" }}>
                Form prefill (shows a note only when a link filled the form)
            </div>
        )
    }
    const band = hideBand !== false ? <style>{'[data-framer-name="CTA Band"]{display:none!important}'}</style> : null
    if (!note && !estimate && !month) return band
    return (
        <div style={{ ...style, width: "100%" }}>
            {band}
            {estimate ? <input type="hidden" name={estimateField} value={estimate} /> : null}
            {month ? <input type="hidden" name={monthField} value={month} /> : null}
            {note ? (
                <p
                    role="status"
                    style={{
                        margin: 0,
                        padding: "12px 14px",
                        border: `1px solid ${lineColor}`,
                        borderRadius: 4,
                        color: textColor,
                        fontFamily: 'var(--fl-text-font, "Lato", sans-serif)',
                        fontSize: 15,
                        fontWeight: 400,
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
    monthField: "Preferred month",
    hideBand: true,
    textColor: "#9C968C",
    lineColor: "rgba(156,150,140,0.5)",
}

addPropertyControls(PackagePrefill, {
    fieldName: { type: ControlType.String, title: "Package field", defaultValue: "Package", description: "Name of the Package select. Package buttons link to /enquire#package-<option>." },
    dateField: { type: ControlType.String, title: "Date field", defaultValue: "Wedding date", description: "Name of the date input. Filled only by a full, valid date (#date-2027-05-14)." },
    monthField: { type: ControlType.String, title: "Month field", defaultValue: "Preferred month", description: "Sent with the form when a visitor picks a month or season in the Availability List." },
    estimateField: { type: ControlType.String, title: "Estimate field", defaultValue: "Estimate", description: "Sent with the form when a visitor comes from the Package Calculator." },
    hideBand: { type: ControlType.Boolean, title: "Closing band", defaultValue: true, enabledTitle: "Hide", disabledTitle: "Show", description: "The closing band of the page layout (layer CTA Band) on this page." },
    textColor: { type: ControlType.Color, title: "Text", defaultValue: "#9C968C" },
    lineColor: { type: ControlType.Color, title: "Line", defaultValue: "rgba(156,150,140,0.5)" },
})
