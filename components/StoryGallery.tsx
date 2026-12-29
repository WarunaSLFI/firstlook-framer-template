import * as React from "react"
import type { ComponentType } from "react"

/**
 * Story Gallery (code override). Put "storyGallery" on the frame that holds the gallery photos:
 * a grid with 2 columns whose photo layer repeats over the CMS field Gallery (photo height "Fit image").
 * The photos stay native layers, so Framer keeps their responsive images, lazy loading and alt texts.
 * - The first photo is full width, the rest sit two in a row. A last photo that would be alone in its
 *   row is full width too. With one column (a stack on phone) nothing changes.
 * - Any number of photos, landscape or portrait. A photo is never cropped.
 * - Click, Enter or Space on a photo opens the Story Lightbox with all photos of this story, on the
 *   photo that was chosen. The cover comes first when the page has one (Film Player marks it).
 *   Needs one Cinema Lightbox on the page or layout.
 * The canvas does not run overrides: there you see the plain 2 column grid. Check it in the preview.
 */

// --- gallery logic (plain DOM, no React) ---

// The photo layers of the grid that are on screen. Framer may wrap each one per breakpoint (ssr-variant).
function galleryPhotos(grid) {
    const out = []
    for (const child of Array.from(grid.children) as any[]) {
        if (child.tagName === "STYLE" || child.tagName === "SCRIPT") continue
        const inner = child.classList.contains("ssr-variant") ? (Array.from(child.children) as any[]).filter((k) => k.tagName !== "STYLE" && k.tagName !== "SCRIPT") : [child]
        for (const el of inner) if (el.getClientRects().length > 0 && el.querySelector("img")) out.push(el)
    }
    return out
}

function galleryColumns(grid) {
    const cs = getComputedStyle(grid)
    if (cs.display.indexOf("grid") < 0) return 1
    return cs.gridTemplateColumns.split(" ").filter((t) => t && t !== "none").length || 1
}

// Photo 1 full width; a last photo alone in its row full width. Also makes each photo a button.
function arrangeGallery(grid, label) {
    const items = galleryPhotos(grid)
    const n = items.length
    const cols = galleryColumns(grid)
    items.forEach((el, i) => {
        const wide = cols > 1 && (i === 0 || (i === n - 1 && (n - 1) % 2 === 1))
        const want = wide ? "1 / -1" : ""
        if (el.style.gridColumn !== want) el.style.gridColumn = want
        const img = el.querySelector("img")
        const name = label + " " + (i + 1) + " / " + n + (img && img.alt ? ": " + img.alt : "")
        if (el.getAttribute("role") !== "button") el.setAttribute("role", "button")
        if (el.getAttribute("tabindex") !== "0") el.setAttribute("tabindex", "0")
        if (el.getAttribute("aria-label") !== name) el.setAttribute("aria-label", name)
        if (el.style.cursor !== "pointer") el.style.cursor = "pointer"
    })
    return items
}

const asPhoto = (img) => ({ src: img.currentSrc || img.src, srcSet: img.getAttribute("srcset") || undefined, alt: img.alt || "" })
const fileOf = (src) => (src || "").split("?")[0].split("/").pop()

// The list for the lightbox: the cover first (if the page marks one), then the gallery photos.
function galleryStory(grid, items) {
    const photos = items.map((el) => asPhoto(el.querySelector("img")))
    const cover = (Array.from(document.querySelectorAll("img[data-fl-story-cover]")) as any[]).find((i) => i.getClientRects().length > 0)
    const coverFirst = !!cover && !photos.some((p) => fileOf(p.src) === fileOf(cover.currentSrc || cover.src))
    const h1 = document.querySelector("h1")
    return { title: ((h1 && h1.textContent) || "").trim(), photos: coverFirst ? [asPhoto(cover)].concat(photos) : photos, coverFirst }
}

// Same order rule as the lightbox: stories that are on screen, in page order, no doubles.
// A story on a button (Trigger) and on a card is counted once, at the card's place.
const storyKey = (f) => f.title + ((f.photos[0] && f.photos[0].src) || "").split("?")[0]
function storiesInOrder() {
    const all = (Array.from((((window as any).__flFilms as Map<string, any>) || new Map()).values()) as any[]).filter(
        (f) => f.photos && f.photos.length && f.el.isConnected && f.el.getClientRects().length > 0
    )
    all.sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
    const cards = new Set(all.filter((f) => !f.trigger).map(storyKey))
    const seen = new Set()
    return all.filter((f) => {
        const key = storyKey(f)
        if (f.trigger && cards.has(key)) return false
        return seen.has(key) ? false : (seen.add(key), true)
    })
}

function watchGallery(grid, id, label) {
    const w = window as any
    let items = []
    let coverFirst = false
    const update = () => {
        items = arrangeGallery(grid, label)
        const story = galleryStory(grid, items)
        coverFirst = story.coverFirst
        w.__flFilms = w.__flFilms || new Map()
        if (story.photos.length) w.__flFilms.set(id, { id, title: story.title, photos: story.photos, el: grid })
        else w.__flFilms.delete(id)
    }
    const open = (el) => {
        update()
        const i = items.indexOf(el)
        const index = storiesInOrder().findIndex((s) => s.el === grid)
        if (i < 0 || index < 0) return
        window.dispatchEvent(new CustomEvent("fl-cinema", { detail: { index, photo: i + (coverFirst ? 1 : 0), opener: el } }))
    }
    const itemOf = (target) => items.find((el) => el === target || el.contains(target))
    const onClick = (e) => {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        const el = itemOf(e.target)
        if (el) open(el)
    }
    const onKey = (e) => {
        if (e.key !== "Enter" && e.key !== " ") return
        const el = items.find((x) => x === e.target)
        if (!el) return
        e.preventDefault()
        open(el)
    }
    let raf = 0
    const later = () => {
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(update)
    }
    update()
    grid.addEventListener("click", onClick)
    grid.addEventListener("keydown", onKey)
    window.addEventListener("resize", later)
    const mo = new MutationObserver(later)
    mo.observe(grid, { childList: true, subtree: true })
    return () => {
        cancelAnimationFrame(raf)
        mo.disconnect()
        grid.removeEventListener("click", onClick)
        grid.removeEventListener("keydown", onKey)
        window.removeEventListener("resize", later)
        if (w.__flFilms) w.__flFilms.delete(id)
    }
}

// --- end of gallery logic ---

const OPEN_LABEL = "Open photo"

export function storyGallery(Component): ComponentType<any> {
    return React.forwardRef<any, any>(function StoryGalleryOverride(props, ref) {
        const mark = "sg" + React.useId().replace(/[^a-zA-Z0-9]/g, "")
        React.useEffect(() => {
            const grid = document.querySelector("." + mark)
            if (!grid) return
            return watchGallery(grid, mark, OPEN_LABEL)
        }, [mark])
        const css = "." + mark + ' [role="button"]:focus-visible{outline:3px solid #0E0E0D;outline-offset:-5px}'
        return (
            <>
                <style>{css}</style>
                <Component {...props} ref={ref} className={((props.className || "") + " " + mark).trim()} />
            </>
        )
    })
}
