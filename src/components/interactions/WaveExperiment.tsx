import { useState } from 'react';
import { Volume2, Waves, ShieldCheck, RotateCcw } from 'lucide-react';
import { PawSvg, StoryGraphic } from '../StorySvg';
import type { ChoiceOption } from '../../data/questions';
import { ImageWithFallback } from '../ImageWithFallback';

interface WaveExperimentProps {
  imageUrl?: string;
  imageAlt?: string;
  options: ChoiceOption[];
  solved: boolean;
  highlightedOptionId: string | null;
  onPlayWave: () => void;
  onPlayBounce: () => void;
  onSpeak: (text: string, segmentId?: string, audioKey?: string) => void;
  onSelectOption: (option: ChoiceOption) => void;
}

export function WaveExperiment({
  imageUrl,
  imageAlt,
  options,
  solved,
  highlightedOptionId,
  onPlayWave,
  onPlayBounce,
  onSpeak,
  onSelectOption,
}: WaveExperimentProps) {
  const [sandWashed, setSandWashed] = useState(false);
  const [sandWaving, setSandWaving] = useState(false);
  const [tabletBounced, setTabletBounced] = useState(false);
  const [tabletWaving, setTabletWaving] = useState(false);
  const [wrongId, setWrongId] = useState<string | null>(null);

  const triggerSandWave = () => {
    setSandWaving(true);
    onPlayWave();
    onSpeak('Fışşş! Gördün mü? Deniz dalgası kumsaldaki ayak izlerini kolayca sildi!', undefined, 'd1_kum_silindi');
    window.setTimeout(() => {
      setSandWashed(true);
    }, 520);
    window.setTimeout(() => {
      setSandWaving(false);
    }, 1350);
  };

  const resetSand = () => {
    setSandWashed(false);
    onSpeak('İzler kumsalda tekrar göründü. İstersen dalgayı yeniden gönderebilirsin!', undefined, 'd1_kum_tekrar');
  };

  const triggerTabletWave = () => {
    setTabletWaving(true);
    onPlayBounce();
    setTabletBounced(true);
    onSpeak('Hop! İnternetteki dijital ayak izi silinmedi! Dalga geri döndü. Çünkü internetteki izler çok uzun süre kalır.', undefined, 'd1_tablet_silinmedi');
    window.setTimeout(() => {
      setTabletWaving(false);
    }, 700);
  };

  const bothTested = sandWashed && tabletBounced;

  return (
    <div className="space-y-6">
      {/* Interactive side-by-side experiment */}
      <div className="grid gap-5 md:grid-cols-2">
        {/* Sand footprint panel */}
        <div className="relative overflow-hidden rounded-3xl border-2 border-sand-dark/30 bg-surface p-4 shadow-card">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="font-display text-xl font-bold text-ink">1. Kumsaldaki İz</h3>
            <span className="text-xs font-extrabold text-sky">
              {sandWashed ? 'İz Silindi' : 'Kumda İz Var'}
            </span>
          </div>

          <div className="relative h-44 overflow-hidden rounded-2xl border border-sand-dark/25 bg-sand sm:h-48">
            {imageUrl ? (
              <ImageWithFallback
                src={imageUrl}
                alt={imageAlt || 'Kumsal'}
                className="h-full w-full"
                imgClassName="h-full w-full object-cover scale-[1.08]"
              />
            ) : null}

            {/* Animated footprints overlay */}
            <div
              className={`pointer-events-none absolute inset-0 flex items-center justify-center gap-4 bg-gradient-to-t from-sand/70 via-transparent to-transparent transition-opacity duration-500 ${
                sandWashed ? 'opacity-0' : 'opacity-100'
              }`}
            >
              <PawSvg className="h-11 w-11 -rotate-12 text-sand-dark drop-shadow" />
              <PawSvg className="h-12 w-12 translate-y-4 rotate-12 text-sand-dark drop-shadow" />
              <PawSvg className="h-11 w-11 -translate-y-2 -rotate-6 text-sand-dark drop-shadow" />
            </div>

            {/* Ocean wave sweep overlay */}
            {sandWaving && (
              <div className="animate-wave-sweep pointer-events-none absolute inset-0 bg-gradient-to-r from-sky/20 via-sky/85 to-sky/10 flex items-center justify-center">
                <Waves className="h-16 w-16 text-white" />
              </div>
            )}

            {sandWashed && (
              <div className="animate-pop-in absolute inset-0 flex items-center justify-center bg-sky/20 backdrop-blur-[1px]">
                <span className="rounded-2xl bg-surface/95 px-4 py-2 font-display text-lg font-bold text-sky shadow-card">
                  Tertemiz Oldu!
                </span>
              </div>
            )}
          </div>

          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={triggerSandWave}
              className="btn-press flex min-h-14 flex-1 items-center justify-center gap-2 rounded-2xl bg-sky px-4 py-3 font-display text-lg font-bold text-white hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky cursor-pointer"
            >
              <Waves className="h-5 w-5" aria-hidden="true" />
              <span>Dalgayı Gönder</span>
            </button>
            {sandWashed && (
              <button
                type="button"
                onClick={resetSand}
                aria-label="Kumsal izlerini geri getir"
                className="btn-press flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-line bg-canvas text-ink hover:bg-meadow cursor-pointer"
              >
                <RotateCcw className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>

        {/* Tablet / digital footprint panel */}
        <div
          className={`relative overflow-hidden rounded-3xl border-2 bg-surface p-4 shadow-card ${
            tabletWaving ? 'animate-gentle-shake border-teal' : 'border-teal/35'
          }`}
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="font-display text-xl font-bold text-ink">2. İnternetteki İz</h3>
            <span className="text-xs font-extrabold text-teal">
              {tabletBounced ? 'Silinmedi, Hâlâ Burada!' : 'Ekranda İz Var'}
            </span>
          </div>

          <div className="relative flex h-44 flex-col items-center justify-center overflow-hidden rounded-2xl border-4 border-ink bg-sun-soft sm:h-48">
            <div className="flex items-center gap-3">
              <PawSvg className="h-14 w-14 -rotate-6 text-sun" />
              <PawSvg className="h-16 w-16 translate-y-2 rotate-12 text-teal" />
            </div>
            <p className="mt-2 font-display text-base font-bold text-ink">
              Paylaşılan Resim
            </p>
            {tabletBounced && (
              <div className="animate-pop-in absolute top-3 right-3 flex items-center gap-1 rounded-xl bg-surface/95 px-3 py-1.5 text-xs font-extrabold text-teal shadow-card">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>İz Kaldı!</span>
              </div>
            )}
          </div>

          <div className="mt-4">
            <button
              type="button"
              onClick={triggerTabletWave}
              className="btn-press flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-teal px-4 py-3 font-display text-lg font-bold text-white hover:bg-teal-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal cursor-pointer"
            >
              <Waves className="h-5 w-5" aria-hidden="true" />
              <span>İnternetten Silmeyi Dene</span>
            </button>
          </div>
        </div>
      </div>

      {/* Follow-up voiced choice */}
      <div className="space-y-3 rounded-3xl border border-line bg-meadow/55 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-display text-xl font-bold text-ink">
            {bothTested
              ? 'Şimdi söyle bakalım: İnternetteki izler ne olur?'
              : 'İki deneyi de yap, sonra cevabı seç!'}
          </p>
          <button
            type="button"
            onClick={() => onSpeak('Peki şimdi söyle bakalım. İnternetteki ayak izleri uzun süre kalır mı, yoksa hemen yok olur mu?', undefined, 'd1_devam_soru')}
            className="btn-press flex min-h-11 items-center gap-1.5 rounded-xl bg-sun-soft px-3.5 py-2 text-sm font-bold text-sun-dark hover:bg-sun/25 cursor-pointer"
          >
            <Volume2 className="h-4 w-4" />
            <span>Dinle</span>
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {options.map((opt) => {
            const isHighlighted = highlightedOptionId === opt.id;
            const isWrong = wrongId === opt.id;
            const isCorrectPicked = solved && opt.isCorrect;

            return (
              <div
                key={opt.id}
                className={`flex flex-col gap-3 rounded-2xl border-2 bg-surface p-4 transition-all ${
                  isCorrectPicked
                    ? 'border-teal bg-teal-soft'
                    : isWrong
                      ? 'animate-gentle-shake border-coral bg-coral-soft'
                      : isHighlighted
                        ? 'border-sun bg-sun-soft ring-2 ring-sun/40'
                        : 'border-line hover:border-teal/60'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    if (opt.isCorrect) {
                      setWrongId(null);
                    } else {
                      setWrongId(opt.id);
                    }
                    onSelectOption(opt);
                  }}
                  disabled={solved}
                  className="btn-press flex flex-col items-center gap-3 text-center cursor-pointer disabled:cursor-default"
                >
                  <StoryGraphic id={opt.graphic} className="h-20 w-20" />
                  <span className="font-display text-xl font-bold text-ink">{opt.label}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSpeak(opt.spokenText, opt.id, `kumsal-izi_opt_${opt.id}`)}
                  className="btn-press mx-auto flex min-h-10 items-center gap-1.5 rounded-xl bg-sun-soft px-4 py-1.5 text-sm font-bold text-sun-dark hover:bg-sun/25 cursor-pointer"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>Dinle</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
