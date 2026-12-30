import * as React from "react"
import type { ComponentType } from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

/**
 * Story Preview (file name kept as FilmPreview so existing layers stay linked).
 * Up to 4 photos of one wedding, shown with a calm crossfade and a slow zoom.
 * - Mode "Hover": photo 1 stays still; while a mouse hovers the card it crossfades 2 → 3 → 4 → 1
 *   (turn "Hover photos" off to keep photo 1 and only show the cursor label, e.g. with a photo zoom).
 *   Touch screens and reduced motion keep photo 1, still.
 * - Mode "Loop": always crossfades with a slow Ken Burns (film page tops, social tiles).
 *   One photo only: a slow zoom. Reduced motion: photo 1, still.
 * - Mode "Trigger": draws nothing, only opens a story (put it over a button or link).
 *   "Opens" = First story on the page: it opens the first story card of the page, so it follows
 *   the cards by itself. "Opens" = Its own photos: it opens the photos set on this layer. A story
 *   that is on a button and on a card is counted once in the lightbox, at the card's place.
 * - "Story motion" (Hover mode): Auto = photos 1 → 4 step by themselves while in view (hold ~3 s,
 *   then a calm slide: the next photo comes in from the right while the old one leaves to the
 *   left, side by side; 4 → 1 slides on the same way) and the frame opens softly the first time
 *   it scrolls in; Still = photo 1 only; Scroll = desktop/tablet pin the row (the layer named in
 *   "Track layer", usually the list item) for a short scroll and slide 1 → 2 → 3 → 4 (scrolling
 *   back slides the other way). Phones never pin: the automatic slide while on screen. Photo 1 is
 *   the card's own image underneath; photos 2-4 load after the page, and a photo only slides in
 *   once it is loaded and decoded. Reduced motion, Pause motion and Save-Data: photo 1 only,
 *   still, no pin. Turn the switch off to go back to a still row.
 * Click opens the Story lightbox (add one Cinema Lightbox to the page or layout).
 * The lightbox links to the full story: the Story link, or the link around the card.
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */

type Img = { src?: string; srcSet?: string; alt?: string; positionX?: string; positionY?: string }
export type Story = { id: string; title: string; photos: Img[]; el: HTMLElement; href?: string; trigger?: boolean }

declare global {
    interface Window {
        __flFilms?: Map<string, Story>
    }
}

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)"
const FADE_EASE = "cubic-bezier(0.45, 0, 0.55, 1)"
const KEYFRAMES =
    "@keyframes fpKbA{from{transform:scale(1) translate(0,0)}to{transform:scale(var(--fp-z)) translate(var(--fp-dx),var(--fp-dy))}}" +
    "@keyframes fpKbB{from{transform:scale(1) translate(0,0)}to{transform:scale(var(--fp-z)) translate(var(--fp-dx),var(--fp-dy))}}" +
    "@keyframes fpBreath{from{transform:scale(1)}to{transform:scale(var(--fp-z))}}" +
    // The story slide: the old and the new photo sit side by side on one track that moves one
    // photo width (A / B are the same, the name change restarts it). Back = the other way.
    "@keyframes fpSlideA{from{transform:translate3d(0,0,0)}to{transform:translate3d(-100%,0,0)}}" +
    "@keyframes fpSlideB{from{transform:translate3d(0,0,0)}to{transform:translate3d(-100%,0,0)}}" +
    "@keyframes fpBackA{from{transform:translate3d(0,0,0)}to{transform:translate3d(100%,0,0)}}" +
    "@keyframes fpBackB{from{transform:translate3d(0,0,0)}to{transform:translate3d(100%,0,0)}}"

// One key per story: its title and the file of its first photo.
const storyKey = (f: Story) => f.title + ((f.photos[0] && f.photos[0].src) || "").split("?")[0]

// The stories of the lightbox: on the page now, in page order, each once. A story that is on a
// button (Trigger) and on a card is counted once, at the card's place.
export function filmsInOrder(): Story[] {
    const all = Array.from((window.__flFilms || new Map()).values()).filter(
        (f) => f.photos.length && f.el.isConnected && f.el.getClientRects().length > 0
    )
    all.sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
    const cards = new Set(all.filter((f) => !f.trigger).map(storyKey))
    const seen = new Set<string>()
    return all.filter((f) => {
        const key = storyKey(f)
        if (f.trigger && cards.has(key)) return false
        return seen.has(key) ? false : (seen.add(key), true)
    })
}

// Focus goes back to what was used: the focused button or link, or else the layer itself.
const openerFor = (el: HTMLElement | null) => {
    const a = document.activeElement as HTMLElement | null
    return a && a !== document.body ? a : el
}

export function openCinemaFor(el: HTMLElement | null) {
    if (!el) return false
    const list = filmsInOrder()
    let i = list.findIndex((f) => f.el === el)
    if (i < 0) {
        // This layer's story is listed under another layer (the same story on a card).
        const own = Array.from((window.__flFilms || new Map()).values()).find((f) => f.el === el)
        if (own) i = list.findIndex((f) => storyKey(f) === storyKey(own))
    }
    if (i < 0) return false
    window.dispatchEvent(new CustomEvent("fl-cinema", { detail: { index: i, opener: openerFor(el) } }))
    return true
}

