import type { ComponentType } from "react"
import { useReducedMotion } from "framer-motion"

// Hides a looping background video when the visitor prefers reduced motion.
// The poster image behind it stays visible instead.
export function hideOnReducedMotion(Component): ComponentType {
    return (props) => {
        const reduce = useReducedMotion()
        if (reduce) return null
        return <Component {...props} />
    }
}
