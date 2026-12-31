import * as React from "react"
import { addPropertyControls, ControlType, Link, RenderTarget } from "framer"

// Links on the same page that go to the calculator: any link to #estimate, or a link layer with this name.
const TO_ESTIMATE = 'a[href$="#estimate"], [data-framer-name^="Calculate your estimate"]'

/**
 * Package Calculator: pick a package and add-ons, see an estimate and the deposit.
 * "Enquire with this" opens the form with the package picked and the estimate noted
 * (needs Form Prefill inside the form). Prices live in these controls only.
 * Turn "Show prices" off to match Package Cards when card prices are hidden.
 * The link "Calculate your estimate" on the same page scrolls to the section this component is in.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function PackageCalculator(props) {
    const { packages, addons, depositPercent, showPrices, formLink, buttonLabel, note, hiddenNote, textColor, mutedColor, lineColor, accentColor, buttonFill, buttonText, style } = props
    const pk = packages || []
    const ad = addons || []
    const uid = React.useId().replace(/:/g, "")
    const root = React.useRef<HTMLDivElement>(null)
    React.useEffect(() => {
        if (RenderTarget.current() === RenderTarget.canvas) return
        // We scroll by ourselves: the preview may not know the name "estimate" and would jump to the top of the page.
        // On window, not document: a published site delays click listeners on document.
        const onClick = (e: MouseEvent) => {
            if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
            const from = e.target as Element | null
            const section = root.current && ((root.current.closest("section") as HTMLElement | null) || root.current)
            if (!section || !from || !from.closest || !from.closest(TO_ESTIMATE)) return
            e.preventDefault()
            e.stopPropagation()
            const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.getAttribute("data-firstlook-motion") === "paused"
            const air = parseFloat(getComputedStyle(section).scrollMarginTop) || 0
            const top = Math.max(0, section.getBoundingClientRect().top + window.scrollY - air)
            const lenis = (window as any).__lenis
            if (lenis && lenis.scrollTo) lenis.scrollTo(top, { immediate: still })
            else window.scrollTo({ top, behavior: still ? "auto" : "smooth" })
            // The next Tab starts in this section, also for screen readers.
            const title = (section.querySelector("h1, h2, h3") as HTMLElement | null) || section
            if (!title.hasAttribute("tabindex")) title.setAttribute("tabindex", "-1")
            title.style.outline = "none"
            title.focus({ preventScroll: true })
        }
        window.addEventListener("click", onClick, true)
        return () => window.removeEventListener("click", onClick, true)
    }, [])
    const [pick, setPick] = React.useState(Math.min(1, Math.max(0, pk.length - 1)))
    const [chosen, setChosen] = React.useState<Record<number, number>>({})
    const current = pk[pick] || { name: "", price: 0, includes: "" }
    const included = (name: string) =>
        (current.includes || "")
            .split(",")
            .map((s: string) => s.trim().toLowerCase())
            .filter(Boolean)
            .includes(name.trim().toLowerCase())

    const lines = ad
        .map((a, i) => ({ a, i, qty: included(a.name) ? 0 : chosen[i] || 0 }))
        .filter((l) => l.qty > 0)
    const total = (current.price || 0) + lines.reduce((s, l) => s + (l.a.price || 0) * l.qty, 0)
    const pct = Math.max(0, Math.min(100, depositPercent || 0))
    const deposit = Math.round((total * pct) / 100)
    const euro = (n: number) => "€" + n.toLocaleString("en-GB")

    const addonNames = lines.map((l) => (l.a.perHour ? `${l.a.name} ×${l.qty}` : l.a.name))
    const hash = [
        `package=${encodeURIComponent(current.name || "")}`,
        addonNames.length ? `addons=${encodeURIComponent(addonNames.join("|"))}` : "",
        showPrices ? `total=${total}` : "",
        showPrices && pct ? `deposit=${deposit}&pct=${pct}` : "",
    ]
        .filter(Boolean)
        .join("&")

    const font = 'var(--fl-text-font, "Lato", sans-serif)'
    const serif = '"Instrument Serif", "Instrument Serif Placeholder", serif'
    const label: React.CSSProperties = { fontFamily: font, fontSize: 13, fontWeight: 400, lineHeight: 1.4, letterSpacing: "0.15em", textTransform: "uppercase", color: mutedColor, margin: 0, padding: 0 }
    const body: React.CSSProperties = { fontFamily: font, fontSize: 16, fontWeight: 400, lineHeight: 1.5, color: textColor, margin: 0 }
    const small: React.CSSProperties = { ...body, fontSize: 15, color: mutedColor }
    const box = (on: boolean): React.CSSProperties => ({
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "12px 14px",
        minHeight: 48,
        border: `1px solid ${on ? accentColor : lineColor}`,
        borderRadius: 4,
        boxSizing: "border-box",
        cursor: "pointer",
        transition: "border-color .3s cubic-bezier(.22,1,.36,1)",
    })
    const mark = (on: boolean, round: boolean): React.CSSProperties => ({
        width: 16,
        height: 16,
        flex: "0 0 16px",
        borderRadius: round ? 8 : 3,
        border: `1px solid ${on ? accentColor : mutedColor}`,
        background: on ? accentColor : "transparent",
        boxSizing: "border-box",
    })
    const sr: React.CSSProperties = { position: "absolute", width: 1, height: 1, margin: -1, padding: 0, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap", border: 0 }

    const step = (i: number, d: number) =>
        setChosen((c) => ({ ...c, [i]: Math.max(0, Math.min(6, (c[i] || 0) + d)) }))

    return (
        <div ref={root} className={`fl-calc-${uid}`} style={{ ...style, width: "100%", containerType: "inline-size", color: textColor, boxSizing: "border-box" }}>
            {/* One or two columns is decided in CSS by the width of this box, so the height is right from the first frame
                and links to a place further down the page (/packages#faq) land in the right spot. */}
            <style>{`.fl-calc-${uid} .fl-cols{display:grid;grid-template-columns:minmax(0,1fr);gap:32px}
.fl-calc-${uid} .fl-packs,.fl-calc-${uid} .fl-adds{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}
.fl-calc-${uid} .fl-sum{padding:24px}
@container (min-width:760px){.fl-calc-${uid} .fl-cols{grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:48px}.fl-calc-${uid} .fl-packs{grid-template-columns:repeat(${Math.max(1, pk.length)},minmax(0,1fr))}.fl-calc-${uid} .fl-adds{grid-template-columns:repeat(2,minmax(0,1fr))}.fl-calc-${uid} .fl-sum{padding:32px}}
.fl-calc-${uid} input:focus-visible + span, .fl-calc-${uid} button:focus-visible, .fl-calc-${uid} a:focus-visible{outline:2px solid ${textColor};outline-offset:2px}
.fl-calc-${uid} .fl-arrow{display:inline-block;width:14px;transition:transform .3s cubic-bezier(.22,1,.36,1)}
.fl-calc-${uid} .fl-u{background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;transition:background-size .4s cubic-bezier(.22,1,.36,1)}
@media (hover:hover){.fl-calc-${uid} a:hover .fl-arrow{transform:translate(2px,-2px)}.fl-calc-${uid} a:hover .fl-u{background-size:100% 1px}.fl-calc-${uid} label:hover>span:first-of-type{border-color:${accentColor}}}
@media (prefers-reduced-motion:reduce){.fl-calc-${uid} *{transition:none!important}}`}</style>

            <div className="fl-cols">
            <div style={{ display: "flex", flexDirection: "column", gap: 32, minWidth: 0 }}>
                <fieldset style={{ border: 0, margin: 0, padding: 0, minWidth: 0 }}>
                    <legend style={{ ...label, marginBottom: 14 }}>Package</legend>
                    <div className="fl-packs">
                        {pk.map((p, i) => (
                            <label key={i} style={{ ...box(i === pick), position: "relative" }}>
                                <input type="radio" name={`pk-${uid}`} checked={i === pick} onChange={() => setPick(i)} style={sr} />
                                <span aria-hidden style={mark(i === pick, true)} />
                                <span style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
                                    <span style={body}>{p.name}</span>
                                    {showPrices ? <span style={small}>from {euro(p.price || 0)}</span> : null}
                                </span>
                            </label>
                        ))}
                    </div>
                </fieldset>

                <fieldset style={{ border: 0, margin: 0, padding: 0, minWidth: 0 }}>
                    <legend style={{ ...label, marginBottom: 14 }}>Add-ons</legend>
                    <div className="fl-adds">
                        {ad.map((a, i) => {
                            const inc = included(a.name)
                            const price = showPrices ? (a.perHour ? `${euro(a.price || 0)} / hour` : euro(a.price || 0)) : ""
                            if (a.perHour) {
                                const q = chosen[i] || 0
                                return (
                                    <div key={i} style={{ ...box(q > 0), cursor: "default", justifyContent: "space-between" }}>
                                        <span style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
                                            <span style={body} id={`ad-${uid}-${i}`}>{a.name}</span>
                                            {price ? <span style={small}>{price}</span> : null}
                                        </span>
                                        <span style={{ display: "flex", alignItems: "center", gap: 6 }} role="group" aria-labelledby={`ad-${uid}-${i}`}>
                                            <button type="button" onClick={() => step(i, -1)} disabled={q === 0} aria-label={a.name.toLowerCase().includes("hour") ? "Remove one extra hour" : `Remove one hour of ${a.name}`} style={{ width: 44, height: 44, border: `1px solid ${lineColor}`, borderRadius: 4, background: "transparent", color: textColor, font: `400 18px/1 ${font}`, cursor: q === 0 ? "default" : "pointer", opacity: q === 0 ? 0.4 : 1 }}>−</button>
                                            <span aria-live="polite" style={{ ...body, minWidth: 22, textAlign: "center" }}>{q}</span>
                                            <button type="button" onClick={() => step(i, 1)} disabled={q >= 6} aria-label={a.name.toLowerCase().includes("hour") ? "Add one extra hour" : `Add one hour of ${a.name}`} style={{ width: 44, height: 44, border: `1px solid ${lineColor}`, borderRadius: 4, background: "transparent", color: textColor, font: `400 18px/1 ${font}`, cursor: q >= 6 ? "default" : "pointer", opacity: q >= 6 ? 0.4 : 1 }}>+</button>
                                        </span>
                                    </div>
                                )
                            }
                            const on = inc || (chosen[i] || 0) > 0
                            return (
                                <label key={i} style={{ ...box(on && !inc), position: "relative", cursor: inc ? "default" : "pointer" }}>
                                    <input type="checkbox" checked={on} disabled={inc} onChange={(e) => setChosen((c) => ({ ...c, [i]: e.target.checked ? 1 : 0 }))} style={sr} />
                                    <span aria-hidden style={{ ...mark(on, false), opacity: inc ? 0.5 : 1, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                                        {on ? (
                                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                                <path d="M1.5 5.2 4 7.5 8.5 2.5" stroke={buttonText} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        ) : null}
                                    </span>
                                    <span style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
                                        <span style={body}>{a.name}</span>
                                        <span style={small}>{inc ? `Included in ${current.name}${a.condition ? ` · ${a.condition}` : ""}` : [price, a.condition].filter(Boolean).join(" · ")}</span>
                                    </span>
                                </label>
                            )
                        })}
                    </div>
                </fieldset>
            </div>

            <div className="fl-sum" style={{ alignSelf: "start", border: `1px solid ${lineColor}`, borderRadius: 6, display: "flex", flexDirection: "column", gap: 20, minWidth: 0, boxSizing: "border-box" }}>
                <p style={label}>Your estimate</p>
                <div aria-live="polite" aria-atomic="true" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <p style={{ ...body, fontFamily: serif, fontSize: 30, lineHeight: 1.15, fontWeight: 400 }}>
                        {current.name}
                        {lines.length ? ` + ${lines.length} add-on${lines.length > 1 ? "s" : ""}` : ""}
                    </p>
                    {showPrices ? (
                        <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "1fr auto", rowGap: 10, columnGap: 16 }}>
                            <dt style={small}>Estimate</dt>
                            <dd style={{ ...body, margin: 0, textAlign: "right" }}>from {euro(total)}</dd>
                            {pct ? (
                                <>
                                    <dt style={small}>Deposit to hold your date ({pct}%)</dt>
                                    <dd style={{ ...body, margin: 0, textAlign: "right" }}>{euro(deposit)}</dd>
                                </>
                            ) : null}
                        </dl>
                    ) : (
                        <p style={small}>{hiddenNote}</p>
                    )}
                </div>
                <Link href={`${formLink}#${hash}`}>
                <a href={`${formLink}#${hash}`} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10, minHeight: 48, padding: "12px 22px", borderRadius: 4, background: buttonFill, color: buttonText, textDecoration: "none", fontFamily: font, fontSize: 16, fontWeight: 400, lineHeight: 1.7, boxSizing: "border-box" }}>
                    <span className="fl-u">{buttonLabel}</span>
                    <span aria-hidden className="fl-arrow">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                            <path d="M6 18L13.125 10.875" />
                            <path d="M8.25 6H18V15.75Z" />
                        </svg>
                    </span>
                </a>
                </Link>
                {note ? <p style={{ ...small, fontSize: 14 }}>{note}</p> : null}
            </div>
            </div>
        </div>
    )
}