// A Trigger set to "First story on the page".
export function openFirstStory(el: HTMLElement | null) {
    if (!filmsInOrder().length) return false
    window.dispatchEvent(new CustomEvent("fl-cinema", { detail: { index: 0, opener: openerFor(el) } }))
    return true
}

// Still when the visitor prefers reduced motion OR pressed "Pause motion" (MotionPause.tsx, kept for the visit).
function motionPaused() {
    try {
        return sessionStorage.getItem("firstlook-motion") === "paused"
    } catch {
        return false
    }
}

function useReducedMotion() {
    const [reduce, setReduce] = React.useState(false)
    React.useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
        const on = () => setReduce(mq.matches || motionPaused())
        on()
        mq.addEventListener("change", on)
        window.addEventListener("firstlook-motion", on)
        return () => {
            mq.removeEventListener("change", on)
            window.removeEventListener("firstlook-motion", on)
        }
    }, [])
    return reduce
}

// True once the element is on screen or within `margin` of it; stays true after that.
function useNear(ref: React.RefObject<HTMLElement>, margin = "200px") {
    const [near, setNear] = React.useState(false)
    React.useEffect(() => {
        const el = ref.current
        if (!el || near) return
        if (typeof IntersectionObserver === "undefined") return setNear(true)
        const io = new IntersectionObserver((e) => {
            if (e.some((x) => x.isIntersecting)) setNear(true)
        }, { rootMargin: margin })
        io.observe(el)
        return () => io.disconnect()
    }, [near, margin])
    return near
}

// The card to dim: climb from the preview until the parent also holds another preview of the same group.
function cardOf(el: HTMLElement, group: string) {
    const others = Array.from(document.querySelectorAll<HTMLElement>(`[data-fl-group="${group}"]`)).filter((o) => o !== el)
    let node: HTMLElement = el
    while (node.parentElement && !others.some((o) => node.parentElement!.contains(o)) && node.parentElement !== document.body)
        node = node.parentElement
    return node
}

