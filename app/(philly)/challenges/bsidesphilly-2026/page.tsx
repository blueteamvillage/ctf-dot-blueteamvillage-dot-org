import type { Metadata } from "next"
import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Bug, MapPin, MessageCircle, ShieldCheck, Users } from "lucide-react"
import { ChallengeCatalog } from "@/components/bsidesphilly/challenge-catalog"
import { Faq } from "@/components/dc34/faq"
import { DISCORD_URL, EVENT_URL, GEOSINT_URL } from "@/lib/content/bsidesphilly"
import "./philly.css"

const title = "BTV CTF @ BSidesPhilly 2026 | Blue Team Village"
const description = "Join Blue Team Village on site at BSidesPhilly on December 11, 2026. 24 challenges in malware forensics, incident response, and GEOSINT. Roosevelt Room, 9 AM–5 PM Eastern."
const path = "/challenges/bsidesphilly-2026"
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: path },
  keywords: ["Blue Team Village", "BSidesPhilly 2026", "CTF", "Project Obsidian", "DFIR", "malware forensics", "GEOSINT"],
  openGraph: { title, description, url: path, locale: "en_US", type: "website", images: [{ url: "/obsidian.png", width: 400, height: 400, alt: "Blue Team Village Project Obsidian" }] },
  twitter: { card: "summary", title, description, images: ["/obsidian.png"] },
}

