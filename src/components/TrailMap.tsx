import { Star, Volume2, Play, RotateCcw } from 'lucide-react';
import { GAME_QUESTIONS } from '../data/questions';
import { PawSvg } from './StorySvg';

interface TrailMapProps {
  completedIds: string[];
  onSelectStation: (index: number) => void;
  onSpeakStation: (text: string, audioKey?: string) => void;
  onOpenCelebration: () => void;
}

// Winding stepping stone offsets for desktop map flow
const STEP_OFFSETS = [
  'sm:translate-y-0',
  'sm:-translate-y-4',
  'sm:translate-y-2',
  'sm:-translate-y-3',
  'sm:translate-y-2',
  'sm:-translate-y-4',
  'sm:translate-y-1',
  'sm:-translate-y-2',
];

export function TrailMap({
  completedIds,
  onSelectStation,
  onSpeakStation,
  onOpenCelebration,
}: TrailMapProps) {
  const nextIndex = GAME_QUESTIONS.findIndex((q) => !completedIds.includes(q.id));
  const allDone = completedIds.length === GAME_QUESTIONS.length;

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-8 px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <p className="text-sm font-bold text-ink-muted">
            Orman Yolu <span aria-hidden="true">·</span> {completedIds.length} / {GAME_QUESTIONS.length} Durak Tamamlandı
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Hangi Durağa Gidelim?
            </h1>
            <button
              type="button"
              onClick={() =>
                onSpeakStation(
                  allDone
                    ? 'Bütün durakları bitirdin! İstersen rozetine bakabilir ya da istediğin durağı tekrar oynayabilirsin.'
                    : 'Hangi durağa gidelim? İstediğin durağa dokunabilir ya da Sıradaki Durağa Git düğmesine basabilirsin.',
                  allDone ? 'harita_bitti' : 'harita_rehber',
                )
              }
              className="btn-press flex min-h-11 items-center gap-1.5 rounded-xl bg-sun-soft px-4 py-2 text-sm font-bold text-sun-dark hover:bg-sun/25 cursor-pointer"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              <span>Dinle</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => (allDone ? onOpenCelebration() : onSelectStation(nextIndex === -1 ? 0 : nextIndex))}
          className="btn-press shadow-tactile-teal flex min-h-14 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-teal px-6 py-3 font-display text-lg font-bold text-white hover:bg-teal-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal cursor-pointer"
        >
          {allDone ? (
            <>
              <Star className="h-5 w-5 fill-current" aria-hidden="true" />
              <span>Rozetimi Gör</span>
            </>
          ) : (
            <>
              <Play className="h-5 w-5 fill-current" aria-hidden="true" />
              <span>Sıradaki Durağa Git</span>
            </>
          )}
        </button>
      </div>

      {/* Tactile stepping-stone trail grid */}
      <div className="relative rounded-3xl border border-line bg-meadow/65 p-6 shadow-card sm:p-10">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {GAME_QUESTIONS.map((q, index) => {
            const done = completedIds.includes(q.id);
            const isNext = index === nextIndex;

            return (
              <div
                key={q.id}
                className={`relative flex flex-col justify-between rounded-3xl border-2 bg-surface p-5 transition-transform duration-200 ${
                  STEP_OFFSETS[index] ?? ''
                } ${
                  done
                    ? 'border-sun/60 shadow-card'
                    : isNext
                      ? 'border-teal shadow-card'
                      : 'border-line hover:border-teal/50'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl font-display text-xl font-bold ${
                      done
                        ? 'bg-sun-soft text-sun-dark'
                        : isNext
                          ? 'bg-teal text-white'
                          : 'bg-meadow text-ink-muted'
                    }`}
                  >
                    {done ? (
                      <Star className="h-6 w-6 fill-sun text-sun" aria-label="Tamamlandı" />
                    ) : (
                      <span className="tabular-nums">{q.order}</span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSpeakStation(`${q.order}. durak: ${q.stationTitle}`, `d${q.order}_baslik`)}
                    aria-label={`${q.stationTitle} durağını dinle`}
                    className="btn-press flex h-11 w-11 items-center justify-center rounded-xl bg-sun-soft text-sun-dark hover:bg-sun/25 focus-visible:outline-2 focus-visible:outline-sun cursor-pointer"
                  >
                    <Volume2 className="h-5 w-5" />
                  </button>
                </div>

                <div className="my-4 space-y-1.5">
                  <h2 className="font-display text-xl font-bold leading-snug text-ink">
                    {q.stationTitle}
                  </h2>
                  <p className="text-sm font-semibold leading-snug text-ink-muted">
                    {done ? q.shortRule : `${q.order}. Durak`}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectStation(index)}
                  className={`btn-press flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-display text-base font-bold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal ${
                    done
                      ? 'bg-sun-soft text-sun-dark hover:bg-sun/25'
                      : isNext
                        ? 'bg-teal text-white hover:bg-teal-dark'
                        : 'bg-meadow text-ink hover:bg-meadow-deep'
                  }`}
                >
                  {done ? (
                    <>
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Tekrar Oyna</span>
                    </>
                  ) : (
                    <>
                      <PawSvg className="h-5 w-5" />
                      <span>Başla</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
