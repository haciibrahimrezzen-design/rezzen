import { useEffect } from 'react';
import { RotateCcw, Map, Star, Volume2, CheckCircle2 } from 'lucide-react';
import { CELEBRATION_IMAGE, GAME_QUESTIONS } from '../data/questions';
import { ImageWithFallback } from './ImageWithFallback';
import { VoiceGuideCharacter } from './VoiceGuideCharacter';

interface CelebrationScreenProps {
  completedCount: number;
  totalCount: number;
  isSpeaking: boolean;
  onSpeak: (text: string, audioKey?: string) => void;
  onStopSpeaking: () => void;
  onPlayVictory: () => void;
  onReplay: () => void;
  onGoMap: () => void;
}

const CONFETTI_SPOTS = [
  { left: '8%', delay: '0s', color: '#D9820B' },
  { left: '20%', delay: '0.4s', color: '#0D7C66' },
  { left: '34%', delay: '0.9s', color: '#2573A8' },
  { left: '52%', delay: '0.2s', color: '#C84B31' },
  { left: '68%', delay: '0.7s', color: '#D9820B' },
  { left: '82%', delay: '1.1s', color: '#0D7C66' },
  { left: '92%', delay: '0.5s', color: '#F2B134' },
];

export function CelebrationScreen({
  completedCount,
  totalCount,
  isSpeaking,
  onSpeak,
  onStopSpeaking,
  onPlayVictory,
  onReplay,
  onGoMap,
}: CelebrationScreenProps) {
  const victoryMessage =
    'Tebrikler minik izci! Bütün durakları başarıyla tamamladın ve Altın Pati Dedektif Rozetini kazandın! Artık internette nasıl güvenli ve nazik ayak izleri bırakacağını çok iyi biliyorsun.';

  useEffect(() => {
    onPlayVictory();
    const timer = window.setTimeout(() => {
      onSpeak(victoryMessage, 'kutlama');
    }, 550);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const readAllRules = () => {
    const joined = GAME_QUESTIONS.map((q, i) => `${i + 1}. ${q.shortRule}`).join(' ');
    onSpeak(`İşte öğrendiğimiz dijital ayak izi kuralları: ${joined}`, 'kurallar_ozet');
  };

  return (
    <main className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 overflow-hidden px-4 py-8 sm:px-6 sm:py-10">
      {/* Gentle confetti stars */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 overflow-hidden" aria-hidden="true">
        {CONFETTI_SPOTS.map((c, idx) => (
          <Star
            key={idx}
            className="animate-confetti absolute h-6 w-6 fill-current"
            style={{ left: c.left, animationDelay: c.delay, color: c.color }}
          />
        ))}
      </div>

      <section className="relative z-10 grid items-stretch gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <ImageWithFallback
            src={CELEBRATION_IMAGE}
            alt="İzci Pati altın pati rozetini mutlulukla kaldırıyor"
            className="mx-auto aspect-square w-full max-w-[400px] rounded-3xl border-2 border-sun/50 bg-surface shadow-card"
            imgClassName="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center gap-6 lg:col-span-7">
          <div className="space-y-3">
            <p className="text-sm font-bold text-sun-dark">
              {completedCount} / {totalCount} Yıldız <span aria-hidden="true">·</span> Altın Pati Rozeti
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              Tebrikler Minik İzci!
            </h1>
          </div>

          <VoiceGuideCharacter
            title="Rehber Pati"
            message="Bütün durakları tamamladın ve Altın Pati Rozetini kazandın!"
            isSpeaking={isSpeaking}
            onListen={() => onSpeak(victoryMessage, 'kutlama')}
            onStop={onStopSpeaking}
            compact
          />

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onReplay}
              className="btn-press shadow-tactile-teal flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-teal px-6 py-3 font-display text-xl font-bold text-white hover:bg-teal-dark cursor-pointer"
            >
              <RotateCcw className="h-5 w-5" aria-hidden="true" />
              <span>Yeniden Oyna</span>
            </button>
            <button
              type="button"
              onClick={onGoMap}
              className="btn-press flex min-h-14 items-center justify-center gap-2 rounded-2xl border-2 border-line bg-surface px-6 py-3 font-display text-xl font-bold text-ink hover:bg-meadow cursor-pointer"
            >
              <Map className="h-5 w-5 text-teal" aria-hidden="true" />
              <span>Haritaya Dön</span>
            </button>
          </div>
        </div>
      </section>

      {/* Learned rules summary with voice readout */}
      <section className="relative z-10 rounded-3xl border border-line bg-surface p-6 shadow-card sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-bold text-ink">
            Öğrendiğimiz Altın Kurallar
          </h2>
          <button
            type="button"
            onClick={readAllRules}
            className="btn-press flex min-h-11 items-center gap-2 rounded-xl bg-sun-soft px-4 py-2 text-sm font-bold text-sun-dark hover:bg-sun/25 cursor-pointer"
          >
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            <span>Kuralları Dinle</span>
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {GAME_QUESTIONS.map((q) => (
            <button
              key={q.id}
              type="button"
              onClick={() => onSpeak(`${q.stationTitle}. ${q.shortRule}`)}
              className="btn-press flex items-center justify-between gap-3 rounded-2xl border border-line bg-canvas p-4 text-left hover:bg-meadow/60 cursor-pointer"
            >
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                <span className="font-bold text-ink">{q.shortRule}</span>
              </div>
              <Volume2 className="h-4 w-4 shrink-0 text-sun-dark" aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
