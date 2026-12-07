import { clsx } from 'clsx';

const VARIANTS = {
  primary: 'bg-primary text-primary-fg hover:bg-primary/90',
  outline: 'border border-input bg-page text-ink hover:bg-surface-3',
  secondary: 'bg-surface-3 text-ink hover:bg-surface-3/70',
  ghost: 'text-ink hover:bg-surface-3',
} as const;

const SIZES = {
  md: 'h-10 px-4',
  sm: 'h-9 px-3',
  xs: 'h-8 px-2.5 text-xs',
  icon: 'size-10',
  'icon-sm': 'size-9',
  'icon-xs': 'size-8',
} as const;

export type ButtonVariant = keyof typeof VARIANTS;

/**
 * The portfolio's button (shadcn style): one radius and weight, four variants.
 * Returns classes, so links and buttons share it.
 */
export function button(variant: ButtonVariant = 'primary', size: keyof typeof SIZES = 'md', className?: string) {
  return clsx(
    'inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-50',
    VARIANTS[variant],
    SIZES[size],
    className,
  );
}
