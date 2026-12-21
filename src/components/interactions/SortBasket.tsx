import { useState, useEffect } from 'react';
import { Volume2, CheckCircle2 } from 'lucide-react';
import type { SortItem } from '../../data/questions';
import { BackpackSvg, SecretChestSvg, StoryGraphic } from '../StorySvg';

interface SortBasketProps {
  items: SortItem[];
  onCorrectSort: (message: string, audioKey?: string) => void;
  onGentleRetry: (message: string, audioKey?: string) => void;
  onSpeak: (text: string, segmentId?: string, audioKey?: string) => void;
  onAllSorted: () => void;
}

export function SortBasket({
  items,
  onCorrectSort,
  onGentleRetry,
  onSpeak,
  onAllSorted,
}: SortBasketProps) {
  const [placed, setPlaced] = useState<Record<string, 'share' | 'secret'>>({});
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [shakingBucket, setShakingBucket] = useState<'share' | 'secret' | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const remaining = items.filter((item) => !placed[item.id]);
  const shareItems = items.filter((item) => placed[item.id] === 'share');
  const secretItems = items.filter((item) => placed[item.id] === 'secret');

  useEffect(() => {
    if (remaining.length === 0 && items.length > 0) {
      onAllSorted();
    }
  }, [remaining.length, items.length, onAllSorted]);

  const tryPlaceItem = (itemId: string, bucket: 'share' | 'secret') => {
    const item = items.find((i) => i.id === itemId);
    if (!item || placed[item.id]) return;

    if (item.bucket === bucket) {
      setPlaced((prev) => ({ ...prev, [item.id]: bucket }));
      setSelectedId(null);
      onCorrectSort(item.reason, `sort_ok_${item.id}`);
    } else {
      setShakingBucket(bucket);
      window.setTimeout(() => setShakingBucket(null), 500);
      const hint =
        item.bucket === 'secret'
          ? `${item.label} bir sırdır. Hadi onu kilitli sandığa koyalım!`
          : `${item.label} güvenli bir bilgidir. Onu yeşil çantaya koyalım!`;
      onGentleRetry(hint, `sort_retry_${item.id}`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Unsorted item cards */}
      <div className="rounded-3xl border border-line bg-surface p-5 shadow-card">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="font-display text-xl font-bold text-ink">
            {remaining.length > 0
              ? 'Önce bir resme dokun, sonra gideceği yeri seç!'
              : 'Hepsini doğru yere koydun!'}
          </p>
          <span className="text-sm font-bold text-ink-muted tabular-nums">
            {Object.keys(placed).length} / {items.length} Yerleştirildi
          </span>
        </div>

        {remaining.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {remaining.map((item) => {
              const isSelected = selectedId === item.id;
              return (
                <div
                  key={item.id}
                  draggable
                  onDragStart={() => {
                    setDraggingId(item.id);
                    setSelectedId(item.id);
                  }}
                  onDragEnd={() => setDraggingId(null)}
                  className={`flex flex-col items-center gap-2 rounded-2xl border-2 p-3 transition-all ${
                    isSelected
                      ? 'border-sun bg-sun-soft shadow-card scale-[1.03]'
                      : 'border-line bg-canvas hover:border-teal/50'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedId(item.id);
                      onSpeak(`${item.spokenText}. Paylaşabilir misin, yoksa sır mı kalmalı?`, item.id, `sort_${item.id}`);
                    }}
                    className="btn-press flex w-full flex-col items-center gap-2 text-center cursor-pointer"
                  >
                    <StoryGraphic id={item.graphic} className="h-20 w-20" />
                    <span className="font-display text-base font-bold leading-tight text-ink">
                      {item.label}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSpeak(item.spokenText, item.id, `sort_${item.id}`)}
                    className="btn-press flex min-h-9 items-center gap-1 rounded-xl bg-sun-soft px-3 py-1 text-xs font-bold text-sun-dark hover:bg-sun/25 cursor-pointer"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>Dinle</span>
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="animate-pop-in flex items-center justify-center gap-3 rounded-2xl bg-teal-soft py-5 text-teal">
            <CheckCircle2 className="h-8 w-8" />
            <span className="font-display text-2xl font-bold">Harika Ayırdın!</span>
          </div>
        )}
      </div>

      {/* Target baskets */}
      <div className="grid gap-5 sm:grid-cols-2">
        {/* Safe to share backpack */}
        <button
          type="button"
          onClick={() => {
            if (selectedId) {
              tryPlaceItem(selectedId, 'share');
            } else {
              onSpeak('Yeşil Çanta: En sevdiğimiz renk veya çizdiğimiz resim gibi güvenli şeyleri buraya koyarız.', undefined, 'd3_canta_bilgi');
            }
          }}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (draggingId) tryPlaceItem(draggingId, 'share');
          }}
          className={`btn-press flex min-h-[190px] flex-col items-center justify-between rounded-3xl border-2 p-5 text-center transition-all cursor-pointer ${
            shakingBucket === 'share'
              ? 'animate-gentle-shake border-coral bg-coral-soft'
              : selectedId
                ? 'border-teal bg-teal-soft shadow-card ring-2 ring-teal/30'
                : 'border-teal/40 bg-surface hover:bg-teal-soft/55'
          }`}
        >
          <BackpackSvg className="h-20 w-20" />
          <div className="mt-2">
            <h3 className="font-display text-2xl font-bold text-teal-dark">
              Paylaşabilirim
            </h3>
            <p className="text-sm font-bold text-ink-muted">Yeşil Çanta (Güvenli)</p>
          </div>
          {shareItems.length > 0 && (
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {shareItems.map((si) => (
                <span key={si.id} className="rounded-xl bg-surface px-3 py-1 text-xs font-extrabold text-teal-dark">
                  {si.label}
                </span>
              ))}
            </div>
          )}
        </button>

        {/* Keep secret locked chest */}
        <button
          type="button"
          onClick={() => {
            if (selectedId) {
              tryPlaceItem(selectedId, 'secret');
            } else {
              onSpeak('Kilitli Sandık: Ev adresimiz ve telefon numaramız gibi gizli sırları buraya saklarız.', undefined, 'd3_sandik_bilgi');
            }
          }}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (draggingId) tryPlaceItem(draggingId, 'secret');
          }}
          className={`btn-press flex min-h-[190px] flex-col items-center justify-between rounded-3xl border-2 p-5 text-center transition-all cursor-pointer ${
            shakingBucket === 'secret'
              ? 'animate-gentle-shake border-coral bg-coral-soft'
              : selectedId
                ? 'border-coral bg-coral-soft shadow-card ring-2 ring-coral/30'
                : 'border-coral/40 bg-surface hover:bg-coral-soft/55'
          }`}
        >
          <SecretChestSvg className="h-20 w-20" />
          <div className="mt-2">
            <h3 className="font-display text-2xl font-bold text-coral">
              Sır Kalsın
            </h3>
            <p className="text-sm font-bold text-ink-muted">Kilitli Sandık (Gizli)</p>
          </div>
          {secretItems.length > 0 && (
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {secretItems.map((si) => (
                <span key={si.id} className="rounded-xl bg-surface px-3 py-1 text-xs font-extrabold text-coral">
                  {si.label}
                </span>
              ))}
            </div>
          )}
        </button>
      </div>
    </div>
  );
}
