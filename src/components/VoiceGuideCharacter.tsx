import { Volume2, Square, ListMusic } from 'lucide-react';
import { VoiceBars } from './StorySvg';

interface VoiceGuideCharacterProps {
  title?: string;
  message: string;
  isSpeaking: boolean;
  onListen: () => void;
  onStop: () => void;
  onListenAllOptions?: () => void;
  listenLabel?: string;
  compact?: boolean;
}

export function VoiceGuideAvatar({ speaking }: { speaking: boolean }) {
  return (
    <div
      className={`relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-teal/30 bg-sun-soft sm:h-20 sm:w-20 ${
        speaking ? 'animate-gentle-bob ring-4 ring-sun/35' : ''
      }`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 80 80" className="h-14 w-14 sm:h-16 sm:w-16" fill="none">
        {/* Ears */}
        <path d="M18 34L14 14L33 25Z" fill="#DF6E24" stroke="#9B410C" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M20 29L18 19L28 25Z" fill="#FDF3DF" />
        <path d="M62 34L66 14L47 25Z" fill="#DF6E24" stroke="#9B410C" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M60 29L62 19L52 25Z" fill="#FDF3DF" />
        {/* Head */}
        <ellipse cx="40" cy="43" rx="25" ry="21" fill="#F07F2E" stroke="#9B410C" strokeWidth="2.5" />
        {/* Cream cheeks */}
        <path d="M16 44c6 2 14 2 24 12 10-10 18-10 24-12-2 11-12 20-24 20S18 55 16 44z" fill="#FDF3DF" />
        {/* Eyes */}
        <circle cx="31" cy="39" r="3.4" fill="#1B3229" />
        <circle cx="49" cy="39" r="3.4" fill="#1B3229" />
        <circle cx="32.2" cy="37.8" r="1.2" fill="#FFFFFF" />
        <circle cx="50.2" cy="37.8" r="1.2" fill="#FFFFFF" />
        {/* Rosy cheeks */}
        <ellipse cx="24" cy="46" rx="4" ry="2.4" fill="#E89A84" opacity="0.7" />
        <ellipse cx="56" cy="46" rx="4" ry="2.4" fill="#E89A84" opacity="0.7" />
        {/* Nose */}
        <ellipse cx="40" cy="46" rx="3.8" ry="2.8" fill="#1B3229" />
        {/* Mouth animates warmly when speaking */}
        {speaking ? (
          <ellipse cx="40" cy="54" rx="5.5" ry="4.5" fill="#9B410C" />
        ) : (
          <path d="M34 52c2 3 10 3 12 0" stroke="#9B410C" strokeWidth="2.6" strokeLinecap="round" />
        )}
        {/* Teal scarf collar */}
        <path d="M22 60c5 5 31 5 36 0l-3 10c-9 4-21 4-30 0l-3-10z" fill="#0D7C66" stroke="#095C4B" strokeWidth="2" />
      </svg>
    </div>
  );
}

export function VoiceGuideCharacter({
  title = 'Rehber Pati',
  message,
  isSpeaking,
  onListen,
  onStop,
  onListenAllOptions,
  listenLabel = 'Dinle',
  compact = false,
}: VoiceGuideCharacterProps) {
  return (
    <div
      className={`flex flex-col gap-4 rounded-3xl border-2 bg-surface shadow-card transition-colors sm:flex-row sm:items-center ${
        isSpeaking ? 'border-sun bg-sun-soft/55' : 'border-line'
      } ${compact ? 'p-4' : 'p-5 sm:p-6'}`}
    >
      <div className="flex items-start gap-4 sm:flex-1 sm:items-center">
        <VoiceGuideAvatar speaking={isSpeaking} />
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-display text-sm font-bold text-teal-dark">{title}</span>
            {isSpeaking && (
              <span className="text-xs font-bold text-sun-dark">Okuyor…</span>
            )}
          </div>
          <p className={`font-display font-bold leading-snug text-ink ${compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'}`}>
            {message}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2.5 sm:flex-col sm:items-stretch">
        {isSpeaking ? (
          <button
            type="button"
            onClick={onStop}
            className="btn-press flex min-h-13 items-center justify-center gap-2 whitespace-nowrap rounded-2xl border-2 border-coral/40 bg-coral-soft px-5 py-2.5 font-display text-lg font-bold text-coral hover:bg-coral/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral cursor-pointer"
          >
            <Square className="h-5 w-5 fill-current" aria-hidden="true" />
            <span>Durdur</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onListen}
            className="btn-press shadow-tactile-sun flex min-h-13 items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-sun px-6 py-2.5 font-display text-lg font-bold text-white hover:bg-sun-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun cursor-pointer"
          >
            <Volume2 className="h-5 w-5" aria-hidden="true" />
            <span>{listenLabel}</span>
          </button>
        )}

        {onListenAllOptions && (
          <button
            type="button"
            onClick={onListenAllOptions}
            className="btn-press flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-line bg-canvas px-4 py-2 text-sm font-bold text-ink hover:bg-meadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal cursor-pointer"
          >
            {isSpeaking ? <VoiceBars active /> : <ListMusic className="h-4 w-4 text-teal" aria-hidden="true" />}
            <span>Seçenekleri Dinle</span>
          </button>
        )}
      </div>
    </div>
  );
}
