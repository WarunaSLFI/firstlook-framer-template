import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

/**
 * Demo Form Lock: put it inside a form, above the fields.
 * While "Sending" is off it shows a short demo note, turns off the form's Send button
 * and stops the form from sending. The button is off from the first paint: a style rule
 * and a tiny inline script ship in the page HTML, before the site's scripts load. Turn "Sending" on (or delete it) once your inbox is
 * connected in the form's Send To settings.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function DemoFormLock(props) {
    const { sending, note, textColor, lineColor, style } = props
    const ref = React.useRef<HTMLParagraphElement>(null)
    const id = React.useId().replace(/:/g, "")
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const locked = !sending

    React.useEffect(() => {
        if (isCanvas || !locked) return
        const form = ref.current?.closest("form")
        if (!form) return
        const lock = () => {
            form.querySelectorAll<HTMLButtonElement>('button[type="submit"], input[type="submit"]').forEach((b) => {
                if (b.disabled && b.style.opacity === "0.5") return
                b.disabled = true
                b.setAttribute("aria-disabled", "true")
                b.setAttribute("aria-describedby", `fl-lock-${id}`)
                b.style.opacity = "0.5"
                b.style.cursor = "not-allowed"
            })
        }
        const stop = (e: Event) => {
            e.preventDefault()
            e.stopImmediatePropagation()
        }
        lock()
        form.addEventListener("submit", stop, true)
        const mo = new MutationObserver(lock)
        mo.observe(form, { subtree: true, childList: true, attributes: true, attributeFilter: ["disabled", "class", "style"] })
        return () => {
            mo.disconnect()
            form.removeEventListener("submit", stop, true)
        }
    }, [isCanvas, locked, id])

    if (!locked && !isCanvas) return null

    // Runs while the HTML is parsed: disables the submit button the moment it appears.
    const boot = `(function(){var s=document.currentScript,f=s&&s.closest("form");if(!f)return;function l(){f.querySelectorAll('button[type="submit"],input[type="submit"]').forEach(function(b){if(!b.disabled){b.disabled=true;b.setAttribute("aria-disabled","true");b.setAttribute("aria-describedby","fl-lock-${id}")}})}l();var m=new MutationObserver(l);m.observe(f,{subtree:true,childList:true});document.addEventListener("DOMContentLoaded",function(){l();setTimeout(function(){m.disconnect()},4000)});f.addEventListener("submit",function(e){e.preventDefault()},true)})();`

    return (
        <>
        {locked && !isCanvas ? (
            <>
                <style dangerouslySetInnerHTML={{ __html: "form:has([data-fl-lock]) button[type=submit],form:has([data-fl-lock]) input[type=submit]{pointer-events:none;opacity:.5!important;cursor:not-allowed}" }} />
                <script dangerouslySetInnerHTML={{ __html: boot }} />
            </>
        ) : null}
        <p
            data-fl-lock=""
            ref={ref}
            id={`fl-lock-${id}`}
            role="note"
            style={{
                ...style,
                margin: 0,
                width: "100%",
                boxSizing: "border-box",
                padding: "12px 14px",
                border: `1px ${locked ? "solid" : "dashed"} ${lineColor}`,
                borderRadius: 4,
                color: textColor,
                fontFamily: '"Instrument Sans", "Instrument Sans Placeholder", sans-serif',
                fontSize: 12,
                fontWeight: 500,
                lineHeight: 1.4,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                opacity: locked ? 1 : 0.6,
            }}
        >
            {locked ? note : "Sending is on · this note is hidden on the live site"}
        </p>
        </>
    )
}

DemoFormLock.defaultProps = {
    sending: false,
    note: "Demo only. Sending is off in this preview.",
    textColor: "#9C968C",
    lineColor: "rgba(156,150,140,0.5)",
}

addPropertyControls(DemoFormLock, {
    sending: {
        type: ControlType.Boolean,
        title: "Sending",
        defaultValue: false,
        enabledTitle: "On",
        disabledTitle: "Off",
        description: "Off: shows the note and turns off the Send button. Turn on after adding your inbox in the form's Send To.",
    },
    note: { type: ControlType.String, title: "Note", defaultValue: "Demo only. Sending is off in this preview.", displayTextArea: true },
    textColor: { type: ControlType.Color, title: "Text", defaultValue: "#9C968C" },
    lineColor: { type: ControlType.Color, title: "Line", defaultValue: "rgba(156,150,140,0.5)" },
})
