import { useState } from 'react';
import { Lock, LockOpen, Volume2, Star } from 'lucide-react';
import type { ChoiceOption } from '../../data/questions';
import { StoryGraphic } from '../StorySvg';

interface PasswordSafeProps {
  questionId: string;
  options: ChoiceOption[];
  solved: boolean;
  highlightedOptionId: string | null;
  onSpeak: (text: string, segmentId?: string, audioKey?: string) => void;
  onUnlock: () => void;
  onSelectOption: (option: ChoiceOption) => void;
}

export function PasswordSafe({
  questionId,
  options,
  solved,
  highlightedOptionId,
  onSpeak,
  onUnlock,
  onSelectOption,
}: PasswordSafeProps) {
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [shakingSafe, setShakingSafe] = useState(false);

  const handlePick = (opt: ChoiceOption) => {
    if (opt.isCorrect) {
      setWrongId(null);
      onUnlock();
      onSelectOption(opt);
    } else {
      setWrongId(opt.id);
      setShakingSafe(true);
      window.setTimeout(() => setShakingSafe(false), 500);
      onSelectOption(opt);
    }
  };

  return (
    <div className="space-y-6">
      {/* Animated treasure safe header */}
      <div
        className={`flex flex-col items-center justify-center rounded-3xl border-2 p-7 text-center shadow-card transition-colors ${
          solved
            ? 'border-teal bg-teal-soft'
            : shakingSafe
              ? 'animate-gentle-shake border-coral bg-coral-soft'
              : 'border-line bg-surface'
        }`}
      >
        <div
          className={`flex h-24 w-24 items-center justify-center rounded-3xl transition-transform duration-300 ${
            solved ? 'scale-105 bg-teal text-white' : 'bg-sun-soft text-sun-dark'
          }`}
        >
          {solved ? (
            <LockOpen className="h-12 w-12" aria-label="Kasa Açıldı" />
          ) : (
            <Lock className="h-12 w-12" aria-label="Kasa Kilitli" />
          )}
        </div>
        <h3 className="mt-4 font-display text-2xl font-bold text-ink">
          {solved ? 'Harika! Kasa Güvende Açıldı!' : 'Pati’nin Tablet Kasası Kilitli'}
        </h3>
        {solved && (
          <div className="animate-pop-in mt-3 flex items-center gap-2 text-sun-dark">
            <Star className="h-6 w-6 fill-sun text-sun" />
            <Star className="h-7 w-7 fill-sun text-sun" />
            <Star className="h-6 w-6 fill-sun text-sun" />
          </div>
        )}
      </div>

      {/* 3 big voiced password keys */}
      <div className="grid gap-4 sm:grid-cols-3">
        {options.map((opt) => {
          const isHighlighted = highlightedOptionId === opt.id;
          const isWrong = wrongId === opt.id;
          const isCorrect = solved && opt.isCorrect;

          return (
            <div
              key={opt.id}
              className={`flex flex-col justify-between gap-3 rounded-3xl border-2 bg-surface p-5 transition-all ${
                isCorrect
                  ? 'border-teal bg-teal-soft shadow-card'
                  : isWrong
                    ? 'border-coral bg-coral-soft'
                    : isHighlighted
                      ? 'border-sun bg-sun-soft ring-2 ring-sun/40'
                      : 'border-line shadow-card hover:border-teal/60'
              }`}
            >
              <button
                type="button"
                disabled={solved}
                onClick={() => handlePick(opt)}
                className="btn-press flex flex-col items-center gap-3 text-center cursor-pointer disabled:cursor-default"
              >
                <StoryGraphic id={opt.graphic} className="h-24 w-24" />
                <span className="font-display text-xl font-bold leading-snug text-ink">
                  {opt.label}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onSpeak(opt.spokenText, opt.id, `${questionId}_opt_${opt.id}`)}
                className="btn-press mx-auto flex min-h-11 items-center gap-1.5 rounded-xl bg-sun-soft px-4 py-2 text-sm font-bold text-sun-dark hover:bg-sun/25 cursor-pointer"
              >
                <Volume2 className="h-4 w-4" />
                <span>Dinle</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
