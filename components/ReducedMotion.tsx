import type { ComponentType } from "react"
import { useReducedMotion } from "framer-motion"

// Hides a moving layer (looping video, ticker, blinking dot) when the visitor prefers reduced motion.
// Pair it with a still copy that uses showOnReducedMotion.
export function hideOnReducedMotion(Component): ComponentType {
    return (props) => {
        const reduce = useReducedMotion()
        if (reduce) return null
        return <Component {...props} />
    }
}

// Shows a still copy only when the visitor prefers reduced motion.
// Hidden on the canvas and for everyone else.
export function showOnReducedMotion(Component): ComponentType {
    return (props) => {
        const reduce = useReducedMotion()
        if (!reduce) return null
        return <Component {...props} />
    }
}
