import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Instagram, Mail, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../../data/portfolio';
import { GlassButton, GlassCard } from '../ui/Glass';
import { Reveal } from '../ui/Reveal';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API may be restricted; mailto/tel remain functional.
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="section-spacing relative overflow-hidden bg-plum text-cream"
    >
      <div aria-hidden="true" className="sunset-divider absolute inset-x-0 top-0 z-10" />

      {/* Vice City Dusk Climax Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#241426_0%,#382B45_38%,rgba(117,80,120,0.68)_68%,rgba(215,122,157,0.42)_86%,rgba(255,174,98,0.34)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-plum/95 via-plum/45 to-transparent" />
      </div>

      <div className="editorial-container relative z-10">
        <Reveal>
          <p className="editorial-kicker mb-4 flex items-center gap-3 text-gold">
            <span aria-hidden="true" className="inline-block h-px w-8 bg-coral" />
            SECTION 09 // CONTACT
          </p>

          <h2 className="font-display text-[clamp(3.1rem,9.5vw,8rem)] leading-[0.88] tracking-[0.015em] text-sunset-gradient max-w-5xl">
            {CONTACT_INFO.heading}
          </h2>

          <p className="mt-6 max-w-2xl font-editorial italic text-xl sm:text-2xl text-cream/90">
            {CONTACT_INFO.ctaText}
          </p>
        </Reveal>

        {/* Visually Prominent Editorial Email Statement */}
        <Reveal delayMs={80} className="mt-12 border-y border-white/18 py-8 sm:py-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="flex items-center gap-2 text-[11px] tracking-[0.24em] uppercase text-peach font-condensed mb-2">
                <Mail className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                DIRECT EMAIL
              </p>
              <a
                href={CONTACT_INFO.emailHref}
                className="group inline-flex flex-wrap items-center gap-3 font-editorial text-2xl sm:text-4xl lg:text-5xl text-cream transition-colors hover:text-gold break-all"
              >
                <span>{CONTACT_INFO.email}</span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-coral text-plum transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-gold">
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </a>
            </div>

            <GlassButton
              onClick={() => handleCopy(CONTACT_INFO.email, 'email')}
              aria-label="Copy email address"
              className="self-start lg:self-center px-4 py-2.5 text-xs tracking-[0.18em] uppercase text-cream/90"
            >
              {copiedField === 'email' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span className="text-gold">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </GlassButton>
          </div>
        </Reveal>

        {/* Secondary Contact Channels Row */}
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {/* Telephone */}
          <Reveal delayMs={140}>
            <GlassCard className="flex flex-col justify-between p-6 sm:p-7">
              <div className="flex items-center justify-between text-peach">
                <span className="text-[11px] tracking-[0.22em] uppercase">
                  Telephone
                </span>
                <Phone className="h-4 w-4 text-coral" aria-hidden="true" />
              </div>

              <a
                href={CONTACT_INFO.phoneHref}
                className="mt-4 block font-display text-2xl sm:text-3xl tracking-wider text-cream transition-colors hover:text-gold"
              >
                {CONTACT_INFO.phoneDisplay}
              </a>

              <div className="mt-6 flex items-center justify-between border-t border-white/12 pt-4">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] uppercase text-coral transition-colors hover:text-gold"
                >
                  <span>Call Now</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT_INFO.phoneDisplay, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.16em] uppercase text-cream/75 transition-colors hover:text-cream"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      <span className="text-gold">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </GlassCard>
          </Reveal>

          {/* Instagram Placeholder */}
          <Reveal delayMs={200}>
            <GlassCard className="flex flex-col justify-between border-dashed p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between text-miami">
                  <span className="text-[11px] tracking-[0.22em] uppercase">
                    Instagram
                  </span>
                  <Instagram className="h-4 w-4 text-miami" aria-hidden="true" />
                </div>

                <p className="mt-4 font-condensed text-xl tracking-[0.14em] text-cream/90 uppercase">
                  SOCIAL LINK PLACEHOLDER
                </p>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-cream/65">
                  {CONTACT_INFO.instagramStatus}
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4 text-[11px] tracking-[0.18em] uppercase text-peach/70">
                Awaiting profile URL
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
