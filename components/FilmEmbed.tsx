import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

// Film Player: the film at the top of a story page.
// - Film URL (Vimeo / YouTube): nothing is requested until the visitor clicks "Watch film".
//   Uses youtube-nocookie.com and Vimeo's dnt=1 (do-not-track).
// - No Film URL: the poster photo is shown as a still (Still without film on), so the page still opens
//   with a picture. Turn it off to hide the player.
// The poster loads with the page (it is usually the first thing on screen) and the box keeps its
// 16:9 shape, so nothing moves when the film starts.

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function FilmEmbed(props) {
    const { url, runtime, poster, title, label, stillWithout, maxSize, sidePadding, topSpace, bottomSpace, textColor, fill, lineColor } = props
    const [playing, setPlaying] = React.useState(false)
    const src = React.useMemo(() => toEmbed(url), [url])
    const onCanvas = RenderTarget.current() === RenderTarget.canvas

    if (!src) {
        if (stillWithout && poster?.src)
            return (
                <div style={wrap(sidePadding, topSpace, bottomSpace)}>
                    <div style={{ ...frame(maxSize), position: "relative", overflow: "hidden", borderRadius: 4, background: "#0E0E0D" }}>
                        <img data-fl-story-cover="" src={poster.src} srcSet={poster.srcSet} sizes={`min(100vw, ${maxSize}px)`} alt={poster.alt || ""} decoding="async" fetchPriority="high"
                            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: poster.positionX ? `${poster.positionX} ${poster.positionY || "50%"}` : undefined }} />
                    </div>
                </div>
            )
        if (!onCanvas) return null
        return (
            <div style={wrap(sidePadding, topSpace, bottomSpace)}>
                <div style={{ ...frame(maxSize), display: "flex", alignItems: "center", justifyContent: "center", border: `1px dashed ${lineColor}`, color: textColor, font: "400 13px/1.5 var(--fl-text-font, 'Lato', sans-serif)", letterSpacing: "0.15em", textTransform: "uppercase", textAlign: "center", padding: 24, boxSizing: "border-box", aspectRatio: "auto", minHeight: 96 }}>
                    {url ? "Film URL not recognised. Paste a Vimeo or YouTube link." : "Film player: add a Film URL in the CMS (or a Poster to show a still)"}
                </div>
            </div>
        )
    }

    const button = label + (runtime ? ` · ${runtime}` : "")
    return (
        <div style={wrap(sidePadding, topSpace, bottomSpace)}>
            <div style={{ ...frame(maxSize), position: "relative", overflow: "hidden", borderRadius: 4, background: "#0E0E0D" }}>
                {playing ? (
                    <iframe
                        src={src}
                        title={title ? `${title}, wedding film` : "Wedding film"}
                        allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                        allowFullScreen
                        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
                    />
                ) : (
                    <button
                        type="button"
                        onClick={() => setPlaying(true)}
                        aria-label={`${button}${title ? `: ${title}` : ""}`}
                        className="fe-btn"
                        style={{ all: "unset", cursor: "pointer", position: "absolute", inset: 0, display: "block" }}
                    >
                        {poster?.src && (
                            <img src={poster.src} srcSet={poster.srcSet} sizes={`min(100vw, ${maxSize}px)`} alt="" decoding="async" fetchPriority="high"
                                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: poster.positionX ? `${poster.positionX} ${poster.positionY || "50%"}` : undefined }} />
                        )}
                        <span style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(14,14,13,0.05), rgba(14,14,13,0.45))" }} />
                        <span className="fe-pill" style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", display: "inline-flex", alignItems: "center", gap: 12, padding: "14px 22px", minHeight: 44, boxSizing: "border-box", borderRadius: 4, background: fill, color: textColor, font: "400 13px/1 var(--fl-text-font, 'Lato', sans-serif)", letterSpacing: "0.15em", textTransform: "uppercase", whiteSpace: "nowrap", backdropFilter: "blur(8px)" }}>
                            <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true"><path d="M0 0l10 6-10 6z" fill="currentColor" /></svg>
                            {button}
                        </span>
                    </button>
                )}
            </div>
            <style>{`.fe-btn:focus-visible .fe-pill{outline:2px solid ${textColor};outline-offset:3px}`}</style>
        </div>
    )
}

const wrap = (side, top, bottom) => ({ width: "100%", padding: `${top}px ${side}px ${bottom}px`, boxSizing: "border-box" as const, display: "flex", justifyContent: "center" })
const frame = (max) => ({ width: "100%", maxWidth: max, aspectRatio: "16 / 9" })

function toEmbed(raw) {
    const u = (raw || "").trim()
    if (!u) return null
    let m = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/i)
    if (m) return `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0&modestbranding=1&playsinline=1`
    m = u.match(/vimeo\.com\/(?:.*\/)?(?:video\/)?(\d+)(?:\/([\da-f]+))?(?:.*[?&]h=([\da-f]+))?/i)
    if (m) {
        const hash = m[2] || m[3]
        return `https://player.vimeo.com/video/${m[1]}?dnt=1&autoplay=1&title=0&byline=0&portrait=0${hash ? `&h=${hash}` : ""}`
    }
    return null
}

FilmEmbed.displayName = "Film Player"
FilmEmbed.defaultProps = {
    url: "", runtime: "", title: "", label: "Watch film", stillWithout: true, maxSize: 1104, sidePadding: 48, topSpace: 0, bottomSpace: 48,
    textColor: "#F2EEE7", fill: "rgba(14,14,13,0.68)", lineColor: "rgba(36,32,28,0.22)",
}

addPropertyControls(FilmEmbed, {
    url: { type: ControlType.String, title: "Film URL", placeholder: "https://vimeo.com/… or YouTube link", description: "Optional. A Vimeo or YouTube link." },
    runtime: { type: ControlType.String, title: "Runtime", placeholder: "12:48" },
    poster: { type: ControlType.ResponsiveImage, title: "Poster" },
    title: { type: ControlType.String, title: "Film title" },
    label: { type: ControlType.String, title: "Button", defaultValue: "Watch film" },
    stillWithout: { type: ControlType.Boolean, title: "No film", enabledTitle: "Photo", disabledTitle: "Hide", defaultValue: true, description: "With no Film URL: show the poster as a still, or hide the player." },
    maxSize: { type: ControlType.Number, title: "Max size", min: 320, max: 1920, step: 8, unit: "px", defaultValue: 1104 },
    sidePadding: { type: ControlType.Number, title: "Side space", min: 0, max: 120, unit: "px", defaultValue: 48 },
    topSpace: { type: ControlType.Number, title: "Top space", min: 0, max: 240, unit: "px", defaultValue: 0 },
    bottomSpace: { type: ControlType.Number, title: "Bottom space", min: 0, max: 240, unit: "px", defaultValue: 48 },
    textColor: { type: ControlType.Color, title: "Text", defaultValue: "#F2EEE7" },
    fill: { type: ControlType.Color, title: "Button fill", defaultValue: "rgba(14,14,13,0.68)" },
    lineColor: { type: ControlType.Color, title: "Hint line", defaultValue: "rgba(36,32,28,0.22)" },
})
