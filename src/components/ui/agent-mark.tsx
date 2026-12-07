import type { SVGProps } from 'react';

/**
 * This site's mark: a minimal robot head for the AI agent. It is drawn on the grid
 * and line weight of the portfolio's Carbon icons (32 units, 2-unit lines), so it
 * reads as a sibling of davieldev.com's </> mark: the portfolio is the code, this
 * subdomain is the agent. public/favicon.svg draws the same shapes.
 */
export function AgentMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" width="1em" height="1em" fill="currentColor" aria-hidden focusable="false" {...props}>
      <path
        fillRule="evenodd"
        d="M7 12H25A3 3 0 0 1 28 15V25A3 3 0 0 1 25 28H7A3 3 0 0 1 4 25V15A3 3 0 0 1 7 12ZM7 14H25A1 1 0 0 1 26 15V25A1 1 0 0 1 25 26H7A1 1 0 0 1 6 25V15A1 1 0 0 1 7 14Z"
      />
      <rect x="15" y="8" width="2" height="4" />
      <circle cx="16" cy="6.5" r="2.5" />
      <rect x="2" y="16" width="2" height="8" />
      <rect x="28" y="16" width="2" height="8" />
      <rect x="10" y="18" width="4" height="4" />
      <rect x="18" y="18" width="4" height="4" />
    </svg>
  );
}
