import { ArrowUpRight, Instagram, Mail, MapPin } from 'lucide-react';
import {
  CONTACT_INFO,
  FOOTER_EXPLORE_LINKS,
  PORTFOLIO_IDENTITY,
} from '../../data/portfolio';
import { useReveal } from '../../hooks/useReveal';

export function Footer() {
  const { ref: wordmarkRef, isVisible: wordmarkVisible } =
    useReveal<HTMLDivElement>({
      threshold: 0.08,
      rootMargin: '0px 0px 40px 0px',
    });

  return (
    <footer
      aria-label="Site Footer"
      className="relative bg-plum pt-6 pb-8 sm:pt-10 sm:pb-10 text-cream"
    >
      <div aria-hidden="true" className="sunset-divider mb-8 sm:mb-10" />

      <div className="editorial-container">
        {/* Large Rounded Editorial Card Container */}
        <div className="relative overflow-hidden rounded-[2rem] md:rounded-[3rem] border border-coral/30 bg-[linear-gradient(155deg,#382B45_0%,#2C1F38_54%,#442A4E_100%)] shadow-[0_28px_90px_rgba(0,0,0,0.45)]">
          {/* Subtle Vice City Sunset Ambient Glow inside Container */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-[-10%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(215,122,157,0.22)_0%,rgba(241,138,131,0.1)_48%,transparent_75%)] blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-[-8%] h-64 w-96 rounded-full bg-[radial-gradient(circle,rgba(255,174,98,0.18)_0%,transparent_70%)] blur-2xl"
          />

          {/* Top Spacious Four-Column Information Area */}
          <div className="relative z-10 grid grid-cols-1 gap-10 px-6 pt-10 pb-8 sm:px-10 sm:pt-14 sm:pb-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:px-14 lg:pt-16">
            {/* COLUMN 01 — PERSONAL INTRODUCTION */}
            <div className="lg:col-span-4 space-y-4">
              <p className="font-display text-2xl sm:text-3xl tracking-[0.06em] text-cream">
                {PORTFOLIO_IDENTITY.brandName}
              </p>
              <p className="text-sm font-medium text-gold">
                Computer Science Engineering Student.
              </p>
              <p className="max-w-sm text-sm leading-relaxed text-cream/80">
                Interested in software development, web technologies, AI-driven
                applications and visual design.
              </p>
              <p className="inline-flex items-center gap-2 pt-1 text-[11px] font-semibold tracking-[0.22em] uppercase text-peach">
                <MapPin className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                <span>{PORTFOLIO_IDENTITY.location}.</span>
              </p>
            </div>

            {/* COLUMN 02 — EXPLORE */}
            <div className="lg:col-span-2">
              <h2 className="font-condensed text-xs tracking-[0.26em] uppercase text-peach/85 mb-4">
                EXPLORE
              </h2>
              <nav aria-label="Footer Exploration">
                <ul className="space-y-2.5 list-none p-0 m-0">
                  {FOOTER_EXPLORE_LINKS.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="inline-flex items-center text-sm text-cream/75 transition-all duration-300 hover:translate-x-1 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* COLUMN 03 — CONNECT */}
            <div className="lg:col-span-3">
              <h2 className="font-condensed text-xs tracking-[0.26em] uppercase text-peach/85 mb-4">
                FOLLOW / CONNECT
              </h2>
              <div className="flex flex-col items-start gap-3">
                <a
                  href={CONTACT_INFO.emailHref}
                  className="group inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/15 bg-plum/60 px-4 py-2 text-xs sm:text-sm text-cream/90 transition-all duration-300 hover:border-coral hover:bg-plum hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral"
                >
                  <Mail
                    className="h-3.5 w-3.5 shrink-0 text-coral transition-transform duration-300 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span className="truncate">{CONTACT_INFO.email}</span>
                </a>

                <div
                  role="note"
                  aria-label="Instagram placeholder"
                  className="inline-flex items-center gap-2.5 rounded-full border border-dashed border-peach/35 bg-plum/40 px-4 py-2 text-xs text-cream/70"
                >
                  <Instagram
                    className="h-3.5 w-3.5 shrink-0 text-miami"
                    aria-hidden="true"
                  />
                  <span>Instagram — Pending URL</span>
                </div>
              </div>
            </div>

            {/* COLUMN 04 — CALL TO ACTION */}
            <div className="lg:col-span-3 space-y-5">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl tracking-wide text-cream">
                  LET&apos;S WORK TOGETHER.
                </h2>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-cream/75">
                  Have an opportunity, project idea or collaboration in mind?
                </p>
              </div>

              <div className="space-y-3 pt-1">
                <a
                  href="#contact"
                  className="group flex items-center justify-between border-b border-white/15 pb-3 transition-colors hover:border-coral focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral"
                >
                  <span className="text-sm font-semibold tracking-[0.14em] uppercase text-coral transition-colors group-hover:text-gold">
                    GET IN TOUCH
                  </span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-coral text-plum transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-gold">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>

                <a
                  href="#work"
                  className="group flex items-center justify-between border-b border-white/15 pb-3 transition-colors hover:border-peach focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral"
                >
                  <span className="text-sm font-semibold tracking-[0.14em] uppercase text-cream/90 transition-colors group-hover:text-peach">
                    EXPLORE MY WORK
                  </span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-plum/70 text-cream transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-peach group-hover:text-peach">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* SIGNATURE OVERSIZED CROPPED TYPOGRAPHY */}
          <div
            ref={wordmarkRef}
            aria-hidden="true"
            className="relative select-none overflow-hidden pt-4 sm:pt-8"
          >
            <p
              className={`m-0 text-center font-display text-[20.5vw] sm:text-[18.5vw] lg:text-[clamp(8.5rem,17.5vw,16.25rem)] leading-[0.74] tracking-[-0.02em] text-hero-cream whitespace-nowrap translate-y-[17%] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                wordmarkVisible
                  ? 'opacity-100 translate-y-[17%]'
                  : 'opacity-0 translate-y-[32%]'
              }`}
            >
              {PORTFOLIO_IDENTITY.heroFirstName}
            </p>
          </div>
        </div>

        {/* BOTTOM INFORMATION STRIP */}
        <div className="mt-6 border-t border-white/12 pt-5 flex flex-col gap-3 text-center sm:text-left md:flex-row md:items-center md:justify-between text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-cream/55">
          <p className="m-0">
            &copy; 2026 KANIMOZHI M. ALL RIGHTS RESERVED.
          </p>
          <p className="m-0 text-peach/70">
            DESIGNED WITH CREATIVITY &amp; CODE.
          </p>
          <p className="m-0">
            MADE IN MADURAI, INDIA.
          </p>
        </div>
      </div>
    </footer>
  );
}