PackageCalculator.displayName = "Package Calculator"
PackageCalculator.defaultProps = {
    packages: [
        { name: "Highlights", price: 2400, includes: "" },
        { name: "Feature", price: 3600, includes: "Second photographer, Fine-art album, Sunset portraits" },
        { name: "Weekend", price: 5200, includes: "Second photographer, Fine-art album, Sunset portraits" },
    ],
    addons: [
        { name: "Extra hours", price: 300, perHour: true },
        { name: "Second photographer", price: 700, perHour: false },
        { name: "Fine-art album", price: 500, perHour: false },
        { name: "Sunset portraits", price: 350, perHour: false, condition: "if the venue allows" },
        { name: "35mm film", price: 600, perHour: false },
        { name: "Rehearsal dinner", price: 900, perHour: false },
    ],
    depositPercent: 30,
    showPrices: true,
    formLink: "/enquire",
    buttonLabel: "Enquire with this",
    note: "An estimate, not a quote. Travel outside Portugal is quoted separately.",
    hiddenNote: "Prices on request. We send a tailored quote after a short call.",
    textColor: "#F2EEE7",
    mutedColor: "#9C968C",
    lineColor: "rgba(242,238,231,0.14)",
    accentColor: "#C6B299",
    buttonFill: "#F2EEE7",
    buttonText: "#0E0E0D",
}

