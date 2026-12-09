"use client"

import { useState } from "react"
import { ExternalLink, Globe } from "lucide-react"

import { Button } from "@/components/ui/button"
import { EVENT_URL, GEOSINT_URL, phillyChallenges } from "@/lib/content/bsidesphilly"

const tracks = [
  ["all", "All challenges"],
  ["malware-forensics", "Malware forensics"],
  ["incident-response", "Incident response"],
  ["osint", "OSINT / GEOSINT"],
] as const

// Full class strings, looked up by key, so Tailwind can see them at build time.
const DIFFICULTY_CLASS: Record<string, string> = {
  Beginner: "border-mint/40 bg-mint/10 text-mint",
  Intermediate: "border-teal/40 bg-teal/15 text-teal-bright",
  Advanced: "border-gold/40 bg-gold/10 text-gold",
  TBA: "border-white/10 bg-white/[0.03] text-haze",
}

const chip = "inline-flex w-fit items-center rounded-md border px-2 py-0.5 text-xs font-bold"

export function ChallengeCatalog() {
  const [track, setTrack] = useState<string>("all")
  const [difficulty, setDifficulty] = useState("all")
  const visible = phillyChallenges.filter(
    (c) => (track === "all" || c.track === track) && (difficulty === "all" || c.difficulty === difficulty)
  )

  return (
    <>
      <div role="group" aria-label="Filter challenges by track" className="flex flex-wrap gap-2">
        {tracks.map(([id, label]) => {
          const active = track === id
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => setTrack(id)}
              className={
                active
                  ? "inline-flex items-center gap-1.5 rounded-md border border-teal/50 bg-teal/20 px-3 py-1.5 text-sm font-bold text-teal-bright transition-colors"
                  : "inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-mist transition-colors hover:border-white/20 hover:bg-white/[0.07]"
              }
            >
              {label}
              <span className="font-mono text-xs text-haze">
                {id === "all" ? phillyChallenges.length : phillyChallenges.filter((c) => c.track === id).length}
              </span>
            </button>
          )
        })}
      </div>

      <div className="my-6 flex flex-wrap items-center justify-between gap-4">
        <p role="status" aria-atomic="true" className="font-mono text-sm text-haze">
          {visible.length} challenges · {visible.reduce((sum, c) => sum + c.points, 0).toLocaleString("en-US")} points shown
        </p>
        <div className="flex items-center gap-3 text-sm text-mist">
          <label htmlFor="difficulty">Difficulty</label>
          <select
            id="difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="rounded-md border border-white/10 bg-navy-card px-3 py-1.5 text-fog outline-hidden focus-visible:ring-[3px] focus-visible:ring-teal-bright/50"
          >
            <option value="all">All difficulties</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
            <option value="TBA">Not assigned</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((c) => (
          <article
            key={c.id}
            className="flex min-w-0 flex-col rounded-lg border border-white/[0.06] bg-navy-card p-5 transition-colors hover:border-teal/30"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-mono text-xs text-haze">{c.scenario} · #{c.id}</p>
                <h3 className="mt-1 text-lg font-bold leading-snug text-white">{c.title}</h3>
              </div>
              <span className="shrink-0 rounded-md border border-teal/40 bg-teal/15 px-2 py-0.5 font-mono text-sm font-bold text-teal-bright">
                {c.points}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className={`${chip} ${DIFFICULTY_CLASS[c.difficulty]}`}>
                {c.difficulty === "TBA" ? "Difficulty not assigned" : c.difficulty}
              </span>
              <span className="inline-flex w-fit items-center rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-xs text-mist">
                {c.environment}
              </span>
            </div>
            <p className="mt-4 grow text-sm leading-relaxed text-mist">{c.description}</p>
            <div className="mt-5 space-y-2">
              <Button asChild size="sm" className="w-full">
                <a href={`${EVENT_URL}problem?p=${c.id}`} target="_blank" rel="noopener noreferrer">
                  <ExternalLink aria-hidden />
                  Open problem<span className="sr-only">: {c.title} (opens in a new tab)</span>
                </a>
              </Button>
              {c.track === "osint" && (
                <Button asChild size="sm" variant="outline" className="w-full">
                  <a href={GEOSINT_URL} target="_blank" rel="noopener noreferrer">
                    <Globe aria-hidden />
                    Open GEOSINT<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </Button>
              )}
            </div>
          </article>
        ))}
      </div>

      {visible.length === 0 && (
        <p className="rounded-lg border border-white/[0.06] bg-navy-card p-6 text-mist">
          No challenges match these filters. Select another track or choose “All difficulties.”
        </p>
      )}
    </>
  )
}
