import { X, Volume2, RotateCcw, Mic } from 'lucide-react';
import type { SpeechSpeed } from '../lib/audio';

interface ParentGuideModalProps {
  open: boolean;
  speed: SpeechSpeed;
  hasTrVoice: boolean;
  recordedCount: number;
  cloudCount: number;
  totalScripts: number;
  onChangeSpeed: (speed: SpeechSpeed) => void;
  onTestVoice: () => void;
  onOpenVoiceStudio: () => void;
  onResetProgress: () => void;
  onClose: () => void;
}

export function ParentGuideModal({
  open,
  speed,
  hasTrVoice,
  recordedCount,
  cloudCount,
  totalScripts,
  onChangeSpeed,
  onTestVoice,
  onOpenVoiceStudio,
  onResetProgress,
  onClose,
}: ParentGuideModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="parent-guide-title"
      onClick={onClose}
    >
      <div
        className="animate-pop-in w-full max-w-lg rounded-3xl border border-line bg-surface p-6 shadow-card sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-ink-muted">Ebeveyn ve Öğretmen Rehberi</p>
            <h2 id="parent-guide-title" className="font-display text-2xl font-bold text-ink">
              İzci Pati Hakkında
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="btn-press flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-canvas text-ink hover:bg-meadow cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm font-semibold leading-relaxed text-ink-muted">
          <p>
            Bu oyun 5–6 yaş çocuklarının dijital dünyada bıraktıkları izleri (fotoğraf, video, yorum, mesaj)
            somut ve eğlenceli benzetmelerle keşfetmeleri için tasarlandı.
          </p>
          <p>
            Tüm sorular ve seçenekler <strong className="text-ink">Rehber Pati</strong> tarafından sesli okunur.
            Kendi sesinizi eklemek için aşağıdaki <strong className="text-ink">Ses Kayıt Stüdyosu</strong> bölümünü kullanabilirsiniz.
          </p>

          {!hasTrVoice && recordedCount === 0 && (
            <p className="rounded-2xl border border-sun/40 bg-sun-soft p-3 text-sun-dark">
              Bu cihazda yerleşik Türkçe ses paketi algılanamadı. Ses Kayıt Stüdyosu ile kendi sesinizi ekleyerek çok daha sıcak bir deneyim oluşturabilirsiniz.
            </p>
          )}
        </div>

        {/* Voice Studio CTA */}
        <div className="mt-5 rounded-2xl border border-teal/35 bg-teal-soft/70 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-bold text-teal-dark">Kendi Sesinizi Ekleyin</h3>
              <p className="text-xs font-bold text-ink-muted tabular-nums">
                {cloudCount} / {totalScripts} herkeste yayında · {recordedCount} kayıt hazır
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenVoiceStudio}
              className="btn-press flex min-h-11 items-center gap-2 rounded-xl bg-teal px-4 py-2 text-sm font-bold text-white hover:bg-teal-dark cursor-pointer"
            >
              <Mic className="h-4 w-4" aria-hidden="true" />
              <span>Ses Kayıt Stüdyosu</span>
            </button>
          </div>
        </div>

        <div className="mt-5 space-y-4 border-t border-line pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-display text-base font-bold text-ink">Okuma Hızı</span>
            <div className="flex items-center gap-1 rounded-xl bg-meadow p-1">
              <button
                type="button"
                onClick={() => onChangeSpeed('slow')}
                className={`min-h-10 rounded-lg px-4 py-1.5 text-sm font-bold transition-colors cursor-pointer ${
                  speed === 'slow' ? 'bg-surface text-teal-dark shadow-sm' : 'text-ink-muted hover:text-ink'
                }`}
              >
                Yavaş
              </button>
              <button
                type="button"
                onClick={() => onChangeSpeed('normal')}
                className={`min-h-10 rounded-lg px-4 py-1.5 text-sm font-bold transition-colors cursor-pointer ${
                  speed === 'normal' ? 'bg-surface text-teal-dark shadow-sm' : 'text-ink-muted hover:text-ink'
                }`}
              >
                Normal
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onTestVoice}
              className="btn-press flex min-h-11 items-center gap-2 rounded-xl bg-sun-soft px-4 py-2 text-sm font-bold text-sun-dark hover:bg-sun/25 cursor-pointer"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              <span>Sesi Dene</span>
            </button>

            <button
              type="button"
              onClick={onResetProgress}
              className="btn-press flex min-h-11 items-center gap-2 rounded-xl border border-coral/35 bg-coral-soft px-4 py-2 text-sm font-bold text-coral hover:bg-coral/15 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>İlerlemeyi Sıfırla</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
