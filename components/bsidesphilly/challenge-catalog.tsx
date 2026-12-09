"use client"

import { useState } from "react"
import { ExternalLink } from "lucide-react"
import { EVENT_URL, GEOSINT_URL, phillyChallenges } from "@/lib/content/bsidesphilly"

const tracks = [
  ["all", "All challenges"],
  ["malware-forensics", "Malware forensics"],
  ["incident-response", "Incident response"],
  ["osint", "OSINT / GEOSINT"],
] as const

export function ChallengeCatalog() {
  const [track, setTrack] = useState<string>("all")
  const [difficulty, setDifficulty] = useState("all")
  const visible = phillyChallenges.filter(c =>
    (track === "all" || c.track === track) && (difficulty === "all" || c.difficulty === difficulty))

  return <>
    <div role="group" aria-label="Filter challenges by track" className="flex flex-wrap gap-2">
      {tracks.map(([id, label]) => <button key={id} type="button" aria-pressed={track === id}
        onClick={() => setTrack(id)} className={`min-h-11 rounded-md border px-4 py-2 text-sm font-bold ${track === id ? "border-teal-bright bg-teal/20 text-white" : "border-white/20 text-mist hover:text-white"}`}>
        {label} <span className="ml-1 text-mist">{id === "all" ? phillyChallenges.length : phillyChallenges.filter(c => c.track === id).length}</span>
      </button>)}
    </div>
    <div className="my-6 flex flex-wrap items-center justify-between gap-4">
      <p role="status" aria-atomic="true" className="text-sm text-mist">{visible.length} challenges · {visible.reduce((sum, c) => sum + c.points, 0).toLocaleString("en-US")} points shown</p>
      <div className="flex items-center gap-3 text-sm">
        <label htmlFor="difficulty">Difficulty</label>
        <select id="difficulty" value={difficulty} onChange={e => setDifficulty(e.target.value)} className="min-h-11 rounded-md border border-white/20 bg-navy-card px-3 text-fog">
          <option value="all">All difficulties</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option><option value="TBA">Not assigned</option>
        </select>
      </div>
    </div>
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {visible.map(c => <article key={c.id} className="flex min-w-0 flex-col rounded-lg border border-white/10 bg-navy-card p-5">
        <div className="flex items-start justify-between gap-3"><p className="font-mono text-xs text-mist">{c.scenario} · #{c.id}</p><span className="shrink-0 font-mono text-sm font-bold text-mint">{c.points} pts</span></div>
        <h3 className="mt-3 text-lg font-bold leading-snug text-white">{c.title}</h3>
        <p className="mt-3 text-xs text-mist">{c.difficulty === "TBA" ? "Difficulty not assigned" : c.difficulty} · {c.environment}</p>
        <p className="mt-4 grow text-sm leading-relaxed text-mist">{c.description}</p>
        <a className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-teal px-3 py-2 text-sm font-bold text-white hover:bg-teal-dark" href={`${EVENT_URL}problem?p=${c.id}`} target="_blank" rel="noopener noreferrer" aria-label={`Open problem: ${c.title}`}>
          Open problem <ExternalLink className="size-4" aria-hidden="true" />
        </a>
        {c.track === "osint" && <a href={GEOSINT_URL} target="_blank" rel="noopener noreferrer" className="mt-2 py-2 text-center text-sm text-teal-bright underline underline-offset-4">Open GEOSINT</a>}
      </article>)}
    </div>
    {visible.length === 0 && <p className="rounded-lg border border-white/10 p-6 text-mist">No challenges match these filters. Select another track or choose “All difficulties.”</p>}
  </>
}
