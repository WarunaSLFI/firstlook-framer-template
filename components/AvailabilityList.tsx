import * as React from "react"
import { addPropertyControls, ControlType, Link } from "framer"

/**
 * Availability List: month rows with a status. Rows marked "Open" link to the enquiry form
 * and carry the month or season over as a note (e.g. /enquire#month=May%202027); the visitor
 * then picks the exact day. A full date (2027-05-14) also fills the date field. Booked rows are plain text.
 * Pair it with Form Prefill inside the form.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function AvailabilityList(props) {
    const { rows, formLink, actionLabel, textColor, mutedColor, lineColor, style } = props
    const [hover, setHover] = React.useState(-1)
    const label: React.CSSProperties = {
        fontFamily: '"Instrument Sans", "Instrument Sans Placeholder", sans-serif',
        fontSize: 12,
        fontWeight: 500,
        lineHeight: 1.4,
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        color: mutedColor,
        margin: 0,
    }
    const month: React.CSSProperties = {
        fontFamily: '"Instrument Sans", "Instrument Sans Placeholder", sans-serif',
        fontWeight: 450,
        lineHeight: 1.65,
        color: textColor,
        margin: 0,
        flex: "1 1 auto",
        minWidth: 0,
    }
    const list = rows || []
    return (
        <ul style={{ ...style, listStyle: "none", margin: 0, padding: 0, width: "100%", borderBottom: `1px solid ${lineColor}` }}>
            <style>{`.fl-av .fl-av-m{font-size:17px}@media (min-width:1200px){.fl-av .fl-av-m{font-size:18px}}.fl-av a:focus-visible{outline:2px solid ${textColor};outline-offset:2px;border-radius:4px}.fl-av .fl-av-arrow{display:inline-block;width:14px;transition:transform .3s cubic-bezier(.22,1,.36,1)}@media (hover:hover){.fl-av a:hover .fl-av-arrow{transform:translateX(3px)}}@media (prefers-reduced-motion:reduce){.fl-av .fl-av-arrow{transition:none}}`}</style>
            {list.map((r, i) => {
                const open = !!r.open && !!r.month
                const rowStyle: React.CSSProperties = {
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    padding: "22px 0",
                    borderTop: `1px solid ${lineColor}`,
                    color: "inherit",
                    textDecoration: "none",
                    minHeight: 44,
                    boxSizing: "border-box",
                }
                const inner = (
                    <>
                        <span className="fl-av-m" style={{ ...month, opacity: open && hover === i ? 0.6 : 1, transition: "opacity .3s" }}>{r.month}</span>
                        <span style={{ ...label, textAlign: "right" }}>{r.status}</span>
                        <span aria-hidden style={{ ...label, width: 14, flex: "0 0 14px", color: open ? textColor : "transparent" }}>
                            <span className="fl-av-arrow">→</span>
                        </span>
                    </>
                )
                return (
                    <li key={i} className="fl-av" style={{ margin: 0 }}>
                        {open ? (
                            <Link href={`${formLink}#month=${encodeURIComponent(r.month)}${/^\d{4}-\d{2}-\d{2}$/.test(r.date || "") ? `&date-${r.date}` : ""}`}>
                            <a
                                href={`${formLink}#month=${encodeURIComponent(r.month)}${/^\d{4}-\d{2}-\d{2}$/.test(r.date || "") ? `&date-${r.date}` : ""}`}
                                style={rowStyle}
                                onMouseEnter={() => setHover(i)}
                                onMouseLeave={() => setHover(-1)}
                                aria-label={`${r.month}, ${r.status}. ${actionLabel}`}
                            >
                                {inner}
                            </a>
                            </Link>
                        ) : (
                            <div style={rowStyle}>{inner}</div>
                        )}
                    </li>
                )
            })}
        </ul>
    )
}

AvailabilityList.displayName = "Availability List"
AvailabilityList.defaultProps = {
    rows: [
        { month: "May 2027", status: "1 date left", open: true, date: "2027-05" },
        { month: "June 2027", status: "Booked", open: false, date: "2027-06" },
    ],
    formLink: "/enquire",
    actionLabel: "Ask about this month",
    textColor: "#F2EEE7",
    mutedColor: "#9C968C",
    lineColor: "rgba(242,238,231,0.14)",
}

addPropertyControls(AvailabilityList, {
    rows: {
        type: ControlType.Array,
        title: "Rows",
        maxCount: 24,
        control: {
            type: ControlType.Object,
            controls: {
                month: { type: ControlType.String, title: "Month", defaultValue: "May 2027" },
                status: { type: ControlType.String, title: "Status", defaultValue: "1 date left" },
                open: { type: ControlType.Boolean, title: "Open", defaultValue: true, description: "Open rows link to the form and carry this month over as a note." },
                date: { type: ControlType.String, title: "Exact date", defaultValue: "", placeholder: "2027-05-14 (optional)", description: "Optional. Only a full date fills the form's date field; otherwise the visitor picks the day." },
            },
        },
    },
    formLink: { type: ControlType.String, title: "Form page", defaultValue: "/enquire" },
    actionLabel: { type: ControlType.String, title: "Screen reader", defaultValue: "Ask about this month" },
    textColor: { type: ControlType.Color, title: "Text", defaultValue: "#F2EEE7" },
    mutedColor: { type: ControlType.Color, title: "Status", defaultValue: "#9C968C" },
    lineColor: { type: ControlType.Color, title: "Lines", defaultValue: "rgba(242,238,231,0.14)" },
})
