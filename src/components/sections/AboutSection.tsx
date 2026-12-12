import heroArtwork from '../../assets/kanimozhi-hero.jpg';
import realPortrait from '../../assets/kanimozhi-portrait.jpg';
import { ABOUT_CONTENT } from '../../data/portfolio';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

const ABOUT_METADATA = [
  { label: 'LOCATION', value: 'MADURAI, INDIA' },
  { label: 'ACADEMIC FOCUS', value: 'COMPUTER SCIENCE ENGINEERING' },
  { label: 'IDENTITY', value: 'CREATIVE TECHNOLOGIST' },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-spacing relative bg-paper text-ink"
    >
      <div className="editorial-container">
        <SectionHeader
          kicker={ABOUT_CONTENT.kicker}
          title={ABOUT_CONTENT.heading}
          headingId="about-heading"
          description={ABOUT_CONTENT.lead}
          theme="light"
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left Asymmetric Overlapping Image Composition */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-block vertical-label pt-2 text-[10px] tracking-[0.28em] uppercase text-ink/55 font-condensed"
                >
                  PROFILE // KANIMOZHI M
                </span>

                <div className="relative flex-1">
                  {/* Primary Monochrome Portrait Photograph */}
                  <div className="image-mask-reveal group relative aspect-[4/5] w-[86%] overflow-hidden border border-ink/20 bg-[#EAE6E0] shadow-[0_18px_48px_rgba(23,21,21,0.1)]">
                    <img
                      src={realPortrait}
                      alt="Monochrome editorial portrait of Kanimozhi M"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top grayscale contrast-105 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-ink/35 to-transparent"
                    />
                    <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-3 text-[10px] tracking-[0.22em] uppercase text-paper/90 font-condensed">
                      <span>B&amp;W // 35MM</span>
                      <span>KANIMOZHI M</span>
                    </div>
                  </div>

                  {/* Overlapping Secondary Vice City Artwork Detail Frame */}
                  <div className="relative -mt-20 ml-auto w-[58%] aspect-[4/3] overflow-hidden border-2 border-paper bg-palm shadow-[0_24px_60px_rgba(23,21,21,0.22)]">
                    <img
                      src={heroArtwork}
                      alt="Vice City sunset creative artwork featuring Kanimozhi M"
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                    />
                    <span className="absolute bottom-2 left-2 bg-ink/80 px-2 py-0.5 text-[9px] tracking-[0.18em] uppercase text-cream font-condensed">
                      CREATIVE ARTWORK
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Editorial Summary & Metadata Ledger */}
          <div className="lg:col-span-7 space-y-8">
            <Reveal delayMs={80}>
              <blockquote className="font-editorial italic text-2xl sm:text-3xl md:text-4xl leading-snug text-ink border-l-2 border-coral pl-5 sm:pl-7">
                &ldquo;Structured systems meet cinematic visual craft.&rdquo;
              </blockquote>
            </Reveal>

            <div className="space-y-5">
              {ABOUT_CONTENT.paragraphs.map((text, idx) => (
                <Reveal key={idx} delayMs={120 + idx * 70}>
                  <p
                    className={
                      idx === 0
                        ? 'text-lg sm:text-xl leading-relaxed text-ink font-medium'
                        : 'text-base sm:text-lg leading-relaxed text-ink/75'
                    }
                  >
                    {text}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* Small Uppercase Metadata Grid */}
            <Reveal delayMs={220}>
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-ink/15 py-6 m-0">
                {ABOUT_METADATA.map((item) => (
                  <div key={item.label}>
                    <dt className="text-[10px] tracking-[0.24em] uppercase text-ink/55 font-condensed">
                      {item.label}
                    </dt>
                    <dd className="mt-1.5 ml-0 text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase text-ink">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            {/* Editorial Focus Pillars */}
            <Reveal delayMs={260}>
              <div>
                <p className="editorial-kicker mb-4 text-ink/55">
                  AREAS OF EXPLORATION
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                  {ABOUT_CONTENT.focusPillars.map((pillar, index) => (
                    <div
                      key={pillar}
                      className="flex items-baseline gap-3 border-b border-softgray pb-2.5"
                    >
                      <span className="font-condensed text-sm tracking-widest text-coral">
                        0{index + 1}
                      </span>
                      <span className="text-sm sm:text-base font-medium text-ink">
                        {pillar}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
