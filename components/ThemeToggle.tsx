import { useEffect, useState } from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

const KEY = "firstlook-theme"
const STYLE_ID = "firstlook-theme-style"

type Theme = "light" | "dark"

function collectRules(): { light: string; dark: string } {
    let light = ""
    let dark = ""
    for (const sheet of Array.from(document.styleSheets)) {
        let rules: CSSRuleList
        try {
            rules = sheet.cssRules
        } catch {
            continue
        }
        for (const rule of Array.from(rules)) {
            if (rule instanceof CSSMediaRule && /prefers-color-scheme:\s*dark/.test(rule.conditionText)) {
                for (const inner of Array.from(rule.cssRules)) {
                    if (inner instanceof CSSStyleRule && inner.style.cssText.includes("--token-")) dark += inner.style.cssText
                }
            } else if (rule instanceof CSSStyleRule && /^(body|:root)/.test(rule.selectorText) && rule.style.cssText.includes("--token-")) {
                light += rule.style.cssText
            }
        }
    }
    return { light, dark }
}

function applyTheme(theme: Theme) {
    if (typeof document === "undefined") return
    let tag = document.getElementById(STYLE_ID) as HTMLStyleElement | null
    if (!tag) {
        const { light, dark } = collectRules()
        tag = document.createElement("style")
        tag.id = STYLE_ID
        tag.textContent =
            'html[data-firstlook-theme="light"] body{' + light + "color-scheme:light;}" +
            'html[data-firstlook-theme="dark"] body{' + dark + "color-scheme:dark;}"
        document.head.appendChild(tag)
    }
    document.documentElement.setAttribute("data-firstlook-theme", theme)
}

function systemTheme(): Theme {
    if (typeof window === "undefined" || !window.matchMedia) return "dark"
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
    const [theme, setTheme] = useState<Theme>("dark")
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
        applyTheme(initial)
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
    defaultTheme: "dark",
}

addPropertyControls(ThemeToggle, {
    iconColor: { type: ControlType.Color, title: "Icon", defaultValue: "rgb(243, 238, 230)" },
    borderColor: { type: ControlType.Color, title: "Border", defaultValue: "rgba(243, 238, 230, 0.32)" },
    hoverColor: { type: ControlType.Color, title: "Hover", defaultValue: "rgb(243, 238, 230)" },
    defaultTheme: { type: ControlType.Enum, title: "Default", options: ["dark", "light", "system"], optionTitles: ["Dark", "Light", "Device"], defaultValue: "dark" },
    size: { type: ControlType.Number, title: "Icon Size", defaultValue: 16, min: 10, max: 32, step: 1 },
})
