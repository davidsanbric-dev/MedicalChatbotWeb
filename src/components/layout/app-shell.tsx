import { Link, Outlet } from '@tanstack/react-router';
import { useRef } from 'react';
import { AgentMark } from '@/components/ui/agent-mark';
import { button } from '@/components/ui/button';
import { HandoffToaster } from '@/components/ui/handoff-toaster';
import {
  AtIcon,
  ChatBotIcon,
  CloseIcon,
  CodeIcon,
  GithubIcon,
  LinkedinIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
} from '@/components/ui/icons';
import { STATION_ICON } from '@/components/ui/station-icons';
import { LAYERS } from '@/data/layers';
import { snapshot } from '@/data/snapshot';
import { useThemeStore } from '@/stores/theme-store';

const PORTFOLIO_URL = 'https://davieldev.com';
const AUTHOR = 'David Sanabria';
const BRAND = 'Medical RAG Agent';

/** The portfolio footer's channels, in its order. */
const CHANNELS = [
  { label: 'Contact', href: `${PORTFOLIO_URL}/contact`, icon: AtIcon },
  { label: 'GitHub', href: 'https://github.com/davidsanbric-dev', icon: GithubIcon },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/david-alejandro-sanabria-castro-7235602b4/',
    icon: LinkedinIcon,
  },
];

/**
 * The shell mirrors the portfolio's (davieldev.com): a 50 px translucent bar with
 * the mark and name on the left, icon + label links in the middle (icons only on
 * tablets, a menu on phones), and the portfolio's footer.
 */
export function AppShell() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-primary px-3 py-2 text-primary-fg focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 flex h-[50px] items-center border-b border-line bg-page/50 px-4 backdrop-blur-xl sm:px-8">
        <div className="sm:flex-1">
          <Link to="/" className="flex w-fit items-center gap-2" aria-label={`${BRAND}: home`}>
            <AgentMark className="text-2xl" />
            <span className="hidden flex-col leading-tight lg:flex">
              <span className="text-xl font-semibold whitespace-nowrap">{BRAND}</span>
              <span className="text-xs text-muted">{AUTHOR}</span>
            </span>
          </Link>
        </div>

        <nav aria-label="Stations" className="hidden flex-[2] items-center justify-center gap-1 sm:flex">
          {LAYERS.map((l) => {
            const Icon = STATION_ICON[l.id];
            return (
              <Link
                key={l.id}
                to={l.path}
                title={`${l.index} · ${l.name}`}
                className={button('ghost', 'md', 'px-3')}
                activeProps={{ className: 'bg-surface-3' }}
              >
                <Icon className="text-xl" />
                <span className="hidden xl:inline">{l.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center justify-end gap-1 sm:flex sm:flex-1">
          <a href={PORTFOLIO_URL} title={`${AUTHOR} · Developer Portfolio`} className={button('ghost', 'icon')}>
            <CodeIcon className="text-xl" />
            <span className="sr-only">{AUTHOR}’s developer portfolio</span>
          </a>
          <ThemeToggle />
          <Link to="/chat" className={button('primary', 'md', 'ml-1 px-3 lg:px-4')}>
            <ChatBotIcon className="text-lg" />
            <span className="hidden lg:inline">Chatbot</span>
            <span className="sr-only lg:hidden">Chatbot</span>
          </Link>
        </div>

        {/* Phones: the name in the middle, everything else in the menu */}
        <Link to="/" className="flex flex-[2] flex-col items-center leading-tight sm:hidden">
          <span className="text-lg font-semibold">{BRAND}</span>
          <span className="text-xs text-muted">{AUTHOR}</span>
        </Link>
        <div className="sm:hidden">
          <MobileMenu />
        </div>
      </header>

      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <HandoffToaster />

      <footer className="border-t border-line bg-page px-4 sm:px-8">
        <div className="mx-auto max-w-[1024px] space-y-1.5 border-b border-line py-6 text-center text-sm text-ink-2 sm:text-left">
          <p>
            Built by{' '}
            <a href={PORTFOLIO_URL} className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
              {AUTHOR}
            </a>{' '}
            as an end-to-end AI engineering portfolio project.
          </p>
          <p className="text-xs text-muted">
            Educational demo, not medical advice; always consult a qualified professional. Not affiliated with or
            endorsed by Amwell. Condition content comes from patients.amwell.com and is used only for this
            non-commercial educational demo. Page data comes from a database snapshot taken{' '}
            {new Date(snapshot.meta.generatedAt).toLocaleDateString('en-US', { dateStyle: 'medium' })}.
          </p>
        </div>
        <div className="mx-auto flex max-w-[1024px] flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <a href={PORTFOLIO_URL} className="flex items-center gap-2">
            <CodeIcon className="text-xl" />
            <span className="text-sm font-semibold">{AUTHOR} | Developer Portfolio</span>
          </a>
          <div className="flex items-center gap-1">
            {CHANNELS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                title={label}
                className="grid size-9 place-items-center rounded-md text-xl transition-colors hover:bg-surface-3"
              >
                <Icon />
                <span className="sr-only">{label}</span>
              </a>
            ))}
          </div>
          <span className="text-xs text-muted">
            © {new Date().getFullYear()} {AUTHOR}
          </span>
        </div>
      </footer>
    </div>
  );
}

/** Light ↔ dark; the icon shows the current theme, as on the portfolio. */
function ThemeToggle({ withLabel = false }: { withLabel?: boolean }) {
  const theme = useThemeStore((s) => s.theme);
  const toggle = useThemeStore((s) => s.toggle);
  const Icon = theme === 'dark' ? MoonIcon : SunIcon;
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <button
      type="button"
      onClick={toggle}
      title={`Switch to the ${next} theme`}
      className={withLabel ? button('ghost', 'md', 'w-full justify-start') : button('ghost', 'icon')}
    >
      <Icon className="text-xl" />
      {withLabel ? <span>{theme === 'dark' ? 'Dark' : 'Light'}</span> : <span className="sr-only">Switch to the {next} theme</span>}
    </button>
  );
}

