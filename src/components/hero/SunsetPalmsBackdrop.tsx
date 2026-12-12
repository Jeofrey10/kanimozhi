interface SunsetPalmsBackdropProps {
  parallaxOffset?: number;
}

export function SunsetPalmsBackdrop({
  parallaxOffset = 0,
}: SunsetPalmsBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* LEFT PALM CLUSTER — Taller hero palm + mid-distance palm + distant horizon palm */}
      <div
        style={{
          transform: `translate3d(0, ${parallaxOffset * 0.22}px, 0)`,
        }}
        className="absolute -left-10 sm:-left-6 lg:left-0 bottom-0 w-[165px] sm:w-[250px] md:w-[300px] lg:w-[360px] xl:w-[430px] opacity-50 sm:opacity-80 lg:opacity-95 will-change-transform"
      >
        <svg
          viewBox="0 0 420 760"
          className="h-auto w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Distant slender palm (soft dusky purple) */}
          <g fill="#5B456F" opacity="0.65">
            <path d="M98 760 Q114 610 132 458 L140 459 Q124 610 110 760 Z" />
            <g transform="translate(136 458)">
              <path d="M0 0 C-36 -18 -72 -6 -94 18 C-62 4 -30 -2 0 6 Z" />
              <path d="M0 0 C-26 -38 -58 -48 -88 -36 C-54 -36 -26 -24 0 0 Z" />
              <path d="M0 0 C-4 -42 22 -64 56 -64 C24 -52 6 -28 0 0 Z" />
              <path d="M0 0 C32 -28 68 -20 94 2 C60 -8 28 -10 0 4 Z" />
              <path d="M0 0 C28 -4 58 18 72 48 C46 24 22 10 0 6 Z" />
              <path d="M0 0 C-28 8 -54 28 -68 58 C-44 32 -22 16 0 6 Z" />
            </g>
          </g>

          {/* Mid-distance palm (muted palm silhouette) */}
          <g fill="#463557" opacity="0.82">
            <path d="M188 760 Q196 570 176 376 L186 375 Q208 570 202 760 Z" />
            <g transform="translate(181 376)">
              <path d="M0 0 C-44 -26 -90 -18 -118 8 C-80 -8 -40 -10 0 6 Z" />
              <path d="M0 0 C-36 -48 -76 -62 -114 -52 C-72 -48 -36 -32 0 0 Z" />
              <path d="M0 0 C4 -54 38 -80 82 -76 C40 -64 14 -36 0 0 Z" />
              <path d="M0 0 C44 -34 90 -24 122 8 C78 -10 38 -12 0 4 Z" />
              <path d="M0 0 C38 -4 72 26 88 64 C56 32 28 14 0 6 Z" />
              <path d="M0 0 C-36 10 -68 38 -82 74 C-54 42 -26 20 0 6 Z" />
            </g>
          </g>

          {/* Foreground primary left palm (#382B45) with feathered frond silhouette */}
          <g fill="#382B45">
            <path d="M44 760 Q82 505 154 205 L168 208 Q102 508 68 760 Z" />
            <g transform="translate(160 206)">
              {/* Upper left fronds */}
              <path d="M0 0 C-54 -44 -116 -46 -156 -16 C-112 -30 -58 -24 0 4 Z" />
              <path d="M0 0 C-68 -14 -128 12 -162 56 C-116 24 -60 4 0 8 Z" />
              <path d="M0 0 C-44 -72 -98 -106 -152 -100 C-98 -88 -48 -56 0 0 Z" />
              {/* Crown & right-reaching fronds */}
              <path d="M0 0 C-6 -76 34 -124 94 -132 C42 -106 10 -60 0 0 Z" />
              <path d="M0 0 C48 -68 118 -76 172 -44 C112 -56 54 -44 0 2 Z" />
              <path d="M0 0 C68 -32 134 -8 176 40 C122 8 64 -4 0 6 Z" />
              <path d="M0 0 C56 4 106 46 132 98 C90 52 46 22 0 8 Z" />
              {/* Lower drooping fronds */}
              <path d="M0 0 C-42 22 -84 68 -102 122 C-72 72 -38 34 0 10 Z" />
              <path d="M0 0 C22 24 44 68 48 116 C32 70 14 36 0 10 Z" />
            </g>
          </g>
        </svg>
      </div>

      {/* RIGHT PALM CLUSTER — Asymmetric sweeping tall palm + lower horizon palm */}
      <div
        style={{
          transform: `translate3d(0, ${parallaxOffset * 0.28}px, 0)`,
        }}
        className="absolute -right-10 sm:-right-6 lg:right-0 bottom-0 w-[155px] sm:w-[240px] md:w-[290px] lg:w-[350px] xl:w-[410px] opacity-50 sm:opacity-80 lg:opacity-95 will-change-transform"
      >
        <svg
          viewBox="0 0 400 760"
          className="h-auto w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Lower-right mid-distance palm */}
          <g fill="#4B385C" opacity="0.78">
            <path d="M236 760 Q258 615 244 472 L254 471 Q270 615 252 760 Z" />
            <g transform="translate(249 472)">
              <path d="M0 0 C-42 -22 -84 -10 -110 18 C-76 0 -38 -4 0 6 Z" />
              <path d="M0 0 C-32 -44 -68 -56 -102 -46 C-66 -42 -32 -28 0 0 Z" />
              <path d="M0 0 C8 -48 44 -70 84 -62 C44 -52 16 -28 0 0 Z" />
              <path d="M0 0 C44 -26 84 -12 110 20 C72 0 36 -6 0 5 Z" />
              <path d="M0 0 C34 4 64 34 76 70 C48 38 24 18 0 7 Z" />
              <path d="M0 0 C-32 14 -60 44 -72 78 C-46 46 -22 24 0 7 Z" />
            </g>
          </g>

          {/* Tall foreground right palm (#382B45) curving inward from right edge */}
          <g fill="#382B45">
            <path d="M366 760 Q320 490 256 178 L272 176 Q338 490 388 760 Z" />
            <g transform="translate(263 177)">
              <path d="M0 0 C-60 -42 -128 -36 -172 -2 C-122 -20 -62 -18 0 4 Z" />
              <path d="M0 0 C-74 -6 -136 28 -168 78 C-120 38 -62 12 0 8 Z" />
              <path d="M0 0 C-44 -74 -100 -112 -156 -108 C-98 -94 -48 -58 0 0 Z" />
              <path d="M0 0 C-2 -82 42 -128 102 -130 C46 -106 14 -60 0 0 Z" />
              <path d="M0 0 C52 -66 116 -68 164 -32 C108 -48 54 -38 0 3 Z" />
              <path d="M0 0 C64 -24 122 8 156 58 C108 20 58 2 0 7 Z" />
              <path d="M0 0 C-44 26 -86 76 -100 132 C-70 78 -36 38 0 10 Z" />
              <path d="M0 0 C28 24 54 68 62 118 C40 72 18 36 0 10 Z" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
