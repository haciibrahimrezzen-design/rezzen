import { useState, useEffect } from 'react';
import { Search, Volume2, CheckCircle2 } from 'lucide-react';
import type { DetectiveClue } from '../../data/questions';
import { PawSvg, StoryGraphic } from '../StorySvg';

interface DetectiveHuntProps {
  clues: DetectiveClue[];
  onClueFound: (clue: DetectiveClue) => void;
  onSpeak: (text: string, audioKey?: string) => void;
  onAllFound: () => void;
}

export function DetectiveHunt({
  clues,
  onClueFound,
  onSpeak,
  onAllFound,
}: DetectiveHuntProps) {
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [activeClue, setActiveClue] = useState<DetectiveClue | null>(null);

  useEffect(() => {
    if (foundIds.length === clues.length && clues.length > 0) {
      onAllFound();
    }
  }, [foundIds.length, clues.length, onAllFound]);

  const handleClueTap = (clue: DetectiveClue) => {
    setActiveClue(clue);
    if (!foundIds.includes(clue.id)) {
      setFoundIds((prev) => [...prev, clue.id]);
      onClueFound(clue);
    } else {
      onSpeak(clue.spokenText, `clue_${clue.id}`);
    }
  };

  return (
    <div className="space-y-5">
      {/* Interactive meadow courtyard discovery canvas */}
      <div className="relative h-[300px] w-full overflow-hidden rounded-3xl border-2 border-meadow-deep bg-gradient-to-b from-sky-soft via-meadow to-sand/65 shadow-card sm:h-[340px]">
        {/* Decorative storybook landscape hills & path */}
        <svg
          viewBox="0 0 800 340"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <circle cx="690" cy="68" r="38" fill="#F2B134" opacity="0.85" />
          <path d="M0 190 Q200 130 420 185 T800 165 L800 340 L0 340 Z" fill="#C9E0CF" />
          <path d="M0 240 Q240 205 460 255 T800 225 L800 340 L0 340 Z" fill="#DFD0AF" />
          <path d="M120 340 Q260 250 410 230 T640 160" stroke="#F8F6F1" strokeWidth="44" strokeLinecap="round" opacity="0.65" fill="none" />
          {/* Little wooden tree */}
          <rect x="65" y="130" width="22" height="75" rx="6" fill="#9D7A47" />
          <circle cx="76" cy="112" r="46" fill="#0D7C66" opacity="0.88" />
          <circle cx="54" cy="128" r="28" fill="#139A7E" opacity="0.9" />
          {/* Little cottage */}
          <rect x="610" y="155" width="90" height="65" rx="6" fill="#FFFFFF" stroke="#D8E0DA" strokeWidth="4" />
          <path d="M598 158L655 112L712 158Z" fill="#C84B31" />
          <rect x="644" y="180" width="22" height="40" rx="4" fill="#D9820B" />
        </svg>

        {/* Top counter strip */}
        <div className="relative z-10 flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2 rounded-2xl bg-surface/92 px-3.5 py-2 text-sm font-bold text-ink shadow-card">
            <Search className="h-4 w-4 text-teal" aria-hidden="true" />
            <span className="tabular-nums">
              {foundIds.length} / {clues.length} İz Bulundu
            </span>
          </div>
        </div>

        {/* Hidden tappable footprint spots */}
        {clues.map((clue) => {
          const isFound = foundIds.includes(clue.id);
          return (
            <button
              key={clue.id}
              type="button"
              onClick={() => handleClueTap(clue)}
              style={{ left: `${clue.xPercent}%`, top: `${clue.yPercent}%` }}
              aria-label={isFound ? clue.title : 'Gizli izi bul'}
              className={`btn-press absolute z-10 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-4 transition-all cursor-pointer sm:h-28 sm:w-28 ${
                isFound
                  ? 'border-teal bg-surface shadow-card scale-100'
                  : 'border-sun bg-sun-soft/95 shadow-tactile-sun hover:scale-105'
              }`}
            >
              {!isFound && (
                <span className="animate-paw-ripple pointer-events-none absolute inset-0 rounded-full border-4 border-sun" />
              )}
              {isFound ? (
                <StoryGraphic id={clue.graphic} className="h-16 w-16 sm:h-18 sm:w-18" />
              ) : (
                <>
                  <PawSvg className="h-10 w-10 text-sun-dark sm:h-12 sm:w-12" />
                  <span className="mt-0.5 text-xs font-extrabold text-sun-dark">Dokun!</span>
                </>
              )}
            </button>
          );
        })}
      </div>

      {/* Detective notebook readout */}
      <div className="grid gap-4 sm:grid-cols-3">
        {clues.map((clue) => {
          const isFound = foundIds.includes(clue.id);
          const isCurrent = activeClue?.id === clue.id;

          return (
            <div
              key={clue.id}
              className={`flex flex-col justify-between rounded-2xl border-2 p-4 transition-all ${
                isFound
                  ? isCurrent
                    ? 'border-teal bg-teal-soft shadow-card'
                    : 'border-teal/40 bg-surface'
                  : 'border-dashed border-line bg-canvas/70'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  {isFound ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-teal" />
                  ) : (
                    <Search className="h-5 w-5 shrink-0 text-ink-muted" />
                  )}
                  <h3 className="font-display text-lg font-bold text-ink">
                    {isFound ? clue.title : 'Gizli İz'}
                  </h3>
                </div>
                {isFound && (
                  <button
                    type="button"
                    onClick={() => onSpeak(clue.spokenText, `clue_${clue.id}`)}
                    aria-label={`${clue.title} bilgisini dinle`}
                    className="btn-press flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sun-soft text-sun-dark hover:bg-sun/25 cursor-pointer"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                )}
              </div>
              <p className="mt-2 text-sm font-semibold text-ink-muted">
                {isFound ? clue.explanation : 'Parlayan patiye dokun ve keşfet!'}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
