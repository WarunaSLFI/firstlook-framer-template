import { forwardRef, useEffect, type ComponentType } from "react"

// Small looping hints as CSS animations, so "Pause motion" (MotionPause.tsx) can freeze them
// and reduced motion never starts them.
const STYLE_ID = "firstlook-loops-style"
const CSS =
    "@keyframes flBob{0%,20%{opacity:1;transform:translateY(0)}100%{opacity:.45;transform:translateY(4px)}}" +
    "@keyframes flSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}" +
    "@media (prefers-reduced-motion: no-preference){" +
    ".fl-bob{animation:flBob 2s cubic-bezier(0.22,1,0.36,1) infinite alternate}" +
    ".fl-spin{animation:flSpin 1.2s linear infinite}}" +
    'html[data-firstlook-motion="paused"] .fl-bob,html[data-firstlook-motion="paused"] .fl-spin{animation:none}'

function useLoopStyle() {
    useEffect(() => {
        if (document.getElementById(STYLE_ID)) return
        const tag = document.createElement("style")
        tag.id = STYLE_ID
        tag.textContent = CSS
        document.head.appendChild(tag)
    }, [])
}

function withLoop(name: string) {
    return function (Component: ComponentType<any>): ComponentType<any> {
        return forwardRef<any, any>(function LoopOverride(props, ref) {
            useLoopStyle()
            const className = [props.className, name].filter(Boolean).join(" ")
            return <Component {...props} ref={ref} className={className} />
        })
    }
}

export function softBob(Component: ComponentType<any>): ComponentType<any> {
    return withLoop("fl-bob")(Component)
}

export function softSpin(Component: ComponentType<any>): ComponentType<any> {
    return withLoop("fl-spin")(Component)
}