export default function FilmPreview(props) {
    const { photo1, photo2, photo3, photo4, focus, mode, hoverPhotos, title, storyLink, opensWhat, label, group, dim, fade, hold, zoom, delay, openOnClick, tagColor, tagFill, tagLine, imageSizes, style, scrollStory, storyMotion, pinDistance, trackLayer, clip, phoneClip } = props
    const photos: Img[] = [photo1, photo2, photo3, photo4].filter((p) => p && p.src)
    const n = photos.length
    const loopMode = mode === "loop"
    const reduce = useReducedMotion()
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const ref = React.useRef<HTMLDivElement>(null)
    const tag = React.useRef<HTMLDivElement>(null)
    const imgs = React.useRef<(HTMLImageElement | null)[]>([])
    const id = React.useId()
    const [canHover, setCanHover] = React.useState(false)
    const [hovering, setHovering] = React.useState(false)
    const [ready, setReady] = React.useState(false) // photos 2-4 mounted
    const [cur, setCur] = React.useState(0)
    const [prev, setPrev] = React.useState(-1)
    const [runs, setRuns] = React.useState<number[]>([0, 0, 0, 0])
    const onScreen = React.useRef(true)
    // Ask the browser for an image as wide as this element (not the whole screen).
    const [boxW, setBoxW] = React.useState(0)
    React.useEffect(() => {
        const el = ref.current
        if (!el || typeof ResizeObserver === "undefined") return
        const ro = new ResizeObserver(() => setBoxW(Math.ceil(el.getBoundingClientRect().width)))
        ro.observe(el)
        return () => ro.disconnect()
    }, [])
    // A Trigger set to "First story on the page" has no story of its own.
    const first = mode === "trigger" && opensWhat === "first"
    const opens = openOnClick && (n > 0 || first)
    const openIt = () => (first ? openFirstStory(ref.current) : openCinemaFor(ref.current))

    React.useEffect(() => {
        setCanHover(window.matchMedia("(hover: hover) and (pointer: fine)").matches)
    }, [])

    const animate = !reduce && !isCanvas
    const trigger = mode === "trigger"
    // Scroll story: pinned scroll steps on desktop/tablet, a slow auto crossfade on phones.
    const [saveData, setSaveData] = React.useState(false)
    const [wide, setWide] = React.useState(false)
    React.useEffect(() => {
        setSaveData(!!(navigator as any).connection?.saveData)
        const mq = window.matchMedia("(min-width: 810px)")
        const on = () => setWide(mq.matches)
        on()
        mq.addEventListener("change", on)
        return () => mq.removeEventListener("change", on)
    }, [])
    // Story motion: "auto" steps 1 → 4 by itself while on screen, "scroll" pins on desktop/tablet,
    // "still" keeps photo 1. (Older projects used the Scroll story switch.)
    const motionKind: "auto" | "scroll" | "still" = storyMotion || (scrollStory ? "scroll" : "still")
    const scrollMode = motionKind === "scroll" && wide
    const storyOn = motionKind !== "still" && mode === "hover" && animate && !saveData && n > 1
    // shown = the photo sliding in; prev = the one sliding out; turn restarts the slide;
    // dir 1 = in from the right, -1 = in from the left (scrolling back).
    const [story, setStory] = React.useState({ shown: 0, prev: -1, turn: 0, dir: 1 })
    const want = React.useRef(0) // the photo the scroll (or the phone timer) asks for
    const lastChange = React.useRef(0)
    const gate = React.useRef<any>(0)
    const WIPE = scrollMode ? 0.8 : 0.9 // seconds, the slide
    const MIN_HOLD = 800 // ms a photo stays before the next change (never shorter than the slide)
    const decoded = React.useRef(-1) // the photo whose pixels are ready for the next slide
    const decodeJob = React.useRef(0)
    const live = React.useRef({ shown: 0, turn: 0 })
    const nRef = React.useRef(n)
    nRef.current = n
    const stepRef = React.useRef(false) // scroll mode: walk 1 → 2 → 3 → 4, one photo at a time
    const urgent = React.useRef(false) // the pin is about to release: jump to the last photo
    const commit = React.useCallback(() => {
        clearTimeout(gate.current)
        const s = live.current
        const target = want.current
        if (target === s.shown) return
        const wait = MIN_HOLD - (performance.now() - lastChange.current)
        if (wait > 0) {
            gate.current = setTimeout(commit, wait + 10)
            return
        }
        const skip = !stepRef.current || (urgent.current && target === nRef.current - 1)
        const next = skip ? target : s.shown + (target > s.shown ? 1 : -1)
        const img = imgs.current[next]
        const old = imgs.current[s.shown]
        if (!img || !img.complete || !img.naturalWidth || !old || !old.complete) {
            gate.current = setTimeout(commit, 250)
            return
        }
        // Both photos of the slide are decoded first, so none slides blank or blurry.
        if (decoded.current !== next) {
            const job = ++decodeJob.current
            const done = () => {
                if (job !== decodeJob.current) return
                decoded.current = next
                commit()
            }
            Promise.all([img, old].map((im) => (im.decode ? im.decode().catch(() => {}) : null))).then(done, done)
            return
        }
        decoded.current = -1
        lastChange.current = performance.now()
        const ns = { shown: next, turn: s.turn + 1 }
        live.current = ns
        // Forward, also from the last photo to the first; only scrolling back goes the other way.
        setStory({ shown: next, prev: s.shown, turn: ns.turn, dir: stepRef.current && next < s.shown ? -1 : 1 })
        if (next !== target) gate.current = setTimeout(commit, MIN_HOLD + 10)
    }, [])
    React.useEffect(() => () => clearTimeout(gate.current), [])
    const cycling = !trigger && animate && n > 1 && (loopMode || (hoverPhotos !== false && canHover && hovering))

    // Loop mode: mount photos 2-4 after the page has loaded. Hover mode: on first hover.
    React.useEffect(() => {
        if (!animate || n < 2 || ready) return
        if (loopMode || storyOn) {
            const go = () => {
                const idle = (window as any).requestIdleCallback || ((f: () => void) => setTimeout(f, 300))
                idle(() => setReady(true))
            }
            if (document.readyState === "complete") go()
            else window.addEventListener("load", go, { once: true })
            return () => window.removeEventListener("load", go)
        }
        if (hovering && hoverPhotos !== false) setReady(true)
    }, [animate, n, loopMode, storyOn, hovering, ready])

    // Scroll story, desktop/tablet: pin the row inside its list item. The scroll position is
    // smoothed (settles in about half a second) before it picks a photo. Photos 1-4 are spread over
    // the first 70% of the pin, photo 4 holds for the rest. commit() keeps each photo at least
    // MIN_HOLD and walks one photo at a time; near the release (85%) it jumps straight to photo 4
    // with one slide, so photo 4 is always on screen before the row leaves.
    const topRef = React.useRef(0)
    React.useLayoutEffect(() => {
        const el = ref.current
        if (!storyOn || !scrollMode || !el) return
        stepRef.current = true
        const track = el.closest<HTMLElement>(`[data-framer-name="${trackLayer || "Row Item"}"]`)
        if (!track) return
        let row: HTMLElement = el
        while (row.parentElement && row.parentElement !== track) row = row.parentElement
        if (row.parentElement !== track) return
        const keep = { min: track.style.minHeight, pos: row.style.position, top: row.style.top }
        const place = () => {
            const rh = row.offsetHeight
            const top = Math.max(88, (window.innerHeight - rh) / 2)
            topRef.current = top
            row.style.position = "sticky"
            row.style.top = `${Math.round(top)}px`
            track.style.minHeight = `${Math.round(rh + (window.innerHeight * (pinDistance ?? 190)) / 100)}px`
        }
        const raw = () => {
            const r = track.getBoundingClientRect()
            const span = r.height - row.offsetHeight
            return span > 0 ? Math.min(1, Math.max(0, (topRef.current - r.top) / span)) : 0
        }
        const pick = (p: number) => Math.min(n - 1, Math.floor((p / 0.7) * n))
        let smooth = raw()
        let last = performance.now()
        let raf = 0
        const frame = (now: number) => {
            raf = 0
            const dt = Math.min(0.1, (now - last) / 1000)
            last = now
            const target = raw()
            smooth += (target - smooth) * (1 - Math.exp(-dt / 0.16)) // ~0.5 s to settle
            if (Math.abs(target - smooth) < 0.002) smooth = target
            urgent.current = target >= 0.85
            const next = urgent.current ? n - 1 : pick(smooth)
            if (next !== want.current) {
                want.current = next
                commit()
            }
            if (smooth !== target) raf = requestAnimationFrame(frame)
        }
        const kick = () => {
            if (!raf) {
                last = performance.now()
                raf = requestAnimationFrame(frame)
            }
        }
        const onResize = () => {
            place()
            kick()
        }
        place()
        urgent.current = smooth >= 0.85
        want.current = urgent.current ? n - 1 : pick(smooth)
        commit()
        const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(onResize) : null
        ro?.observe(row)
        window.addEventListener("scroll", kick, { passive: true })
        window.addEventListener("resize", onResize)
        return () => {
            cancelAnimationFrame(raf)
            stepRef.current = false
            urgent.current = false
            ro?.disconnect()
            window.removeEventListener("scroll", kick)
            window.removeEventListener("resize", onResize)
            track.style.minHeight = keep.min
            row.style.position = keep.pos
            row.style.top = keep.top
        }
    }, [storyOn, scrollMode, n, pinDistance, trackLayer, commit])

    // Auto story (and Scroll on phones): each photo holds about 3 s of on-screen time, then one
    // slide to the next, 4 → 1 again (still forward). The clock only runs while the photo is in view.
    React.useEffect(() => {
        if (!storyOn || scrollMode || !ready) return
        let seen = 0
        let last = performance.now()
        const timer = setInterval(() => {
            const now = performance.now()
            if (!document.hidden && onScreen.current) seen += now - last
            last = now
            if (seen >= 3000 + WIPE * 1000) {
                seen = 0
                want.current = (live.current.shown + 1) % n
                commit()
            }
        }, 200)
        return () => clearInterval(timer)
    }, [storyOn, scrollMode, ready, n, commit, WIPE])

    // Reveal on enter: the photo frame opens softly (inset clip + 1.04 → 1.00) the first time it
    // scrolls into view. clip-path and transform never change layout, so nothing shifts.
    const revealOn = motionKind !== "still" && mode === "hover" && animate && !saveData
    React.useEffect(() => {
        const el = ref.current
        if (!revealOn || !el || typeof IntersectionObserver === "undefined") return
        const frame = el.closest<HTMLElement>('[data-framer-name="Media"]') || el.parentElement
        if (!frame || frame.dataset.flRevealed) return
        const box = frame.getBoundingClientRect()
        if (box.top < window.innerHeight && box.bottom > 0) {
            frame.dataset.flRevealed = "1" // already on screen at load: show as is
            return
        }
        const round = getComputedStyle(frame).borderRadius || "0px"
        const from = `inset(7% 7% 7% 7% round ${round})`
        const to = `inset(0% 0% 0% 0% round ${round})`
        frame.style.clipPath = from
        const io = new IntersectionObserver(
            (e) => {
                if (!e[0].isIntersecting) return
                io.disconnect()
                frame.dataset.flRevealed = "1"
                const a = frame.animate([{ clipPath: from }, { clipPath: to }], { duration: 1000, easing: EASE, fill: "forwards" })
                a.onfinish = () => {
                    frame.style.clipPath = ""
                    a.cancel()
                }
                const inner = frame.querySelector<HTMLElement>('[data-framer-name="Zoom"]')
                inner?.animate([{ transform: "scale(1.04)" }, { transform: "scale(1)" }], { duration: 1100, easing: EASE })
            },
            { threshold: 0.15 }
        )
        io.observe(frame)
        return () => {
            io.disconnect()
            if (!frame.dataset.flRevealed) frame.style.clipPath = ""
        }
    }, [revealOn])

    // Back to photo 1, still, when the story switches off (reduced motion, Pause motion, Save-Data).
    React.useEffect(() => {
        if (!storyOn) {
            want.current = 0
            clearTimeout(gate.current)
            decodeJob.current++
            decoded.current = -1
            live.current = { shown: 0, turn: 0 }
            setStory({ shown: 0, prev: -1, turn: 0, dir: 1 })
        }
    }, [storyOn])
    // Once the slide is done the old photo is hidden and the new one takes the track's first place
    // (track back to 0 and photo from 100% to 0 in one paint, so nothing moves on screen).
    React.useEffect(() => {
        if (story.prev < 0) return
        const t = setTimeout(() => setStory((s) => (s.turn === story.turn ? { ...s, prev: -1 } : s)), WIPE * 1000 + 80)
        return () => clearTimeout(t)
    }, [story.turn])
    const shown = storyOn && ready ? story.shown : 0

    // Clip: mounted only when wanted (near the screen after load, or the first hover), then it
    // plays while on screen / hovered and pauses otherwise. It fades in over the photo once it
    // really plays, so a slow network only ever shows the photo.
    const near = useNear(ref)
    const [pageLoaded, setPageLoaded] = React.useState(false)
    React.useEffect(() => {
        if (document.readyState === "complete") return setPageLoaded(true)
        const go = () => setPageLoaded(true)
        window.addEventListener("load", go, { once: true })
        return () => window.removeEventListener("load", go)
    }, [])
    const clipSrc = (!wide && phoneClip) || clip || ""
    const clipOk = !!clipSrc && animate && !saveData && !trigger
    const clipWant = clipOk && (loopMode ? near && pageLoaded : canHover && hovering)
    const [clipMounted, setClipMounted] = React.useState(false)
    const [clipShown, setClipShown] = React.useState(false)
    const vid = React.useRef<HTMLVideoElement>(null)
    React.useEffect(() => {
        if (clipWant) setClipMounted(true)
    }, [clipWant])
    React.useEffect(() => {
        if (!clipOk) {
            setClipMounted(false)
            setClipShown(false)
        }
    }, [clipOk])
    React.useEffect(() => {
        const v = vid.current
        const el = ref.current
        if (!v || !el || !clipMounted) return
        v.muted = true
        let inView = true
        const sync = () => {
            const go = (loopMode ? inView : hovering) && !document.hidden
            if (go) v.play()?.catch(() => {})
            else {
                v.pause()
                setClipShown(false)
            }
        }
        // Loop mode: play only while the card is on screen.
        const io = loopMode && typeof IntersectionObserver !== "undefined" ? new IntersectionObserver((e) => {
            inView = e.some((x) => x.isIntersecting)
            sync()
        }) : null
        if (io) inView = false
        const onPlaying = () => setClipShown(true)
        v.addEventListener("playing", onPlaying)
        document.addEventListener("visibilitychange", sync)
        io?.observe(el)
        sync()
        return () => {
            io?.disconnect()
            v.removeEventListener("playing", onPlaying)
            document.removeEventListener("visibilitychange", sync)
        }
    }, [clipMounted, loopMode, hovering, clipSrc])

    // Zoom on photo 1 from the start in loop mode.
    React.useEffect(() => {
        if (animate && loopMode) setRuns((r) => (r[0] ? r : [1, 0, 0, 0]))
    }, [animate, loopMode])

    React.useEffect(() => {
        const el = ref.current
        if (!el || typeof IntersectionObserver === "undefined") return
        const io = new IntersectionObserver((e) => (onScreen.current = e[0].isIntersecting))
        io.observe(el)
        return () => io.disconnect()
    }, [])

    // Register for the lightbox (Previous / Next / story counter).
    React.useEffect(() => {
        const el = ref.current
        if (!el || isCanvas || !opens || first || !n) return
        window.__flFilms = window.__flFilms || new Map()
        window.__flFilms.set(id, { id, title: title || "", photos: photos.map((p) => ({ src: p.src, srcSet: p.srcSet, alt: p.alt, positionX: p.positionX, positionY: p.positionY })), el, href: storyLink || undefined, trigger: mode === "trigger" })
        return () => {
            window.__flFilms?.delete(id)
        }
    }, [id, title, storyLink, opens, first, mode, isCanvas, photos.map((p) => p.src).join("|")])

    // Crossfade loop.
    const hHold = loopMode ? hold : Math.min(hold, 1.6)
    const hFade = loopMode ? fade : Math.min(fade, 0.7)
    React.useEffect(() => {
        if (!cycling || !ready) {
            // Hover mode: fade back to the card's own still when the pointer leaves.
            if (!loopMode && !hovering && cur !== 0) {
                setPrev(-1)
                setCur(0)
            }
            return
        }
        let i = cur
        let alive = true
        let timer: any
        const step = async () => {
            const next = (i + 1) % n
            const el = next === 0 && !loopMode ? null : imgs.current[next]
            const waiting = next === 0 && !loopMode ? false : !el || !el.complete || !el.naturalWidth
            if (waiting || document.hidden || !onScreen.current) {
                timer = setTimeout(step, 400)
                return
            }
            try {
                if (el) await el.decode()
            } catch (e) {}
            if (!alive) return
            setPrev(i)
            setCur(next)
            setRuns((r) => r.map((v, k) => (k === next ? v + 1 : v)))
            i = next
            setTimeout(() => alive && setPrev(-1), hFade * 1000 + 50)
            timer = setTimeout(() => alive && step(), hHold * 1000)
        }
        timer = setTimeout(step, loopMode ? (hold + delay) * 1000 : 450)
        return () => {
            alive = false
            clearTimeout(timer)
        }
    }, [cycling, ready, n, hHold, hFade, delay])

    const setDim = (active: boolean) => {
        const el = ref.current
        if (!el || !group || dim >= 1) return
        const mine = cardOf(el, group)
        document.querySelectorAll<HTMLElement>(`[data-fl-group="${group}"]`).forEach((o) => {
            if (o === el) return
            const card = cardOf(o, group)
            if (card === mine || card.contains(mine)) return
            Array.from(card.children).forEach((c) => {
                const h = c as HTMLElement
                h.style.transition = `opacity 380ms ${EASE}`
                h.style.opacity = active ? String(dim) : ""
            })
        })
    }

    const enter = () => {
        if (!canHover) return
        setHovering(true)
        setDim(true)
    }
    const leave = () => {
        setHovering(false)
        setDim(false)
    }
    const move = (e: MouseEvent) => {
        const t = tag.current
        const el = ref.current
        if (!t || !el) return
        const r = el.getBoundingClientRect()
        t.style.transform = `translate3d(${e.clientX - r.left + 14}px, ${e.clientY - r.top + 18}px, 0)`
    }
    const click = (e: MouseEvent) => {
        if (!opens) return
        if (openIt()) {
            e.preventDefault()
            e.stopPropagation()
        }
    }

    // Listen on the parent frame, so text or shades layered above still trigger it.
    const handlers = React.useRef({ enter, leave, move, click })
    handlers.current = { enter, leave, move, click }
    React.useEffect(() => {
        let host = ref.current?.parentElement || null
        if (host && /-container/.test(String(host.className)) && host.parentElement) host = host.parentElement
        if (!host || isCanvas) return
        const en = () => handlers.current.enter()
        const lv = () => handlers.current.leave()
        const mv = (e: MouseEvent) => handlers.current.move(e)
        const ck = (e: MouseEvent) => handlers.current.click(e)
        host.addEventListener("click", ck)
        host.addEventListener("mouseenter", en)
        host.addEventListener("mouseleave", lv)
        host.addEventListener("mousemove", mv)
        return () => {
            host.removeEventListener("click", ck)
            host.removeEventListener("mouseenter", en)
            host.removeEventListener("mouseleave", lv)
            host.removeEventListener("mousemove", mv)
        }
    }, [isCanvas])

    const single = n === 1 && loopMode && animate
    return (
        <div
            ref={ref}
            data-fl-film={opens ? "1" : undefined}
            data-fl-group={group || undefined}
            role={opens ? "button" : undefined}
            tabIndex={opens ? 0 : undefined}
            aria-label={opens ? (first ? "View the first story" : `View the story of ${title || "this wedding"}`) : undefined}
            onKeyDown={(e) => {
                if ((e.key === "Enter" || e.key === " ") && opens && openIt()) e.preventDefault()
            }}
            style={{
                ...style,
                position: "relative",
                width: "100%",
                height: "100%",
                overflow: "hidden",
                isolation: "isolate",
                cursor: canHover && label ? "none" : opens ? "pointer" : "default",
                outlineOffset: -2,
            }}
        >
            <style>{KEYFRAMES}</style>
            {storyOn && ready ? (
                // The track. While a slide runs the old photo sits at 0 and the new one right
                // beside it (100%, or -100% going back); the track moves one photo width, so
                // both move together with no gap. Only its transform is animated.
                <div
                    aria-hidden="true"
                    data-fp-track=""
                    style={{
                        position: "absolute",
                        inset: 0,
                        zIndex: 2,
                        pointerEvents: "none",
                        animation: story.prev >= 0 && story.turn > 0 ? `${story.dir < 0 ? "fpBack" : "fpSlide"}${story.turn % 2 ? "A" : "B"} ${WIPE}s cubic-bezier(0.65, 0, 0.35, 1) both` : "none",
                        willChange: story.prev >= 0 ? "transform" : undefined,
                    }}
                >
                    {photos.map((p, k) => {
                        // Photo 1 lives in the card's own image underneath; this copy is only drawn
                        // when it slides out or the story slides back to it.
                        const top = k === story.shown
                        const under = k === story.prev
                        const sliding = story.prev >= 0 && story.turn > 0
                        const visible = under || (top && (k > 0 || story.turn > 0))
                        return (
                            <div
                                key={"s" + k}
                                style={{
                                    position: "absolute",
                                    top: 0,
                                    bottom: 0,
                                    left: top && sliding ? (story.dir < 0 ? "-100%" : "100%") : 0,
                                    width: "100%",
                                    overflow: "hidden",
                                    visibility: visible ? "visible" : "hidden",
                                }}
                            >
                                <img
                                    ref={(el) => {
                                        imgs.current[k] = el
                                    }}
                                    src={p.src}
                                    srcSet={p.srcSet}
                                    sizes={imageSizes || (boxW ? `${boxW}px` : "(max-width: 809px) 100vw, 60vw")}
                                    alt=""
                                    loading="lazy"
                                    decoding="async"
                                    draggable={false}
                                    style={{
                                        position: "absolute",
                                        inset: 0,
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                        objectPosition: `${p.positionX || focus + "%"} ${p.positionY || "50%"}`,
                                        userSelect: "none",
                                    }}
                                />
                            </div>
                        )
                    })}
                </div>
            ) : null}
            {storyOn ? (
                <div
                    aria-hidden="true"
                    style={{ position: "absolute", left: 16, bottom: 16, zIndex: 3, display: "flex", gap: 6, padding: "9px 10px", borderRadius: 4, background: "rgba(14,14,13,0.32)", backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)", pointerEvents: "none" }}
                >
                    {photos.map((_, i) => (
                        <span key={i} style={{ position: "relative", display: "block", width: 18, height: 2, background: "rgba(242,238,231,0.35)", overflow: "hidden" }}>
                            <span style={{ position: "absolute", inset: 0, background: "#F2EEE7", transformOrigin: "left center", transform: `scaleX(${i <= shown ? 1 : 0})`, transition: `transform ${WIPE}s cubic-bezier(0.65, 0, 0.35, 1)` }} />
                        </span>
                    ))}
                </div>
            ) : null}
            {photos.map((p, k) => {
                if (storyOn) return null
                if (k > 0 && (!ready || !animate)) return null
                if (k === 0 && !loopMode) return null
                if (trigger) return null
                const active = k === cur
                const leaving = k === prev
                const run = runs[k]
                const moving = animate && (loopMode ? run > 0 : hovering) && (active || leaving)
                const dir = k % 2 ? -1 : 1
                const anim = single
                    ? `fpBreath ${hold * 2.4}s ease-in-out ${delay}s infinite alternate`
                    : moving
                      ? `${run % 2 ? "fpKbA" : "fpKbB"} ${hHold + hFade}s linear forwards`
                      : "none"
                return (
                    <img
                        key={k}
                        ref={(el) => {
                            imgs.current[k] = el
                        }}
                        src={p.src}
                        srcSet={p.srcSet}
                        sizes={imageSizes || (boxW ? `${boxW}px` : loopMode ? "100vw" : "(max-width: 809px) 100vw, 60vw")}
                        alt={k === 0 ? p.alt || "" : ""}
                        aria-hidden={k === 0 ? undefined : true}
                        loading={k === 0 && loopMode && pageLoaded ? "eager" : "lazy"}
                        decoding="async"
                        draggable={false}
                        style={
                            {
                                position: "absolute",
                                inset: 0,
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                objectPosition: `${p.positionX || focus + "%"} ${p.positionY || "50%"}`,
                                transformOrigin: `${p.positionX || focus + "%"} ${p.positionY || "50%"}`,
                                zIndex: active ? 2 : leaving ? 1 : 0,
                                opacity: active || leaving ? 1 : 0,
                                transition: active && (k > 0 || run > 1 || !loopMode) ? `opacity ${hFade}s ${FADE_EASE}` : "none",
                                animation: anim,
                                "--fp-z": String(single ? Math.min(zoom, 1.06) : loopMode ? zoom : 1 + (zoom - 1) * 0.6),
                                "--fp-dx": `${dir * 1.2}%`,
                                "--fp-dy": "-0.8%",
                                willChange: moving || single ? "transform, opacity" : undefined,
                                userSelect: "none",
                                pointerEvents: "none",
                            } as React.CSSProperties
                        }
                    />
                )
            })}
            {clipMounted ? (
                <video
                    ref={vid}
                    src={clipSrc}
                    muted
                    loop
                    playsInline
                    preload="auto"
                    disablePictureInPicture
                    aria-hidden="true"
                    tabIndex={-1}
                    style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: `${photo1?.positionX || focus + "%"} ${photo1?.positionY || "50%"}`,
                        zIndex: 3,
                        opacity: clipShown ? 1 : 0,
                        transition: `opacity ${loopMode ? 0.8 : 0.4}s ${FADE_EASE}`,
                        pointerEvents: "none",
                    }}
                />
            ) : null}
            {label && canHover && opens ? (
                <div
                    ref={tag}
                    aria-hidden="true"
                    style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        zIndex: 3,
                        pointerEvents: "none",
                        padding: "7px 12px",
                        borderRadius: 4,
                        background: tagFill,
                        border: `1px solid ${tagLine}`,
                        backdropFilter: "blur(8px)",
                        WebkitBackdropFilter: "blur(8px)",
                        color: tagColor,
                        fontFamily: 'var(--fl-text-font, "Lato", sans-serif)',
                        fontSize: 13,
                        fontWeight: 400,
                        lineHeight: 1.4,
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        whiteSpace: "nowrap",
                        opacity: hovering ? 1 : 0,
                        transition: `opacity 250ms ${EASE}`,
                        willChange: "transform",
                    }}
                >
                    {label}
                </div>
            ) : null}
        </div>
    )
}