/** The portfolio's phone menu: a dialog listing every link. */
function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();
  const item = button('ghost', 'md', 'w-full justify-start');
  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()} className={button('ghost', 'icon')}>
        <MenuIcon className="text-xl" />
        <span className="sr-only">Open the menu</span>
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-lg border border-line bg-page p-6 text-ink shadow-lg backdrop:bg-page/80 backdrop:backdrop-blur-sm"
      >
        <button type="button" onClick={close} className="absolute top-4 right-4 rounded-sm opacity-70 hover:opacity-100">
          <CloseIcon className="text-base" />
          <span className="sr-only">Close</span>
        </button>
        <nav aria-label="Stations" className="flex flex-col gap-2 pt-4">
          {LAYERS.map((l) => {
            const Icon = STATION_ICON[l.id];
            return (
              <Link key={l.id} to={l.path} onClick={close} className={item} activeProps={{ className: 'bg-surface-3' }}>
                <Icon className="text-xl" />
                <span>
                  {l.index} · {l.name}
                </span>
              </Link>
            );
          })}
          <hr className="border-line" />
          <Link to="/chat" onClick={close} className={item} activeProps={{ className: 'bg-surface-3' }}>
            <ChatBotIcon className="text-xl" />
            Chatbot
          </Link>
          <a href={PORTFOLIO_URL} className={item}>
            <CodeIcon className="text-xl" />
            Developer portfolio
          </a>
          <hr className="border-line" />
          <ThemeToggle withLabel />
        </nav>
        <div className="mt-4 flex justify-end">
          <button type="button" onClick={close} className={button('primary')}>
            Close
          </button>
        </div>
      </dialog>
    </>
  );
}
