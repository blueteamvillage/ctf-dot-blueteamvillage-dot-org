"use client"

import { Fragment, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ChevronDown, Menu, X, ExternalLink } from "lucide-react"

import { Button } from "@/components/ui/button"

const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/challenges", label: "Challenges" },
  { href: "/setup", label: "Setup" },
  { href: "/rules", label: "Rules" },
  { href: "/faq", label: "FAQ" },
  { href: "/past-winners", label: "Past Winners" },
  { href: "/about", label: "About" },
]

// Rendered as the "Villages" dropdown right after Challenges.
const villageLinks = [
  { href: "/challenges/bsidesphilly-2026", label: "BSidesPhilly 2026" },
  { href: "/challenges/ekoparty-2026-bluespace", label: "EkoParty 2026" },
]

export function Header({
  announcement,
  ctfPlatformName,
  ctfPlatformUrl,
}: {
  announcement?: { text: string; url?: string }
  ctfPlatformName: string
  ctfPlatformUrl: string
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isVillagesOpen, setIsVillagesOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50">
      {announcement && (
        <div className="border-b border-teal/30 bg-teal-dark">
          <div className="mx-auto max-w-6xl px-6 py-2 text-center text-sm font-bold text-white">
            {announcement.url ? (
              <a href={announcement.url} className="underline underline-offset-2 hover:text-mint">
                {announcement.text}
              </a>
            ) : (
              announcement.text
            )}
          </div>
        </div>
      )}

      <div className="border-b border-white/[0.06] bg-navy-deep/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/btv_logo.png"
              alt="Blue Team Village logo"
              width={32}
              height={32}
              className="rounded-md"
            />
            <span className="text-lg font-black tracking-tight text-white">
              BTV CTF <span className="text-teal-bright">@</span> DC34
            </span>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
            {navigationLinks.map((link) => (
              <Fragment key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-mist transition-colors hover:text-teal-bright"
                >
                  {link.label}
                </Link>
                {link.href === "/challenges" && (
                  <div
                    className="relative"
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget)) setIsVillagesOpen(false)
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") setIsVillagesOpen(false)
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={isVillagesOpen}
                      aria-controls="villages-menu"
                      onClick={() => setIsVillagesOpen((open) => !open)}
                      className="inline-flex items-center gap-1 rounded-sm text-sm text-mist transition-colors outline-hidden hover:text-teal-bright focus-visible:ring-[3px] focus-visible:ring-teal-bright/50"
                    >
                      Villages
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${isVillagesOpen ? "rotate-180" : ""}`}
                        aria-hidden
                      />
                    </button>
                    {isVillagesOpen && (
                      <ul
                        id="villages-menu"
                        className="absolute left-1/2 top-full mt-3 w-52 -translate-x-1/2 rounded-lg border border-white/[0.06] bg-navy-deep p-1.5 shadow-lg shadow-black/40"
                      >
                        {villageLinks.map((v) => (
                          <li key={v.href}>
                            <Link
                              href={v.href}
                              onClick={() => setIsVillagesOpen(false)}
                              className="block rounded-md px-3 py-2 text-sm text-mist transition-colors hover:bg-white/[0.06] hover:text-teal-bright"
                            >
                              {v.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </Fragment>
            ))}
            <Button asChild size="sm">
              <a href={ctfPlatformUrl} target="_blank" rel="noopener noreferrer">
                {ctfPlatformName}
                <ExternalLink aria-hidden />
              </a>
            </Button>
          </nav>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>

        {isMenuOpen && (
          <nav
            className="border-t border-white/[0.06] px-6 py-4 lg:hidden"
            aria-label="Mobile"
          >
            <ul className="space-y-1">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block rounded-md px-2 py-2 text-mist transition-colors hover:bg-white/[0.06] hover:text-teal-bright"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                  {link.href === "/challenges" && (
                    <div className="mt-1">
                      <p id="villages-mobile" className="px-2 pt-2 text-xs font-bold uppercase tracking-[0.2em] text-mint">
                        Villages
                      </p>
                      <ul aria-labelledby="villages-mobile">
                        {villageLinks.map((v) => (
                          <li key={v.href}>
                            <Link
                              href={v.href}
                              className="block rounded-md py-2 pr-2 pl-5 text-mist transition-colors hover:bg-white/[0.06] hover:text-teal-bright"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              {v.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
              <li className="pt-2">
                <Button asChild className="w-full">
                  <a href={ctfPlatformUrl} target="_blank" rel="noopener noreferrer">
                    Open {ctfPlatformName}
                    <ExternalLink aria-hidden />
                  </a>
                </Button>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  )
}
