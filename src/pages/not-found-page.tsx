import { Link } from '@tanstack/react-router';
import { button } from '@/components/ui/button';

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-24 text-center">
      <p className="font-mono text-sm text-muted">404</p>
      <h1 className="mt-3 text-4xl font-bold tracking-wider text-balance text-ink">This page isn’t part of the pipeline</h1>
      <Link to="/" className={button('outline', 'md', 'mt-8')}>
        Back to the architecture
      </Link>
    </div>
  );
}
