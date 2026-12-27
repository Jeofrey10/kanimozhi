import type { CSSProperties } from 'react';
import { useSeen } from '../../hooks/useMotion';

/** Text whose letters appear in turn, each growing from hairline to full weight. */
export function InkText({ text }: { text: string }) {
  const ref = useSeen<HTMLSpanElement>();
  let index = 0;

  return (
    <span ref={ref} className="ink">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, w) => (
          <span key={w}>
            {w > 0 && ' '}
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((letter, i) => (
                <span
                  key={i}
                  className="ink-letter"
                  style={{ '--i': index++ } as CSSProperties}
                >
                  {letter}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