function Action({ href, children, primary = false }: { href: string; children: ReactNode; primary?: boolean }) {
  return <a href={href} className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-md border px-5 py-3 text-sm font-bold ${primary ? "border-teal bg-teal text-white hover:bg-teal-dark" : "border-white/20 bg-white/[0.03] text-fog hover:bg-white/[0.08]"}`}>{children}</a>
}
function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <section id={id} className="border-t border-white/10 py-12 md:py-16"><h2 className="mb-6 text-3xl font-black tracking-tight text-white">{title}</h2>{children}</section>
}

export default function BSidesPhillyPage() {
  return <div className="philly-page min-h-screen">
    <a href="#event-title" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-mint focus:p-3 focus:text-navy-deep">Skip to event details</a>
    <header className="border-b border-white/10 bg-navy-deep">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
        <Link href="/" className="flex items-center gap-3"><Image src="/btv_logo.png" width={40} height={40} alt="" /><span className="font-black text-white">Blue Team Village <span className="block text-sm font-normal text-mist">CTF @ BSidesPhilly 2026</span></span></Link>
        <nav aria-label="Event" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-fog">
          <a href="#lineup" className="py-2">Challenges</a><a href="#setup" className="py-2">Checklist</a><a href="#schedule" className="py-2">Schedule</a><a href="#rules" className="py-2">Rules</a><a href={DISCORD_URL} className="inline-flex items-center gap-2 py-2 font-bold text-mint"><MessageCircle className="size-4" aria-hidden="true" />Join BTV Discord</a>
        </nav>
      </div>
    </header>
    <main className="mx-auto max-w-6xl px-6">
      <section className="grid items-center gap-10 py-14 md:grid-cols-[1fr_270px] md:py-20">
        <div>
          <p className="mb-4 font-mono text-sm text-mint">Friday, December 11, 2026 · Philadelphia</p>
          <h1 id="event-title" tabIndex={-1} className="text-4xl leading-[1.08] font-black tracking-tight text-white sm:text-5xl lg:text-6xl">BTV CTF<br />@ BSidesPhilly 2026</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">Follow the evidence. Reconstruct the intrusion. Join Blue Team Village for a full day of malware forensics, incident response, and geographic investigation.</p>
          <p className="mt-5 flex items-center gap-2 text-fog"><MapPin className="size-5 shrink-0 text-teal-bright" aria-hidden="true" />Roosevelt Room · shared with Red Team Village</p>
          <p className="mt-2 text-sm text-mist">Live! Casino &amp; Hotel Philadelphia · 900 Packer Ave</p>
          <div className="mt-8 flex flex-col flex-wrap gap-3 sm:flex-row"><Action href={EVENT_URL} primary>Join the CTF <ArrowUpRight className="size-4" aria-hidden="true" /></Action><Action href={DISCORD_URL}><MessageCircle className="size-4" aria-hidden="true" />Join BTV Discord</Action><Action href="#setup">Prepare your system</Action></div>
          <p className="mt-4 text-sm font-bold text-mint">On-site BSidesPhilly attendees only · 9:00 AM–5:00 PM Eastern</p>
        </div>
        <div className="hidden md:block"><Image src="/obsidian.png" width={270} height={270} alt="Project Obsidian" priority className="mx-auto h-auto w-full" /><p className="mt-4 text-center text-sm text-mist">The Ekoparty challenge lineup,<br />brought to Philadelphia.</p></div>
      </section>
      <dl className="grid grid-cols-2 gap-6 border-y border-white/10 py-7 sm:grid-cols-4">
        {[["24", "Challenges"], ["3,900", "Total points"], ["3", "Investigation tracks"], ["Up to 8", "People per team"]].map(([value, label]) => <div key={label}><dt className="text-sm text-mist">{label}</dt><dd className="mt-1 text-3xl font-black text-white">{value}</dd></div>)}
      </dl>
      <section className="py-12 md:py-16">
        <h2 className="text-3xl font-black text-white">Choose your investigation</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-mist">The same 24-challenge lineup featured at Ekoparty, adapted from DEF CON 34 Project Obsidian. Start with a beginner investigation or take on an advanced problem. Challenge instructions and scoring in event 705 are authoritative.</p>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {[
            { Icon: Bug, title: "Malware forensics", meta: "10 challenges · 2,100 points", body: "Investigate Linux evidence across seven scenarios. Trace processes, persistence, configuration, and network artifacts." },
            { Icon: ShieldCheck, title: "Incident response", meta: "6 challenges · 600 points", body: "Reconstruct the Northbridge Logistics intrusion. The six INC-030 questions are scored independently and can be attempted in any order." },
            { Icon: MapPin, title: "OSINT / GEOSINT", meta: "8 challenges · 1,200 points", body: "Read the landscape, inspect panoramic imagery, and locate the dropped pins. Browser-based; no Docker or virtual machine required." },
          ].map(({ Icon, title, meta, body }) => <div key={title}><Icon className="mb-4 size-7 text-mint" aria-hidden="true" /><h3 className="text-xl font-bold text-white">{title}</h3><p className="mt-2 text-sm text-teal-bright">{meta}</p><p className="mt-3 text-sm leading-relaxed text-mist">{body}</p></div>)}
        </div>
      </section>
      <Section id="participate" title="How to participate">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
          <ol className="list-decimal space-y-3 pl-5 leading-relaxed text-mist"><li>Join us on site in the Roosevelt Room at BSidesPhilly.</li><li><a href={EVENT_URL} className="philly-link">Join the CTF</a>, sign in, and compete solo or form a team of up to 8 people.</li><li>Choose a problem and read its approved resources and exact environment instructions.</li><li>Investigate the evidence and submit your answer in the corresponding event 705 problem.</li><li>Ask BTV organizers in the room or on Discord for help. Do not share flags or answers.</li></ol>
          <aside className="rounded-lg border border-mint/30 bg-mint/5 p-6"><Users className="size-6 text-mint" aria-hidden="true" /><h3 className="mt-3 text-xl font-bold text-white">Compete together, on site</h3><p className="mt-3 leading-relaxed text-mist">Participation is currently restricted to attendees at the venue. Three winning places are planned. Prizes have not been confirmed.</p></aside>
        </div>
      </Section>
      <Section id="lineup" title="Challenge lineup">
        <p className="mb-7 max-w-3xl leading-relaxed text-mist">Browse the 24 planned challenges below. Each “Open problem” link goes to this BSidesPhilly competition. Access follows the event schedule; the platform determines current availability and scoring. Submit GEOSINT answers in the matching platform problem.</p>
        <ChallengeCatalog />
      </Section>
      <Section id="setup" title="Before you arrive: system checklist">
        <p className="mb-8 max-w-3xl leading-relaxed text-mist">Prepare your tools before Friday. Use only the evidence, image, and commands specified in your chosen problem; requirements vary by track.</p>
        <div className="grid gap-8 md:grid-cols-2">
          <div><h3 className="text-xl font-bold text-white">Everyone</h3><ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-mist"><li>Bring your laptop, power supply, and an up-to-date browser.</li><li>Confirm you can sign in to event 705 and join the BTV Discord.</li><li>Check connectivity to BTV, SkillBit/MetaCTF, GEOSINT, and GitHub Container Registry.</li></ul><h3 className="mt-8 text-xl font-bold text-white">OSINT / GEOSINT</h3><ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-mist"><li>Enable JavaScript and WebGL.</li><li>No Docker, VM, or local SIEM is required.</li><li><a href={GEOSINT_URL} className="philly-link">Open GEOSINT</a> and follow the matching problem instructions.</li></ul></div>
          <div><h3 className="text-xl font-bold text-white">Malware &amp; incident response</h3><ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-mist"><li>Install Docker Desktop or Docker Engine.</li><li>Have at least 8 GB RAM; 20 GB free disk space is recommended.</li><li>On Apple Silicon, follow the problem’s AMD64 emulation instructions when required.</li><li>Download only available, approved artifacts. Keep samples inside the isolated environment.</li></ul><details className="mt-8 rounded-lg border border-white/15 bg-navy-card p-5"><summary className="cursor-pointer font-bold text-white">Only if your problem requires Kubernetes</summary><p className="mt-4 text-sm leading-relaxed text-mist">Install Git and follow your operating system’s instructions in the <a className="philly-link" href="https://github.com/blueteamvillage/btv-k8s-sandbox-infrastructure">sandbox infrastructure repository</a>. The <Link className="philly-link" href="/setup">historical DEF CON setup guide</Link> is supplemental: its old download dates and AI-agent recommendations do not override event 705. Kubernetes and the advanced live-malware path are not general requirements for this event.</p></details></div>
        </div>
      </Section>
      <Section id="schedule" title="Friday’s schedule">
        <p className="mb-6 text-mist">December 11, 2026 · All times Eastern (EST, UTC−5).</p>
        <dl className="divide-y divide-white/10">
          {[["9:00 AM", "CTF starts", "Roosevelt Room"], ["11:00–11:50 AM", "Learn how to run a CTF by Blue Team Village", "Carlo Anez Mazurco · Whitman"], ["2:00 PM", "Scoreboard hidden", "Competition continues"], ["5:00 PM", "CTF ends", "Answer submission closes"]].map(([time, title, detail]) => <div key={time} className="grid gap-2 py-5 sm:grid-cols-[190px_1fr]"><dt className="font-mono text-sm font-bold text-mint">{time}</dt><dd><p className="font-bold text-white">{title}</p><p className="mt-1 text-sm text-mist">{detail}</p></dd></div>)}
        </dl><p className="mt-5 text-sm text-mist">The BTV session covers building and running CTFs, from challenge development to event operations. <a href="https://bsidesphilly.org/schedule" className="philly-link">View the conference schedule</a> for the latest session details.</p>
      </Section>
      <Section id="rules" title="Fair play & eligibility">
        <ul className="list-disc space-y-3 pl-5 leading-relaxed text-mist"><li>On-site BSidesPhilly attendees only. Compete individually or in teams of up to 8.</li><li>Chat-based LLM tools are allowed, including reasoning models. Agentic tools that automate challenge solving are not allowed for competitive participation.</li><li>If you want to experiment with agentic tools, speak with organizers first about a noncompetitive entry hidden from the scoreboard. The on-site participation restriction still applies.</li><li>Do not attack the platform, other participants, or systems outside the CTF.</li><li>No outside human help; internet research is allowed. Contact organizers for event assistance.</li><li>Do not publish challenges, flags, answers, or writeups online.</li></ul>
        <div className="mt-6 border-l-2 border-mint pl-5"><p className="font-bold text-white">Three winning places · prizes unconfirmed</p><p className="mt-2 leading-relaxed text-mist">No prizes are promised. Follow organizer announcements for final results and winner details.</p></div>
        <p className="mt-6 text-sm text-mist">Read the full <a href={EVENT_URL} className="philly-link">event 705 instructions</a> and the <Link href="/code-of-conduct" className="philly-link">BTV code of conduct</Link> before participating.</p>
      </Section>
      <Section id="faq" title="Questions before you play?">
        <Faq items={[
          { order: 1, question: "Can I compete remotely?", answer: "Not for this event. Participation is currently restricted to BSidesPhilly attendees on site." },
          { order: 2, question: "Do I need a team or prior CTF experience?", answer: "You can compete solo or in a team of up to 8. Beginner-friendly investigations are included alongside advanced challenges. Ask BTV organizers for help getting started." },
          { order: 3, question: "Where do I submit GEOSINT answers?", answer: "Use the browser-based GEOSINT environment to investigate, then submit your answer in the corresponding Drop Pin problem in event 705." },
          { order: 4, question: "Do I need Kubernetes for every challenge?", answer: "No. OSINT runs in your browser. Malware and incident-response problems use their own documented environments. Use Kubernetes only when the problem explicitly requires it." },
          { order: 5, question: "Are there prizes?", answer: "Prizes have not been confirmed. Three winning places are planned; final details will come from the organizers." },
        ]} />
      </Section>
      <section className="mb-16 rounded-lg border border-teal/30 bg-navy-card p-7 sm:p-10"><h2 className="text-3xl font-black text-white">Find your blue team.</h2><p className="mt-4 max-w-2xl leading-relaxed text-mist">Meet BTV organizers in the Roosevelt Room, shared with Red Team Village. Join Discord for event updates and technical help. Keep challenge answers out of public channels.</p><div className="mt-6 flex flex-col gap-3 sm:flex-row"><Action href={DISCORD_URL} primary><MessageCircle className="size-4" aria-hidden="true" />Join BTV Discord</Action><Action href={EVENT_URL}>Join the CTF</Action></div></section>
    </main>
    <footer className="border-t border-white/10 bg-navy-deep"><div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8 text-sm text-mist"><p>Blue Team Village CTF @ BSidesPhilly 2026 · Scored on SkillBit / MetaCTF</p><nav aria-label="Resources and policies" className="flex flex-wrap gap-x-6 gap-y-3"><a href="https://www.blueteamvillage.org/">Blue Team Village</a><a href="https://bsidesphilly.org/">BSidesPhilly</a><Link href="/">DEF CON 34</Link><Link href="/challenges/ekoparty-2026-bluespace">Ekoparty 2026 archive</Link><Link href="/code-of-conduct">Code of conduct</Link><Link href="/privacy-policy">Privacy</Link><Link href="/terms-of-service">Terms</Link></nav></div></footer>
  </div>
}
