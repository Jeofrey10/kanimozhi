import type { HTMLAttributes } from 'react';
import { useSeen } from '../../hooks/useMotion';

/** A div that gains `data-seen` on first entering the viewport. */
export function Seen(props: HTMLAttributes<HTMLDivElement>) {
  const ref = useSeen<HTMLDivElement>();
  return <div ref={ref} {...props} />;
}