addPropertyControls(PackageCalculator, {
    showPrices: { type: ControlType.Boolean, title: "Show prices", defaultValue: true, enabledTitle: "Show", disabledTitle: "Hide", description: "Match the Show card prices switch on Package Cards." },
    packages: {
        type: ControlType.Array,
        title: "Packages",
        maxCount: 4,
        control: {
            type: ControlType.Object,
            controls: {
                name: { type: ControlType.String, title: "Name", defaultValue: "Feature", description: "Same as the Package option in the form." },
                price: { type: ControlType.Number, title: "From €", defaultValue: 3600, min: 0, step: 50, displayStepper: true },
                includes: { type: ControlType.String, title: "Includes", defaultValue: "", placeholder: "Sunset portraits, Second photographer", description: "Add-on names already in this package, comma separated." },
            },
        },
    },
    addons: {
        type: ControlType.Array,
        title: "Add-ons",
        maxCount: 10,
        control: {
            type: ControlType.Object,
            controls: {
                name: { type: ControlType.String, title: "Name", defaultValue: "Second photographer" },
                price: { type: ControlType.Number, title: "Price €", defaultValue: 700, min: 0, step: 50, displayStepper: true },
                perHour: { type: ControlType.Boolean, title: "Per hour", defaultValue: false },
                condition: { type: ControlType.String, title: "Condition", defaultValue: "", placeholder: "if the venue allows", description: "Optional. Shown after the price or after \"Included in …\"." },
            },
        },
    },
    depositPercent: { type: ControlType.Number, title: "Deposit %", defaultValue: 30, min: 0, max: 100, step: 5, unit: "%", displayStepper: true },
    formLink: { type: ControlType.String, title: "Form page", defaultValue: "/enquire" },
    buttonLabel: { type: ControlType.String, title: "Button", defaultValue: "Enquire with this" },
    note: { type: ControlType.String, title: "Note", defaultValue: "An estimate, not a quote. Travel outside Portugal is quoted separately.", displayTextArea: true },
    hiddenNote: { type: ControlType.String, title: "No-price note", defaultValue: "Prices on request. We send a tailored quote after a short call.", displayTextArea: true },
    textColor: { type: ControlType.Color, title: "Text", defaultValue: "#F2EEE7" },
    mutedColor: { type: ControlType.Color, title: "Muted", defaultValue: "#9C968C" },
    lineColor: { type: ControlType.Color, title: "Lines", defaultValue: "rgba(242,238,231,0.14)" },
    accentColor: { type: ControlType.Color, title: "Selected", defaultValue: "#C6B299" },
    buttonFill: { type: ControlType.Color, title: "Button fill", defaultValue: "#F2EEE7" },
    buttonText: { type: ControlType.Color, title: "Button text", defaultValue: "#0E0E0D" },
})
