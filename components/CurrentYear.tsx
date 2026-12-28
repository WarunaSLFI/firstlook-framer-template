import { useEffect, useId } from "react"
import type { ComponentType } from "react"

/**
 * Current Year (code override). Put "currentYear" on a text that holds a year, like "© 2027".
 * The first year in that text (19xx or 20xx) becomes the visitor's current year, so the footer is never out of date.
 * The typed year stays as the fallback: on the canvas and for visitors without JavaScript.
 */
const YEAR = /(?:19|20)[0-9]{2}/

function setYear(el: Element, year: string) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) {
        const t = walker.currentNode as Text
        if (t.nodeValue && YEAR.test(t.nodeValue)) {
            if (!t.nodeValue.includes(year)) t.nodeValue = t.nodeValue.replace(YEAR, year)
            return true
        }
    }
    return false
}

export function currentYear(Component: any): ComponentType<any> {
    return (props: any) => {
        // useId is stable between the server render and hydration, so the class always matches.
        const mark = "fl-year-" + useId().replace(/[^a-zA-Z0-9]/g, "")
        useEffect(() => {
            const year = String(new Date().getFullYear())
            document.querySelectorAll("." + mark).forEach((el) => setYear(el, year))
        }, [mark])
        return <Component {...props} className={(props.className || "") + " " + mark} />
    }
}
