import { Link, useNavigate } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { Suspense, lazy, useEffect } from 'react';
import { SceneBoundary, SceneFallback } from '@/components/story/scene-boundary';
import { button } from '@/components/ui/button';
import { ChatBotIcon } from '@/components/ui/icons';
import { FancyCard } from '@/components/ui/primitives';
import { LAYERS, SOURCE, type LayerId } from '@/data/layers';
import { snapshot } from '@/data/snapshot';
import { useUiStore } from '@/stores/ui-store';

const PipelineScene = lazy(() => import('@/components/three/scenes/pipeline-scene'));

export function HomePage() {
  const navigate = useNavigate();
  const active = useUiStore((st) => st.activeLayer);
  const setActive = useUiStore((st) => st.setActiveLayer);

  useEffect(() => {
    document.title = 'Medical RAG Agent · How it learns to answer';
    return () => setActive(null);
  }, [setActive]);

  return (
    <div>
      <section className="border-b border-line">
        <div className="mx-auto max-w-3xl px-4 pt-12 text-center sm:pt-16">
          <p className="font-mono text-xs tracking-wider text-muted uppercase">A data pipeline, station by station</p>
          <h1 className="mt-4 text-4xl font-bold tracking-wider text-balance text-ink lg:text-5xl">
            How an AI agent learns to answer health questions
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-balance text-muted">
            Follow {snapshot.audit.records} public web pages as they travel through five stations and become the
            knowledge an AI agent searches, cites and acts on.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/scraper" className={button('primary')}>
              Start the tour <ArrowRight className="size-4" />
            </Link>
            <Link to="/chat" className={button('outline')}>
              <ChatBotIcon className="text-lg" /> Ask the agent
            </Link>
          </div>
        </div>

        <div className="mx-auto max-w-7xl">
          <div className="overflow-x-auto overscroll-x-contain [scrollbar-width:none]">
            <div className="h-[360px] min-w-[800px] sm:h-[420px] lg:h-[470px]">
              <SceneBoundary>
                <Suspense fallback={<SceneFallback />}>
                  <PipelineScene onSelect={(id: LayerId) => navigate({ to: LAYERS.find((l) => l.id === id)!.path })} />
                </Suspense>
              </SceneBoundary>
            </div>
          </div>
          <p className="pb-6 text-center text-xs text-muted">
            <span className="hidden sm:inline">Hover a station to light it up · click it to step inside</span>
            <span className="sm:hidden">Swipe to follow the data · tap a station to step inside</span>
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        <section aria-labelledby="stations-title" className="py-12">
          <h2 id="stations-title" className="sr-only">
            The five stations
          </h2>
          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {LAYERS.map((l) => (
              <li key={l.id}>
                <FancyCard
                  to={l.path}
                  color={l.color}
                  onMouseEnter={() => setActive(l.id)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(l.id)}
                  onBlur={() => setActive(null)}
                  active={active === l.id}
                  className="group flex h-full flex-col p-4"
                >
                  <span className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-muted uppercase">
                    <span className="size-2 rounded-full" style={{ background: l.color }} aria-hidden />
                    {l.index} · {l.verb}
                  </span>
                  <span className="mt-2 text-xl font-semibold text-ink">{l.name}</span>
                  <span className="mt-1 text-sm leading-snug text-muted">{l.blurb}</span>
                  <span className="mt-auto pt-4 pr-6">
                    <span className="block text-2xl font-bold tracking-wide text-ink">{l.number.value}</span>
                    <span className="block text-xs text-muted">{l.number.label}</span>
                  </span>
                  <ArrowRight className="absolute right-4 bottom-4 size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
                </FancyCard>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-center text-sm text-muted">
            Source:{' '}
            <a href={SOURCE.url} className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
              {SOURCE.host}
            </a>{' '}
            · in data-engineering terms: <span className="text-ink-2">extract → transform → load → serve → use</span>
          </p>
        </section>

        <section className="pb-14">
          <FancyCard
            to="/chat"
            color={LAYERS[4].color}
            tilt={1}
            className="group flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-lg border border-line">
              <ChatBotIcon className="text-2xl" />
            </span>
            <span>
              <span className="block text-xl font-semibold text-ink">See all five stations work together</span>
              <span className="block text-sm text-muted">
                Ask a question and watch the agent decide: search and double-check the passages, list its topics, or
                call a person.
              </span>
            </span>
            <span className={button('secondary', 'md', 'sm:ml-auto')}>
              Open the chatbot <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </FancyCard>
        </section>
      </div>
    </div>
  );
}
