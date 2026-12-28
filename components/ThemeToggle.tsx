import { useEffect, useState } from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

const KEY = "firstlook-theme"
const STYLE_ID = "firstlook-theme-style"

type Theme = "light" | "dark"

function collectRules(): { light: string; dark: string } {
    let light = ""
    let dark = ""
    for (const sheet of Array.from(document.styleSheets)) {
        if ((sheet.ownerNode as HTMLElement | null)?.id === STYLE_ID) continue
        let rules: CSSRuleList
        try {
            rules = sheet.cssRules
        } catch {
            continue
        }
        for (const rule of Array.from(rules)) {
            const r = rule as any
            if (r.media && /prefers-color-scheme:\s*dark/.test(r.conditionText || r.media.mediaText)) {
                for (const inner of Array.from(r.cssRules) as any[]) {
                    if (inner.style && inner.style.cssText.includes("--token-")) dark += inner.style.cssText
                }
            } else if (r.selectorText && /^(body|:root|html)/.test(r.selectorText) && r.style.cssText.includes("--token-")) {
                // The dark tokens can also be a plain rule, for example body[data-framer-theme="dark"].
                if (/dark/i.test(r.selectorText)) dark += r.style.cssText
                else light += r.style.cssText
            }
        }
    }
    return { light, dark }
}

// Sets the theme. Returns false while the colour rules are not on the page yet.
// The rules are collected on every call: the first call can run before the page styles exist,
// and a style tag built then would stay empty (the icon would change, the colours would not).
function applyTheme(theme: Theme): boolean {
    if (typeof document === "undefined") return false
    const { light, dark } = collectRules()
    const ready = !!(light && dark)
    if (ready) {
        const css =
            'html[data-firstlook-theme="light"] body{' + light + "color-scheme:light;}" +
            'html[data-firstlook-theme="dark"] body{' + dark + "color-scheme:dark;}"
        let tag = document.getElementById(STYLE_ID) as HTMLStyleElement | null
        if (!tag) {
            tag = document.createElement("style")
            tag.id = STYLE_ID
            document.head.appendChild(tag)
        }
        if (tag.textContent !== css) tag.textContent = css
    }
    document.documentElement.setAttribute("data-firstlook-theme", theme)
    return ready
}

function systemTheme(): Theme {
    if (typeof window === "undefined" || !window.matchMedia) return "light"
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"
}

interface Props {
    iconColor: string
    borderColor: string
    hoverColor: string
    size: number
    defaultTheme: "dark" | "light" | "system"
    style?: React.CSSProperties
}

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */
export default function ThemeToggle(props: Props) {
    const { iconColor, borderColor, hoverColor, size, defaultTheme, style } = props
    const [theme, setTheme] = useState<Theme>(defaultTheme === "dark" ? "dark" : "light")
    const [hover, setHover] = useState(false)
    const onCanvas = RenderTarget.current() !== RenderTarget.preview

    useEffect(() => {
        if (onCanvas) return
        let stored: Theme | null = null
        try {
            stored = localStorage.getItem(KEY) as Theme | null
        } catch {}
        const initial = stored === "light" || stored === "dark" ? stored : defaultTheme === "system" ? systemTheme() : defaultTheme
        setTheme(initial)
        if (applyTheme(initial)) return
        // Page styles not there yet: try again for a few seconds, keeping the visitor's latest choice.
        let tries = 0
        const timer = window.setInterval(() => {
            const now = document.documentElement.getAttribute("data-firstlook-theme") === "dark" ? "dark" : "light"
            if (applyTheme(now) || ++tries > 20) window.clearInterval(timer)
        }, 250)
        return () => window.clearInterval(timer)
    }, [onCanvas, defaultTheme])

    const toggle = () => {
        const next: Theme = theme === "dark" ? "light" : "dark"
        setTheme(next)
        if (onCanvas) return
        applyTheme(next)
        try {
            localStorage.setItem(KEY, next)
        } catch {}
    }

    const label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme"

    return (
        <button
            type="button"
            onClick={toggle}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            aria-label={label}
            title={label}
            style={{
                ...style,
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 0,
                margin: 0,
                background: "transparent",
                border: "1px solid " + (hover ? hoverColor : borderColor),
                borderRadius: 4,
                cursor: "pointer",
                color: iconColor,
                transition: "border-color 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
        >
            <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true">
                {theme === "dark" ? (
                    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
                ) : (
                    <g>
                        <circle cx="12" cy="12" r="4" />
                        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
                    </g>
                )}
            </svg>
        </button>
    )
}

ThemeToggle.defaultProps = {
    iconColor: "rgb(243, 238, 230)",
    borderColor: "rgba(243, 238, 230, 0.32)",
    hoverColor: "rgb(243, 238, 230)",
    size: 16,
    defaultTheme: "light",
}

addPropertyControls(ThemeToggle, {
    iconColor: { type: ControlType.Color, title: "Icon", defaultValue: "rgb(243, 238, 230)" },
    borderColor: { type: ControlType.Color, title: "Border", defaultValue: "rgba(243, 238, 230, 0.32)" },
    hoverColor: { type: ControlType.Color, title: "Hover", defaultValue: "rgb(243, 238, 230)" },
    defaultTheme: { type: ControlType.Enum, title: "Default", options: ["dark", "light", "system"], optionTitles: ["Dark", "Light", "Device"], defaultValue: "light" },
    size: { type: ControlType.Number, title: "Icon Size", defaultValue: 16, min: 10, max: 32, step: 1 },
})
