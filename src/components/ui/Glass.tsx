import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  HTMLAttributes,
  ReactNode,
} from 'react';

interface GlassSurfaceProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: 'plum' | 'charcoal';
}

export function GlassSurface({
  children,
  variant = 'plum',
  className = '',
  ...props
}: GlassSurfaceProps) {
  const variantClass =
    variant === 'charcoal' ? 'glass-surface-charcoal' : 'glass-surface';

  return (
    <div className={`${variantClass} ${className}`} {...props}>
      {children}
    </div>
  );
}

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function GlassCard({
  children,
  className = '',
  ...props
}: GlassCardProps) {
  return (
    <div className={`glass-card ${className}`} {...props}>
      {children}
    </div>
  );
}

interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function GlassPanel({
  children,
  className = '',
  ...props
}: GlassPanelProps) {
  return (
    <div
      className={`glass-surface shadow-[0_32px_96px_rgba(12,8,16,0.65)] ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

type GlassButtonAsButton = ButtonHTMLAttributes<HTMLButtonElement> & {
  as?: 'button';
  children: ReactNode;
};

type GlassButtonAsAnchor = AnchorHTMLAttributes<HTMLAnchorElement> & {
  as: 'a';
  children: ReactNode;
};

export type GlassButtonProps = GlassButtonAsButton | GlassButtonAsAnchor;

export function GlassButton({
  children,
  className = '',
  ...props
}: GlassButtonProps) {
  const baseClass =
    'glass-button inline-flex items-center justify-center gap-2.5 text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream';

  if (props.as === 'a') {
    const { as: _as, ...anchorProps } = props;
    return (
      <a className={`${baseClass} ${className}`} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { as: _as, type = 'button', ...buttonProps } = props;
  return (
    <button
      type={type}
      className={`${baseClass} ${className}`}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