FilmPreview.defaultProps = {
    mode: "hover",
    hoverPhotos: true,
    focus: 50,
    label: "View",
    group: "films",
    dim: 0.5,
    fade: 1.2,
    hold: 5,
    zoom: 1.06,
    delay: 0,
    openOnClick: true,
    scrollStory: false,
    storyMotion: undefined,
    pinDistance: 190,
    trackLayer: "Row Item",
    tagColor: "#F2EEE7",
    tagFill: "rgba(14,14,13,0.35)",
    tagLine: "rgba(242,238,231,0.28)",
}

addPropertyControls(FilmPreview, {
    photo1: { type: ControlType.ResponsiveImage, title: "Photo 1", description: "The cover. Shown still on touch screens and with reduced motion." },
    photo2: { type: ControlType.ResponsiveImage, title: "Photo 2" },
    photo3: { type: ControlType.ResponsiveImage, title: "Photo 3" },
    photo4: { type: ControlType.ResponsiveImage, title: "Photo 4" },
    imageSizes: { type: ControlType.String, title: "Image sizes", placeholder: "auto", description: "How wide the photos show, e.g. 320px. Leave empty to measure automatically." },
    focus: { type: ControlType.Number, title: "Focus X", min: 0, max: 100, step: 1, unit: "%", defaultValue: 50, description: "Used when a photo has no focal point of its own (set one on the image in the CMS)." },
    mode: { type: ControlType.Enum, title: "Mode", options: ["hover", "loop", "trigger"], optionTitles: ["Hover", "Loop", "Trigger"], displaySegmentedControl: true, defaultValue: "hover" },
    storyMotion: { type: ControlType.Enum, title: "Story motion", options: ["auto", "scroll", "still"], optionTitles: ["Auto", "Scroll", "Still"], displaySegmentedControl: true, defaultValue: "still", description: "Auto: photos 1–4 slide by themselves while in view, with a soft reveal on enter. Scroll: desktop/tablet pin the row and step with the scroll. Still: photo 1 only.", hidden: (p: any) => p.mode !== "hover" },
    scrollStory: { type: ControlType.Boolean, title: "Scroll story (old)", defaultValue: false, hidden: () => true },
    pinDistance: { type: ControlType.Number, title: "Pin distance", min: 60, max: 250, step: 10, unit: "vh", defaultValue: 190, hidden: (p: any) => (p.storyMotion || (p.scrollStory ? "scroll" : "still")) !== "scroll" || p.mode !== "hover" },
    trackLayer: { type: ControlType.String, title: "Track layer", defaultValue: "Row Item", description: "The layer the row pins inside (usually the list item).", hidden: (p: any) => (p.storyMotion || (p.scrollStory ? "scroll" : "still")) !== "scroll" || p.mode !== "hover" },
    hoverPhotos: { type: ControlType.Boolean, title: "Hover photos", defaultValue: true, description: "Hover mode: crossfade photos 2–4 while hovered. Off: photo 1 stays; only the cursor label shows.", hidden: (p: any) => p.mode !== "hover" },
    title: { type: ControlType.String, title: "Title" },
    storyLink: { type: ControlType.Link, title: "Story link", description: "The full story page. The lightbox shows a “Read the full story” link to it. Cards inside a link use that link automatically." },
    openOnClick: { type: ControlType.Boolean, title: "Open story", defaultValue: true },
    opensWhat: { type: ControlType.Enum, title: "Opens", options: ["own", "first"], optionTitles: ["Its own photos", "First story on the page"], defaultValue: "own", description: "First story on the page: the button opens the first story card of the page and follows it when the cards change. No photos are needed on this layer.", hidden: (p: any) => p.mode !== "trigger" },
    label: { type: ControlType.String, title: "Cursor label", defaultValue: "View" },
    group: { type: ControlType.String, title: "Dim group", defaultValue: "films", description: "Cards with the same group dim each other." },
    dim: { type: ControlType.Number, title: "Dim to", min: 0.2, max: 1, step: 0.05, defaultValue: 0.5 },
    fade: { type: ControlType.Number, title: "Fade", min: 0.3, max: 4, step: 0.1, unit: "s", defaultValue: 1.2 },
    hold: { type: ControlType.Number, title: "Hold", min: 2, max: 15, step: 0.5, unit: "s", defaultValue: 5 },
    zoom: { type: ControlType.Number, title: "Zoom", min: 1, max: 1.2, step: 0.01, defaultValue: 1.06 },
    delay: { type: ControlType.Number, title: "Delay", min: 0, max: 10, step: 0.1, unit: "s", defaultValue: 0, description: "Stagger tiles so they never move together." },
    tagColor: { type: ControlType.Color, title: "Tag text", defaultValue: "#F2EEE7" },
    tagFill: { type: ControlType.Color, title: "Tag fill", defaultValue: "rgba(14,14,13,0.35)" },
    tagLine: { type: ControlType.Color, title: "Tag line", defaultValue: "rgba(242,238,231,0.28)" },
})

// Put on a "View the story" link inside a card: opens the card's story in the lightbox.
export function openCinema(Component: any): ComponentType<any> {
    return (props: any) => {
        const onClick = (e) => {
            let node = (e.currentTarget as HTMLElement).parentElement
            let target: HTMLElement | null = null
            while (node && node !== document.body) {
                target = node.querySelector<HTMLElement>("[data-fl-film]")
                if (target) break
                node = node.parentElement
            }
            if (target && openCinemaFor(target)) {
                e.preventDefault()
                e.stopPropagation()
            }
        }
        return <Component {...props} onClickCapture={onClick} />
    }
}
