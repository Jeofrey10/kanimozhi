import { ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import voxArt from '../../assets/projects/vox-ai-scene.jpg';
import illoraArt from '../../assets/projects/illora-ai-scene.jpg';
import pixwallArt from '../../assets/projects/pixwall-scene.jpg';
import creatorsArt from '../../assets/projects/creators-scene.jpg';
import { PROJECTS } from '../../data/portfolio';
import type { ProjectItem, ProjectStatus } from '../../types/portfolio';
import { GlassCard, GlassSurface } from '../ui/Glass';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

const PROJECT_ARTWORKS: Record<
  string,
  { src: string; alt: string; category: string; focalClass?: string }
> = {
  '01': {
    src: voxArt,
    alt: 'Stylized sunset retail boutique interior showing a shopkeeper using a glowing voice-wave billing terminal for VOX AI',
    category: 'RETAIL VOICE OS',
    focalClass: 'object-[50%_22%]',
  },
  '02': {
    src: illoraArt,
    alt: 'Futuristic twilight enterprise intelligence lounge overlooking a coastal skyline with holographic forecasting displays for ILLORA AI',
    category: 'ENTERPRISE AI',
    focalClass: 'object-center',
  },
  '03': {
    src: pixwallArt,
    alt: 'Sunlit contemporary poster studio and gallery wall filled with colorful framed sunset art prints for PIXWALL',
    category: 'POSTER E-COMMERCE',
    focalClass: 'object-center',
  },
  '04': {
    src: creatorsArt,
    alt: 'Modern creative agency studio at sunset with designers at dual monitors, cinema camera rig, and softboxes for CREATORS',
    category: 'DIGITAL SERVICES',
    focalClass: 'object-[50%_30%]',
  },
};

function statusBadgeStyle(status: ProjectStatus) {
  switch (status) {
    case 'Concept':
      return 'border-coral/60 bg-plum/80 text-gold';
    case 'Planned Product':
      return 'border-miami/60 bg-plum/80 text-miami';
    case 'In Development':
      return 'border-gold/60 bg-plum/80 text-gold';
  }
}

function ProjectArtworkFrame({
  project,
  aspectClass = 'aspect-[16/10]',
  showTopStatus = true,
  showBottomArrow = true,
}: {
  project: ProjectItem;
  aspectClass?: string;
  showTopStatus?: boolean;
  showBottomArrow?: boolean;
}) {
  const artwork = PROJECT_ARTWORKS[project.number];

  return (
    <div
      className={`image-mask-reveal group relative ${aspectClass} w-full overflow-hidden border border-cream/20 bg-plum shadow-[0_28px_80px_rgba(0,0,0,0.45)]`}
    >
      <img
        src={artwork.src}
        alt={artwork.alt}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover ${
          artwork.focalClass ?? 'object-center'
        } transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]`}
      />

      {/* Restrained Edge Vignette preserving 75%+ unobstructed artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-plum/70 via-plum/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-plum/90 via-plum/35 to-transparent"
      />

      {/* Top Metadata Overlay */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-wrap items-center justify-between gap-2 p-4 sm:p-6">
        <span className="bg-plum/75 backdrop-blur-[2px] border border-white/15 px-2.5 py-1 font-condensed text-[11px] tracking-[0.22em] text-cream/95">
          {project.number} // {artwork.category}
        </span>
        {showTopStatus && (
          <span
            className={`border backdrop-blur-[2px] px-3 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase ${statusBadgeStyle(
              project.status,
            )}`}
          >
            {project.status}
          </span>
        )}
      </div>

      {/* Bottom Title Overlay */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-4 sm:p-6">
        <div>
          <p className="font-condensed text-xs tracking-[0.24em] text-gold drop-shadow-[0_1px_6px_rgba(23,21,21,0.85)]">
            PROJECT {project.number}
          </p>
          <p className="font-display text-3xl sm:text-5xl text-cream drop-shadow-[0_4px_16px_rgba(23,21,21,0.8)]">
            {project.title}
          </p>
        </div>

        {showBottomArrow && (
          <span
            aria-hidden="true"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/35 bg-plum/75 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-gold"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        )}
      </div>
    </div>
  );
}

function TechList({ technologies }: { technologies?: string[] }) {
  if (!technologies || technologies.length === 0) return null;
  return (
    <div className="pt-4 border-t border-white/12">
      <p className="mb-2.5 text-[10px] tracking-[0.24em] uppercase text-cream/55">
        Technologies
      </p>
      <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
        {technologies.map((tech) => (
          <li
            key={tech}
            className="border border-white/15 bg-plum/80 px-3 py-1 text-xs font-medium tracking-wide text-peach"
          >
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProjectsSection() {
  const [vox, illora, pixwall, creators] = PROJECTS;

  return (
    <section
      id="work"
      aria-label="Selected Works"
      className="section-spacing relative bg-[linear-gradient(180deg,#241426_0%,#382B45_48%,#241426_100%)] text-cream"
    >
      <div aria-hidden="true" className="sunset-divider absolute inset-x-0 top-0" />

      <div className="editorial-container">
        <SectionHeader
          kicker="SECTION 04 // SELECTED WORKS"
          title="SELECTED WORKS."
          description="Four distinct worlds crafted across voice-native retail systems, modular intelligence, visual commerce, and digital agency services."
        />

        <div className="space-y-20 sm:space-y-28">
          {/* 01 — VOX AI: Large Featured Asymmetric Spread */}
          <Reveal>
            <article className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <ProjectArtworkFrame
                  project={vox}
                  aspectClass="aspect-[16/10]"
                  showTopStatus={false}
                  showBottomArrow={false}
                />
              </div>

              <GlassCard className="relative z-10 lg:col-span-5 lg:-ml-14 p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between gap-2 border-b border-white/12 pb-3">
                  <span className="font-condensed text-xs tracking-[0.24em] text-coral">
                    FEATURED // 01 — {PROJECT_ARTWORKS['01'].category}
                  </span>
                  <span
                    className={`border px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.18em] uppercase ${statusBadgeStyle(
                      vox.status,
                    )}`}
                  >
                    {vox.status}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl text-cream">
                    {vox.title}
                  </h3>
                  <p className="mt-1.5 font-editorial italic text-lg text-miami">
                    {vox.subtitle}
                  </p>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-cream/85">
                  {vox.description}
                </p>

                {vox.architecture && (
                  <div className="border-l-2 border-coral/75 bg-palm/60 px-4 py-3 text-xs sm:text-sm text-cream/85">
                    <span className="mb-1 flex items-center gap-2 font-condensed tracking-[0.2em] text-gold uppercase">
                      <Layers className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                      Architecture Concept
                    </span>
                    <p className="m-0">{vox.architecture}</p>
                  </div>
                )}

                <TechList technologies={vox.technologies} />
              </GlassCard>
            </article>
          </Reveal>

          {/* 02 — ILLORA AI: Contrasting Inverted Split */}
          <Reveal delayMs={80}>
            <article className="grid items-center gap-8 border-t border-white/12 pt-14 lg:grid-cols-12">
              <div className="lg:col-span-5 order-2 lg:order-1 space-y-5">
                <div className="flex items-center justify-between border-b border-white/12 pb-3">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-4xl text-gold">
                      {illora.number}
                    </span>
                    <span className="font-condensed text-xs tracking-[0.22em] text-peach">
                      {PROJECT_ARTWORKS['02'].category}
                    </span>
                  </div>
                  <span
                    className={`border px-3 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase ${statusBadgeStyle(
                      illora.status,
                    )}`}
                  >
                    {illora.status}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl text-cream">
                    {illora.title}
                  </h3>
                  <p className="mt-2 font-editorial italic text-lg sm:text-xl text-peach">
                    {illora.subtitle}
                  </p>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-cream/85">
                  {illora.description}
                </p>

                <div className="flex items-center justify-between border-t border-white/12 pt-4 text-xs tracking-[0.2em] uppercase text-cream/65 font-condensed">
                  <span>SALES · MARKETING · FINANCE · FORECASTING</span>
                  <ArrowUpRight className="h-4 w-4 text-gold" aria-hidden="true" />
                </div>
              </div>

              <div className="lg:col-span-7 order-1 lg:order-2">
                <ProjectArtworkFrame project={illora} aspectClass="aspect-[16/9]" />
              </div>
            </article>
          </Reveal>

          {/* 03 — PIXWALL: Staggered Studio Artwork + Editorial Panel */}
          <Reveal delayMs={100}>
            <article className="grid items-center gap-10 border-t border-white/12 pt-14 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="relative">
                  <ProjectArtworkFrame
                    project={pixwall}
                    aspectClass="aspect-[4/3]"
                    showBottomArrow={false}
                  />
                  <GlassCard className="hidden sm:block relative z-10 -mt-14 ml-auto mr-6 w-64 p-4">
                    <p className="font-condensed text-[10px] tracking-[0.22em] text-miami">
                      STUDIO CURATION // 03
                    </p>
                    <p className="mt-1.5 font-editorial italic text-sm text-cream">
                      Curated prints &amp; personalized visual editions.
                    </p>
                  </GlassCard>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <div className="flex items-center justify-between border-b border-white/12 pb-3">
                  <span className="font-condensed text-xs tracking-[0.24em] text-miami">
                    PROJECT {pixwall.number} // {PROJECT_ARTWORKS['03'].category}
                  </span>
                  <span
                    className={`border px-3 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase ${statusBadgeStyle(
                      pixwall.status,
                    )}`}
                  >
                    {pixwall.status}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl text-cream">
                    {pixwall.title}
                  </h3>
                  <p className="mt-2 font-editorial italic text-lg sm:text-xl text-miami">
                    {pixwall.subtitle}
                  </p>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-cream/85">
                  {pixwall.description}
                </p>

                <TechList technologies={pixwall.technologies} />
              </div>
            </article>
          </Reveal>

          {/* 04 — CREATORS: Wide Cinematic Studio Spread */}
          <Reveal delayMs={120}>
            <article className="border-t border-white/12 pt-14 space-y-8">
              <div className="grid items-end gap-6 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="font-condensed text-xs tracking-[0.24em] text-gold">
                      PROJECT {creators.number} // {PROJECT_ARTWORKS['04'].category}
                    </span>
                    <span
                      className={`border px-3 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase ${statusBadgeStyle(
                        creators.status,
                      )}`}
                    >
                      {creators.status}
                    </span>
                  </div>
                  <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl text-cream">
                    {creators.title}
                  </h3>
                  <p className="mt-2 font-editorial italic text-xl text-gold">
                    {creators.subtitle}
                  </p>
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <p className="text-sm sm:text-base leading-relaxed text-cream/85">
                    {creators.description}
                  </p>
                  {creators.deliverablesNote && (
                    <GlassSurface className="border-l-2 border-l-gold px-4 py-3 text-xs sm:text-sm text-cream/90">
                      <span className="mb-1 flex items-center gap-2 font-condensed tracking-[0.2em] text-gold uppercase">
                        <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        Creative Deliverables
                      </span>
                      <p className="m-0">{creators.deliverablesNote}</p>
                    </GlassSurface>
                  )}
                </div>
              </div>

              <ProjectArtworkFrame project={creators} aspectClass="aspect-[21/9]" />
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
