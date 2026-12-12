import { useEffect, useState } from 'react';
import { ArrowDownRight, Download, MapPin } from 'lucide-react';
import { PORTFOLIO_IDENTITY } from '../../data/portfolio';
import { useParallax } from '../../hooks/useParallax';
import { GlassButton, GlassSurface } from '../ui/Glass';
import { HeroPortraitFrame } from './HeroPortraitFrame';
import { ResumeModal } from './ResumeModal';
import { SunsetPalmsBackdrop } from './SunsetPalmsBackdrop';

export function HeroSection() {
  const [mounted, setMounted] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const parallax = useParallax(0.14);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section
      id="home"
      aria-label="Kanimozhi M — Hero"
      className="relative min-h-[100svh] w-full overflow-hidden bg-vice-sunset pt-20 pb-10 sm:pt-24 sm:pb-14 lg:pt-28 lg:pb-14 flex flex-col justify-between"
    >
      {/* LAYER 01: Full-Viewport Vice City Sunset Sky + Subtle Horizon Bloom */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-sunset-drift absolute left-1/2 -translate-x-1/2 bottom-[-14%] h-[62vh] w-[92vw] rounded-full bg-[radial-gradient(circle,rgba(255,208,120,0.55)_0%,rgba(255,174,98,0.3)_38%,transparent_72%)] blur-2xl" />
        <div className="animate-sunset-drift absolute -top-[10%] left-[12%] h-[48vh] w-[76vw] rounded-full bg-[radial-gradient(circle,rgba(136,130,176,0.28)_0%,rgba(215,122,157,0.16)_48%,transparent_75%)] blur-2xl" />
      </div>

      {/* LAYER 02: Asymmetric Tropical Palm Tree Silhouettes Framing Both Edges */}
      <SunsetPalmsBackdrop parallaxOffset={parallax} />

      {/* LAYER 04: Restrained Atmospheric Readability Scrim */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-plum/60 via-plum/25 to-transparent" />
        <div className="absolute inset-y-0 left-0 w-full lg:w-[68%] bg-[radial-gradient(ellipse_at_24%_60%,rgba(36,20,38,0.48)_0%,rgba(56,43,69,0.22)_46%,transparent_74%)]" />
        <div className="absolute inset-x-0 bottom-0 h-28 sm:h-36 bg-gradient-to-t from-plum via-plum/50 to-transparent" />
      </div>

      {/* Top Editorial Metadata Strip */}
      <div className="editorial-container relative z-20">
        <div
          className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-b border-cream/25 pb-3 sm:pb-4 text-[10px] sm:text-xs tracking-[0.22em] uppercase transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3'
          }`}
        >
          <span className="inline-flex items-center gap-2 text-cream font-medium drop-shadow-[0_1px_8px_rgba(36,20,38,0.55)]">
            <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            {PORTFOLIO_IDENTITY.location}
          </span>
          <span className="text-cream font-medium drop-shadow-[0_1px_8px_rgba(36,20,38,0.55)]">
            {PORTFOLIO_IDENTITY.role}
          </span>
        </div>
      </div>

      {/* Shamel-Inspired Asymmetric Editorial Cover Stage */}
      <div className="editorial-container relative z-20 my-auto py-6 sm:py-8 lg:py-4">
        {/* Top Overlapping Full-Width Display Banner on Large Screens */}
        <div className="grid items-center gap-7 sm:gap-9 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="relative z-10 lg:col-span-7 order-2 lg:order-1">
            <div
              className={`transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <span className="glass-surface inline-block px-2.5 py-1 text-gold editorial-kicker">
                  ISSUE 01 // PORTFOLIO COVER
                </span>
                <span className="text-[10px] tracking-[0.22em] uppercase text-cream/85 font-condensed">
                  CREATIVE TECHNOLOGIST
                </span>
              </div>

              <h1 className="font-display text-[clamp(2.8rem,12.2vw,5.75rem)] sm:text-[clamp(4.1rem,9.5vw,6.2rem)] lg:text-[clamp(4.2rem,6.4vw,7.6rem)] xl:text-[clamp(5.2rem,6.8vw,8.5rem)] leading-[0.88] tracking-[0.015em] select-none drop-shadow-[0_12px_32px_rgba(36,20,38,0.72)]">
                <span className="text-hero-cream">
                  {PORTFOLIO_IDENTITY.heroFirstName}
                </span>{' '}
                <span className="text-sunset-gradient">
                  {PORTFOLIO_IDENTITY.heroInitial}
                </span>
              </h1>
            </div>

            {/* Editorial Introduction Panel */}
            <GlassSurface
              className={`mt-4 sm:mt-7 max-w-xl border-l-2 border-l-gold px-4 py-3 sm:px-6 sm:py-4 transition-all duration-1000 delay-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              <p className="font-editorial italic text-base sm:text-xl text-gold">
                {PORTFOLIO_IDENTITY.brandName} — Software, Web, AI &amp; Visual Design
              </p>
              <p className="mt-1.5 sm:mt-2 text-xs sm:text-base leading-relaxed text-cream/95">
                {PORTFOLIO_IDENTITY.heroIntro}
              </p>
            </GlassSurface>

            {/* Minimal Editorial CTAs */}
            <div
              className={`mt-5 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4 transition-all duration-1000 delay-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2.5 bg-paper px-5 sm:px-7 py-3 sm:py-3.5 text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-ink shadow-[0_12px_30px_rgba(23,21,21,0.35)] transition-all duration-300 hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
              >
                <span>Explore Portfolio</span>
                <ArrowDownRight className="h-4 w-4 text-ink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <GlassButton
                onClick={() => setResumeModalOpen(true)}
                className="group px-5 sm:px-7 py-3 sm:py-3.5 text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase"
              >
                <Download className="h-4 w-4 text-gold transition-transform duration-300 group-hover:-translate-y-0.5" />
                <span>Download Resume</span>
              </GlassButton>
            </div>
          </div>

          {/* Right Overlapping Dual-Frame Editorial Visual Column */}
          <div className="relative z-20 lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative flex items-center justify-center">
              <HeroPortraitFrame parallaxOffset={parallax} mounted={mounted} />

              <div
                aria-hidden="true"
                className={`pointer-events-none hidden lg:flex vertical-label absolute -right-7 top-6 items-center gap-2 text-[10px] tracking-[0.28em] uppercase text-cream/85 font-condensed transition-opacity duration-1000 delay-300 ${
                  mounted ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <span>{PORTFOLIO_IDENTITY.brandName} — EDITION</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Ticker */}
      <div className="editorial-container relative z-20">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-cream/25 pt-3 sm:pt-4 text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-cream/85">
          <span>01 // EDITORIAL COVER</span>
          <a
            href="#about"
            className="inline-flex items-center gap-2 text-gold transition-colors hover:text-cream"
          >
            <span>Scroll to index</span>
            <span aria-hidden="true" className="inline-block h-px w-8 bg-gold/80" />
          </a>
        </div>
      </div>

      <ResumeModal
        open={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </section>
  );
}
