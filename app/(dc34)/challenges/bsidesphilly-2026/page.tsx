import type { Metadata } from "next"
import type { ReactNode } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Bug,
  Calendar,
  ExternalLink,
  Globe,
  MapPin,
  MessageCircle,
  Siren,
  Trophy,
  Users,
} from "lucide-react"

import { ChallengeCatalog } from "@/components/bsidesphilly/challenge-catalog"
import { Faq } from "@/components/dc34/faq"
import { GradientDivider } from "@/components/dc34/gradient-divider"
import { IconChip } from "@/components/dc34/icon-chip"
import { PillBadge } from "@/components/dc34/pill-badge"
import { Button } from "@/components/ui/button"
import {
  DISCORD_URL,
  EVENT_URL,
  JOIN_URL,
  GEOSINT_URL,
  phillyChallenges,
} from "@/lib/content/bsidesphilly"

const title = "BTV CTF @ BSidesPhilly 2026 | Blue Team Village"
const description =
  "Join Blue Team Village on site at BSidesPhilly on December 11, 2026. 24 challenges in malware forensics, incident response, and GEOSINT. Roosevelt Room, 9 AM–5 PM Eastern."
const path = "/challenges/bsidesphilly-2026"

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  keywords: ["Blue Team Village", "BSidesPhilly 2026", "CTF", "Project Obsidian", "DFIR", "malware forensics", "GEOSINT"],
  // Page-level openGraph replaces the root one wholesale, so siteName is repeated here.
  openGraph: {
    title,
    description,
    url: path,
    siteName: "Blue Team Village CTF",
    locale: "en_US",
    type: "website",
    images: [{ url: "/obsidian.png", width: 400, height: 400, alt: "Blue Team Village Project Obsidian" }],
  },
  twitter: { card: "summary", title, description, images: ["/obsidian.png"] },
}

const sum = (items: readonly { points: number }[]) =>
  items.reduce((total, c) => total + c.points, 0).toLocaleString("en-US")
const byTrack = (track: string) => phillyChallenges.filter((c) => c.track === track)
const trackMeta = (track: string) => {
  const items = byTrack(track)
  return `${items.length} challenges · ${sum(items)} points`
}

const tracks = [
  { icon: Bug, tone: "gold" as const, title: "Malware forensics", meta: trackMeta("malware-forensics"), body: "Investigate Linux evidence across seven scenarios. Trace processes, persistence, configuration, and network artifacts." },
  { icon: Siren, tone: "magenta" as const, title: "Incident response", meta: trackMeta("incident-response"), body: "Reconstruct the Northbridge Logistics intrusion. The INC-030 questions are scored independently and can be attempted in any order." },
  { icon: Globe, tone: "mint" as const, title: "OSINT / GEOSINT", meta: trackMeta("osint"), body: "Read the landscape, inspect panoramic imagery, and locate the dropped pins. Browser-based; no Docker or virtual machine required." },
]

const schedule = [
  { time: "9:00 AM", title: "CTF starts", detail: "Roosevelt Room" },
  { time: "11:00–11:50 AM", title: "Learn how to run a CTF by Blue Team Village", detail: "Carlo Anez Mazurco · Whitman" },
  { time: "2:00 PM", title: "Scoreboard hidden", detail: "Competition continues" },
  { time: "5:00 PM", title: "CTF ends", detail: "Answer submission closes" },
]

const faq = [
  { order: 1, question: "Can I compete remotely?", answer: "Not for this event. Participation is currently restricted to BSidesPhilly attendees on site." },
  { order: 2, question: "Do I need a team or prior CTF experience?", answer: "You can compete solo or in a team of up to 8. Beginner-friendly investigations are included alongside advanced challenges. Ask BTV organizers for help getting started." },
  { order: 3, question: "Where do I submit GEOSINT answers?", answer: "Use the browser-based GEOSINT environment to investigate, then submit your answer in the corresponding Drop Pin problem in event 705." },
  { order: 4, question: "Do I need Kubernetes for every challenge?", answer: "No. OSINT runs in your browser. Malware and incident-response problems use their own documented environments. Use Kubernetes only when the problem explicitly requires it." },
  { order: 5, question: "Are there prizes?", answer: "Prizes have not been confirmed. Three winning places are planned; final details will come from the organizers." },
]

const linkClass = "text-teal-bright underline underline-offset-4 hover:text-mint"

