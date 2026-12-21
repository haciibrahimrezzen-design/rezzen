import { Play } from 'lucide-react';
import { HERO_IMAGE } from '../data/questions';
import { ImageWithFallback } from './ImageWithFallback';
import { VoiceGuideCharacter } from './VoiceGuideCharacter';

interface TitleScreenProps {
  completedCount: number;
  totalCount: number;
  isSpeaking: boolean;
  onListenIntro: () => void;
  onStopSpeaking: () => void;
  onStart: () => void;
}

export function TitleScreen({
  completedCount,
  totalCount,
  isSpeaking,
  onListenIntro,
  onStopSpeaking,
  onStart,
}: TitleScreenProps) {
  const hasProgress = completedCount > 0 && completedCount < totalCount;

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 items-center px-4 py-8 sm:px-6 sm:py-12">
      <section className="grid w-full items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Dominant storybook hero illustration */}
        <div className="relative lg:col-span-7">
          <ImageWithFallback
            src={HERO_IMAGE}
            alt="Turuncu tilki İzci Pati güneşli orman yolunda altın ayak izleri bırakarak yürüyor"
            className="h-full min-h-[260px] w-full rounded-3xl border border-line bg-meadow shadow-card sm:min-h-[380px] lg:min-h-[450px]"
            imgClassName="h-full w-full object-cover"
          />
        </div>

        {/* Right: Clean welcome typography, voice guide character, and giant tactile play button */}
        <div className="flex flex-col justify-center gap-6 lg:col-span-5">
          <div className="space-y-3">
            <p className="text-sm font-bold text-ink-muted">
              5–6 Yaş <span aria-hidden="true">·</span> Sesli Macera <span aria-hidden="true">·</span> 8 Durak
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl">
              Dijital Ayak İzi Ormanı
            </h1>
          </div>

          <VoiceGuideCharacter
            title="Rehber Pati"
            message="Benimle yürü, soruları dinle ve güvenli iz bırakmayı keşfet!"
            isSpeaking={isSpeaking}
            onListen={onListenIntro}
            onStop={onStopSpeaking}
            listenLabel="Dinle"
            compact
          />

          <button
            type="button"
            onClick={onStart}
            className="btn-press shadow-tactile-teal flex min-h-[68px] w-full items-center justify-center gap-3 rounded-2xl bg-teal px-7 py-4 font-display text-2xl font-bold text-white hover:bg-teal-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal cursor-pointer"
          >
            <Play className="h-7 w-7 fill-current" aria-hidden="true" />
            <span>{hasProgress ? 'Maceraya Devam Et' : 'Oyuna Başla'}</span>
          </button>

          {completedCount > 0 && (
            <p className="text-sm font-bold text-teal">
              Şimdiye kadar {completedCount} / {totalCount} yıldız topladın!
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
