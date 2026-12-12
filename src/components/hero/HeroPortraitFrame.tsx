import heroPortrait from '../../assets/kanimozhi-hero.jpg';
import realPortrait from '../../assets/kanimozhi-portrait.jpg';

interface HeroPortraitFrameProps {
  parallaxOffset?: number;
  mounted: boolean;
}

export function HeroPortraitFrame({
  parallaxOffset = 0,
  mounted,
}: HeroPortraitFrameProps) {
  return (
    <div
      style={{
        transform: `translate3d(0, ${-parallaxOffset * 0.22}px, 0)`,
      }}
      className="relative w-[265px] sm:w-[340px] md:w-[360px] lg:w-[390px] xl:w-[430px] will-change-transform"
    >
      {/* Primary Editorial Frame — Supplied Vice City Sunset Artwork */}
      <div
        className={`group relative ml-auto aspect-[3/4] w-[86%] sm:w-[88%] overflow-hidden border border-gold/65 bg-palm/90 shadow-[0_32px_90px_rgba(23,21,21,0.58)] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.96]'
        }`}
      >
        <img
          src={heroPortrait}
          alt="Cinematic sunset illustration portrait of Kanimozhi M holding a laptop"
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-plum/60 via-plum/20 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-plum/85 via-plum/30 to-transparent"
        />

        {/* Editorial Crop Marks */}
        <span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 h-3.5 w-3.5 border-l border-t border-cream/75" />
        <span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 h-3.5 w-3.5 border-r border-t border-cream/75" />

        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between px-4 pt-3.5 text-[9px] sm:text-[10px] tracking-[0.22em] uppercase text-cream/90 font-condensed">
          <span>ARTWORK // VICE CITY</span>
          <span className="text-gold">KANIMOZHI M</span>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-center justify-end gap-4 border-t border-white/15 bg-plum/70 backdrop-blur-[2px] px-4 py-2 text-[9px] sm:text-[10px] tracking-[0.18em] uppercase text-gold">
          <span>MADURAI · INDIA</span>
          <span className="text-cream/65">CSE PORTFOLIO</span>
        </div>
      </div>

      {/* Overlapping Secondary Frame — Supplied Natural Portrait */}
      <div
        style={{
          transform: `translate3d(0, ${parallaxOffset * 0.14}px, 0)`,
        }}
        className={`group relative -mt-20 sm:-mt-28 w-[48%] sm:w-[46%] aspect-[4/5] overflow-hidden border-2 border-paper/80 bg-ink shadow-[0_20px_50px_rgba(0,0,0,0.55)] transition-all duration-1000 delay-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <img
          src={realPortrait}
          alt="Portrait photograph of Kanimozhi M"
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-ink/80 to-transparent"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-2.5 py-1.5 text-[8px] sm:text-[9px] tracking-[0.18em] uppercase text-paper font-condensed">
          <span>35MM</span>
          <span className="text-gold">PORTRAIT</span>
        </div>
      </div>
    </div>
  );
}