export default function BSidesPhillyPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <Link
        href="/challenges"
        className="inline-flex items-center gap-1.5 text-sm text-mist transition-colors hover:text-teal-bright"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to challenges
      </Link>

      {/* Hero */}
      <section className="mt-10 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-mint">
          Friday, December 11, 2026 · Philadelphia
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-white md:text-6xl">
          BTV CTF <span className="animate-pulse-glow text-teal-bright">@</span>{" "}
          BSidesPhilly 2026
        </h1>
        <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-mist">
          Follow the evidence. Reconstruct the intrusion. Join Blue Team Village
          for a full day of malware forensics, incident response, and
          geographic investigation — the Ekoparty challenge lineup, brought to
          Philadelphia.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <PillBadge>
            <MapPin className="h-4 w-4 text-teal-bright" aria-hidden />
            Roosevelt Room · shared with Red Team Village
          </PillBadge>
          <PillBadge>Live! Casino &amp; Hotel Philadelphia · 900 Packer Ave</PillBadge>
          <PillBadge>
            <span className="text-teal-bright">On-site attendees only</span> · 9:00 AM–5:00 PM ET
          </PillBadge>
        </div>

        <div className="mt-10 flex flex-col flex-wrap justify-center gap-3 sm:flex-row">
          <Button asChild size="lg">
            <a href={JOIN_URL} target="_blank" rel="noopener noreferrer">
              Join the CTF
              <ExternalLink aria-hidden />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden />
              Join BTV Discord
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#setup">Prepare your system</a>
          </Button>
        </div>
      </section>

      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
        <Stat value={String(phillyChallenges.length)} label="Challenges" />
        <Stat value={sum(phillyChallenges)} label="Total points" />
        <Stat value={String(tracks.length)} label="Investigation tracks" />
        <Stat value="Up to 8" label="People per team" />
      </div>

      <GradientDivider className="my-16" />

      <Section eyebrow="Three tracks" heading="Choose your investigation">
        <p className="max-w-3xl leading-relaxed text-mist">
          The same lineup featured at Ekoparty, adapted from DEF CON 34 Project
          Obsidian. Start with a beginner investigation or take on an advanced
          problem. Challenge instructions and scoring in event 705 are
          authoritative.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {tracks.map((t) => (
            <div key={t.title} className="rounded-lg border border-white/[0.06] bg-navy-card p-5">
              <IconChip icon={t.icon} tone={t.tone} />
              <h3 className="mt-4 text-lg font-bold text-white">{t.title}</h3>
              <p className="mt-1 font-mono text-xs text-teal-bright">{t.meta}</p>
              <p className="mt-3 text-sm leading-relaxed text-mist">{t.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="participate" eyebrow="Getting started" heading="How to participate">
        <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
          <ol className="space-y-3">
            {[
              <>Join us on site in the Roosevelt Room at BSidesPhilly.</>,
              <><a href={JOIN_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>Join the CTF</a>, sign in, and compete solo or form a team of up to 8 people.</>,
              <>Choose a problem and read its approved resources and exact environment instructions.</>,
              <>Investigate the evidence and submit your answer in the corresponding event 705 problem.</>,
              <>Ask BTV organizers in the room or on Discord for help. Do not share flags or answers.</>,
            ].map((step, i) => (
              <li key={i} className="flex gap-3 leading-relaxed text-mist">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-teal/40 bg-teal/15 font-mono text-xs font-bold text-teal-bright">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <aside className="rounded-lg border border-mint/30 bg-mint/[0.05] p-5">
            <IconChip icon={Users} tone="mint" />
            <h3 className="mt-4 text-lg font-bold text-white">Compete together, on site</h3>
            <p className="mt-2 text-sm leading-relaxed text-mist">
              Participation is currently restricted to attendees at the venue.
              Three winning places are planned. Prizes have not been confirmed.
            </p>
          </aside>
        </div>
      </Section>

      <Section id="lineup" eyebrow="Lineup" heading="Challenge lineup">
        <p className="mb-6 max-w-3xl leading-relaxed text-mist">
          Each “Open problem” link goes to this BSidesPhilly competition. Access
          follows the event schedule; the platform determines current
          availability and scoring. Submit GEOSINT answers in the matching
          platform problem.
        </p>
        <ChallengeCatalog />
      </Section>

      <Section id="setup" eyebrow="Before you arrive" heading="System checklist">
        <p className="mb-6 max-w-3xl leading-relaxed text-mist">
          Prepare your tools before Friday. Use only the evidence, image, and
          commands specified in your chosen problem; requirements vary by track.
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          <Requirements
            title="Everyone"
            items={[
              "Bring your laptop, power supply, and an up-to-date browser.",
              "Confirm you can sign in to event 705 and join the BTV Discord.",
              "Check connectivity to BTV, SkillBit/MetaCTF, GEOSINT, and GitHub Container Registry.",
            ]}
          />
          <Requirements
            title="Malware & incident response"
            items={[
              "Install Docker Desktop or Docker Engine.",
              "Have at least 8 GB RAM; 20 GB free disk space is recommended.",
              "On Apple Silicon, follow the problem’s AMD64 emulation instructions when required.",
              "Download only available, approved artifacts. Keep samples inside the isolated environment.",
            ]}
          />
          <Requirements
            title="OSINT / GEOSINT"
            items={[
              "Enable JavaScript and WebGL.",
              "No Docker, VM, or local SIEM is required.",
              <>
                <a href={GEOSINT_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>Open GEOSINT</a>{" "}
                and follow the matching problem instructions.
              </>,
            ]}
          />
        </div>
        <details className="group mt-4 rounded-lg border border-white/[0.06] bg-navy-card open:border-teal/30">
          <summary className="cursor-pointer px-5 py-4 font-bold text-white">
            Only if your problem requires Kubernetes
          </summary>
          <p className="px-5 pb-5 text-sm leading-relaxed text-mist">
            Install Git and follow your operating system’s instructions in the{" "}
            <a className={linkClass} href="https://github.com/blueteamvillage/btv-k8s-sandbox-infrastructure" target="_blank" rel="noopener noreferrer">
              sandbox infrastructure repository
            </a>
            . The{" "}
            <Link className={linkClass} href="/setup">historical DEF CON setup guide</Link>{" "}
            is supplemental: its old download dates and AI-agent recommendations
            do not override event 705. Kubernetes and the advanced live-malware
            path are not general requirements for this event.
          </p>
        </details>
      </Section>

      <Section id="schedule" eyebrow="December 11 · All times Eastern (EST, UTC−5)" heading="Friday’s schedule">
        <dl className="divide-y divide-white/[0.06] rounded-lg border border-white/[0.06] bg-navy-card">
          {schedule.map((row) => (
            <div key={row.time} className="grid gap-1 px-5 py-4 sm:grid-cols-[170px_1fr]">
              <dt className="font-mono text-sm font-bold text-mint">{row.time}</dt>
              <dd>
                <p className="font-bold text-white">{row.title}</p>
                <p className="mt-0.5 text-sm text-mist">{row.detail}</p>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-mist">
          The BTV session covers building and running CTFs, from challenge
          development to event operations.{" "}
          <a href="https://bsidesphilly.org/schedule" target="_blank" rel="noopener noreferrer" className={linkClass}>
            View the conference schedule
          </a>{" "}
          for the latest session details.
        </p>
      </Section>

      <Section id="rules" eyebrow="Rules" heading="Fair play & eligibility">
        <Requirements
          title="Before you play"
          items={[
            "On-site BSidesPhilly attendees only. Compete individually or in teams of up to 8.",
            "Chat-based LLM tools are allowed, including reasoning models. Agentic tools that automate challenge solving are not allowed for competitive participation.",
            "If you want to experiment with agentic tools, speak with organizers first about a noncompetitive entry hidden from the scoreboard. The on-site participation restriction still applies.",
            "Do not attack the platform, other participants, or systems outside the CTF.",
            "No outside human help; internet research is allowed. Contact organizers for event assistance.",
            "Do not publish challenges, flags, answers, or writeups online.",
          ]}
        />
        <div className="mt-4 flex gap-4 rounded-lg border border-gold/30 bg-gold/[0.05] p-5">
          <IconChip icon={Trophy} tone="gold" />
          <div>
            <p className="font-bold text-white">Three winning places · prizes unconfirmed</p>
            <p className="mt-1 text-sm leading-relaxed text-mist">
              No prizes are promised. Follow organizer announcements for final
              results and winner details.
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm text-mist">
          Read the full{" "}
          <a href={EVENT_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>event 705 instructions</a>{" "}
          and the{" "}
          <Link href="/code-of-conduct" className={linkClass}>BTV code of conduct</Link>{" "}
          before participating.
        </p>
      </Section>

      <Section id="faq" eyebrow="FAQ" heading="Questions before you play?">
        <Faq items={faq} />
      </Section>

      <GradientDivider className="my-16" />

      <section className="rounded-lg border border-teal/30 bg-teal/[0.06] p-6 text-center md:p-8">
        <IconChip icon={Calendar} tone="teal" />
        <h2 className="mt-4 text-3xl font-black text-white">Find your blue team.</h2>
        <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-mist">
          Meet BTV organizers in the Roosevelt Room, shared with Red Team
          Village. Join Discord for event updates and technical help. Keep
          challenge answers out of public channels.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild size="lg">
            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden />
              Join BTV Discord
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={JOIN_URL} target="_blank" rel="noopener noreferrer">
              Join the CTF
              <ExternalLink aria-hidden />
            </a>
          </Button>
        </div>
      </section>
    </div>
  )
}

function Section({ id, eyebrow, heading, children }: { id?: string; eyebrow: string; heading: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 pt-14 first:pt-0">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-mint">{eyebrow}</p>
      <h2 className="mt-2 mb-5 text-2xl font-black text-white md:text-3xl">{heading}</h2>
      {children}
    </section>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-lg border border-white/[0.06] bg-navy-card p-4 text-center">
      <div className="font-mono text-3xl font-bold text-teal-bright">{value}</div>
      <div className="mt-1 text-sm text-fog">{label}</div>
    </div>
  )
}

function Requirements({ title, items }: { title: string; items: ReactNode[] }) {
  return (
    <div className="rounded-lg border border-white/[0.06] bg-navy-card p-5">
      <h3 className="text-base font-bold text-white">{title}</h3>
      <ul className="mt-3 space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2 text-sm leading-relaxed text-mist">
            <span className="text-teal-bright" aria-hidden>·</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
