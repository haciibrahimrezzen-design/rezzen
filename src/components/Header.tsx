import { Volume2, VolumeX, Map, BookOpen, Star } from 'lucide-react';
import { PawSvg } from './StorySvg';

interface HeaderProps {
  completedCount: number;
  totalCount: number;
  muted: boolean;
  showMapButton: boolean;
  onGoHome: () => void;
  onGoMap: () => void;
  onToggleMute: () => void;
  onOpenParentGuide: () => void;
}

export function Header({
  completedCount,
  totalCount,
  muted,
  showMapButton,
  onGoHome,
  onGoMap,
  onToggleMute,
  onOpenParentGuide,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Zone 1: Single brand wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          className="flex shrink-0 items-center gap-2 whitespace-nowrap text-left font-display text-xl font-bold tracking-tight text-ink transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal sm:text-2xl cursor-pointer"
        >
          <PawSvg className="h-7 w-7 text-teal" />
          <span>İzci Pati</span>
        </button>

        {/* Zone 2: Quiet unboxed progress metadata */}
        <div className="hidden items-center gap-2 text-sm font-bold text-ink-muted sm:flex">
          <Star className="h-4 w-4 fill-sun text-sun" aria-hidden="true" />
          <span className="tabular-nums text-ink">
            {completedCount} / {totalCount} Yıldız
          </span>
          <span aria-hidden="true">·</span>
          <span>Orman Yolu</span>
        </div>

        {/* Zone 3: Practical controls */}
        <div className="flex shrink-0 items-center gap-2">
          {showMapButton && (
            <button
              type="button"
              onClick={onGoMap}
              className="btn-press flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-line bg-canvas px-3 py-2 text-sm font-bold text-ink hover:bg-meadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal cursor-pointer"
            >
              <Map className="h-4 w-4 text-teal" aria-hidden="true" />
              <span className="hidden sm:inline">Harita</span>
            </button>
          )}
          <button
            type="button"
            onClick={onOpenParentGuide}
            aria-label="Ebeveyn Notu"
            className="btn-press flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-line bg-canvas px-3 py-2 text-sm font-bold text-ink hover:bg-meadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal cursor-pointer"
          >
            <BookOpen className="h-4 w-4 text-ink-muted" aria-hidden="true" />
            <span className="hidden md:inline">Ebeveyn Notu</span>
          </button>
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Sesi aç' : 'Sesi kapat'}
            aria-pressed={muted}
            className={`btn-press flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal cursor-pointer ${
              muted
                ? 'border-coral/40 bg-coral-soft text-coral'
                : 'border-sun/35 bg-sun-soft text-sun-dark hover:bg-sun/20'
            }`}
          >
            {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>
  );
}
