import { Reveal } from './Reveal';

interface SectionHeaderProps {
  kicker: string;
  title: string;
  headingId?: string;
  description?: string;
  theme?: 'dark' | 'light';
  align?: 'left' | 'split';
}

export function SectionHeader({
  kicker,
  title,
  headingId,
  description,
  theme = 'dark',
  align = 'split',
}: SectionHeaderProps) {
  const isLight = theme === 'light';

  return (
    <Reveal className="mb-12 md:mb-16">
      <div
        className={`${
          align === 'split'
            ? 'grid gap-6 pb-8 md:grid-cols-12 md:items-end'
            : 'pb-8'
        } border-b ${isLight ? 'border-ink/15' : 'border-cream/15'}`}
      >
        <div className={align === 'split' ? 'md:col-span-7' : ''}>
          <p
            className={`editorial-kicker mb-3 flex items-center gap-3 ${
              isLight ? 'text-palm/75' : 'text-gold'
            }`}
          >
            <span
              aria-hidden="true"
              className={`inline-block h-px w-8 ${
                isLight ? 'bg-coral' : 'bg-coral'
              }`}
            />
            {kicker}
          </p>
          <h2
            id={headingId}
            className={`font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight ${
              isLight ? 'text-ink' : 'text-cream'
            }`}
          >
            {title}
          </h2>
        </div>

        {description && (
          <div
            className={
              align === 'split'
                ? 'md:col-span-5 md:text-right'
                : 'mt-4 max-w-xl'
            }
          >
            <p
              className={`font-editorial italic text-base sm:text-lg leading-relaxed ${
                isLight ? 'text-ink/70' : 'text-peach/90'
              }`}
            >
              {description}
            </p>
          </div>
        )}
      </div>
    </Reveal>
  );
}
