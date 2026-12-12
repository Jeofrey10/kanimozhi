export function FilmGrain() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden opacity-[0.045] mix-blend-overlay"
    >
      <svg
        className="h-[115%] w-[115%] -translate-x-[5%] -translate-y-[5%]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="cinema-film-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#cinema-film-grain)" />
      </svg>
    </div>
  );
}
