import { Link, type LinkProps } from '@tanstack/react-router';
import { clsx } from 'clsx';
import { AlertTriangle, CheckCircle2, Info, Wrench, XCircle } from 'lucide-react';
import type { CSSProperties, FocusEventHandler, MouseEvent, MouseEventHandler, ReactNode } from 'react';

export function Card({
  className,
  children,
  style,
}: {
  className?: string;
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <div className={clsx('rounded-lg border border-line bg-surface shadow-xs', className)} style={style}>
      {children}
    </div>
  );
}

/**
 * The portfolio's project card (FancyCard): it tilts a little toward the pointer,
 * takes `color` on its border and glows under the pointer. `active` lights it the
 * same way without the pointer. A router link when `to` is set.
 */
export function FancyCard({
  color,
  to,
  tilt = 5,
  active = false,
  className,
  children,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
}: {
  color: string;
  to?: LinkProps['to'];
  tilt?: number;
  active?: boolean;
  className?: string;
  children: ReactNode;
  onMouseEnter?: MouseEventHandler<HTMLElement>;
  onMouseLeave?: MouseEventHandler<HTMLElement>;
  onFocus?: FocusEventHandler<HTMLElement>;
  onBlur?: FocusEventHandler<HTMLElement>;
}) {
  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty('--drop-x', `${x}px`);
    el.style.setProperty('--drop-y', `${y}px`);
    el.style.setProperty('--rot-x', `${((-tilt * (y - r.height / 2)) / (r.height / 2)).toFixed(2)}deg`);
    el.style.setProperty('--rot-y', `${((tilt * (x - r.width / 2)) / (r.width / 2)).toFixed(2)}deg`);
  };
  const props = {
    className: clsx('fancy-card relative isolate rounded-lg border border-line bg-surface shadow-xs', className),
    style: { '--card-tint': color } as CSSProperties,
    'data-active': active || undefined,
    onMouseMove,
    onMouseEnter,
    onMouseLeave: (e: MouseEvent<HTMLElement>) => {
      for (const v of ['--drop-x', '--drop-y', '--rot-x', '--rot-y']) e.currentTarget.style.removeProperty(v);
      onMouseLeave?.(e);
    },
    onFocus,
    onBlur,
  };
  const body = (
    <>
      <span aria-hidden className="fancy-card-glow pointer-events-none absolute inset-0 -z-10" />
      {children}
    </>
  );
  return to ? (
    <Link to={to} {...props}>
      {body}
    </Link>
  ) : (
    <div {...props}>{body}</div>
  );
}

/** The portfolio's outline badge; `color` adds a station dot. */
export function Pill({ children, color }: { children: ReactNode; color?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-0.5 text-xs font-medium text-ink-2">
      {color && <span className="size-1.5 rounded-full" style={{ background: color }} />}
      {children}
    </span>
  );
}

/** Inline code: the portfolio's quiet chip. */
export function Code({ children }: { children: ReactNode }) {
  return <code className="code-chip">{children}</code>;
}

/** A code block, dark in both themes as on the portfolio. */
export function CodeBlock({ code, label }: { code: string; label?: string }) {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-code">
      {label && <div className="border-b border-white/10 px-4 py-2 font-mono text-xs text-code-muted">{label}</div>}
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-code-ink">
        <code>{code}</code>
      </pre>
    </div>
  );
}

type Tone = 'good' | 'fixed' | 'warning' | 'critical' | 'info';

const TONE: Record<Tone, { icon: typeof Info; color: string; label: string }> = {
  good: { icon: CheckCircle2, color: 'var(--color-good)', label: 'OK' },
  fixed: { icon: Wrench, color: 'var(--color-good)', label: 'Fixed' },
  warning: { icon: AlertTriangle, color: 'var(--color-warning)', label: 'Issue' },
  critical: { icon: XCircle, color: 'var(--color-critical)', label: 'Bug' },
  info: { icon: Info, color: 'var(--color-muted)', label: 'Note' },
};

/** Status always carries icon + text label, never color alone. */
export function Finding({ tone, title, children }: { tone: Tone; title: string; children: ReactNode }) {
  const t = TONE[tone];
  const Icon = t.icon;
  return (
    <Card className="flex gap-3 p-4">
      <Icon className="mt-0.5 size-5 shrink-0" style={{ color: t.color }} aria-hidden />
      <div className="min-w-0">
        <p className="text-sm font-semibold text-ink">
          <span className="mr-2 font-mono text-[11px] tracking-wide uppercase" style={{ color: t.color }}>
            {t.label}
          </span>
          {title}
        </p>
        <div className="mt-1 text-sm leading-relaxed text-ink-2">{children}</div>
      </div>
    </Card>
  );
}

/** Numbered flow of steps (vertical on mobile, grid on desktop). */
export function StepFlow({
  steps,
  accent,
}: {
  steps: { title: string; body: ReactNode; tag?: string }[];
  accent: string;
}) {
  return (
    <ol className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
      {steps.map((step, i) => (
        <li key={step.title}>
          <Card className="h-full p-4">
            <div className="flex items-center gap-2">
              <span
                className="grid size-6 place-items-center rounded-md font-mono text-xs font-medium text-on-accent"
                style={{ background: accent }}
              >
                {i + 1}
              </span>
              <h3 className="text-sm font-semibold text-ink">{step.title}</h3>
              {step.tag && <span className="ml-auto font-mono text-[11px] text-muted">{step.tag}</span>}
            </div>
            <div className="mt-2 text-sm leading-relaxed text-ink-2">{step.body}</div>
          </Card>
        </li>
      ))}
    </ol>
  );
}

/** The portfolio's toggle group: the selected option takes the accent fill. */
export function Tabs<T extends string>({
  value,
  onChange,
  options,
  label,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
  label: string;
}) {
  return (
    <div role="tablist" aria-label={label} className="inline-flex flex-wrap gap-1 rounded-md border border-line p-1">
      {options.map((o) => (
        <button
          key={o.value}
          role="tab"
          aria-selected={value === o.value}
          onClick={() => onChange(o.value)}
          className={clsx(
            'rounded-sm px-3 py-1.5 text-sm font-medium transition-colors',
            value === o.value ? 'bg-surface-3 text-ink' : 'text-muted hover:bg-surface-2 hover:text-ink',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
