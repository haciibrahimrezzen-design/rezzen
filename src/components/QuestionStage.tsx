import { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, HelpCircle, Star, Volume2 } from 'lucide-react';
import type { ChoiceOption, DetectiveClue, GameQuestion } from '../data/questions';
import { ImageWithFallback } from './ImageWithFallback';
import { StoryGraphic } from './StorySvg';
import { VoiceGuideCharacter } from './VoiceGuideCharacter';
import { WaveExperiment } from './interactions/WaveExperiment';
import { SortBasket } from './interactions/SortBasket';
import { PasswordSafe } from './interactions/PasswordSafe';
import { DetectiveHunt } from './interactions/DetectiveHunt';

interface QuestionStageProps {
  question: GameQuestion;
  questionIndex: number;
  totalQuestions: number;
  isSpeaking: boolean;
  highlightedSegmentId: string | null;
  onSpeak: (text: string, segmentId?: string, audioKey?: string) => void;
  onSpeakSequence: (segments: { id: string; text: string; audioKey?: string }[]) => void;
  onStopSpeaking: () => void;
  onPlaySfx: (kind: 'tap' | 'correct' | 'gentleWrong' | 'star' | 'wave' | 'bounce' | 'unlock' | 'stamp' | 'prompt') => void;
  onComplete: (questionId: string) => void;
  onNext: () => void;
  onBackToMap: () => void;
}

export function QuestionStage({
  question,
  questionIndex,
  totalQuestions,
  isSpeaking,
  highlightedSegmentId,
  onSpeak,
  onSpeakSequence,
  onStopSpeaking,
  onPlaySfx,
  onComplete,
  onNext,
  onBackToMap,
}: QuestionStageProps) {
  const [solved, setSolved] = useState(false);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'retry'; text: string } | null>(null);

  // Reset per-question interaction state whenever the station changes
  useEffect(() => {
    setSolved(false);
    setWrongId(null);
    setFeedback(null);
    onPlaySfx('prompt');
    const timer = window.setTimeout(() => {
      onSpeak(question.spokenPrompt, 'prompt', `${question.id}_soru`);
    }, 260);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question.id]);

  const handleSuccess = useCallback(
    (customText?: string, customSpoken?: string) => {
      setSolved(true);
      setWrongId(null);
      setFeedback({
        kind: 'success',
        text: customText ?? question.successText,
      });
      onPlaySfx('correct');
      onComplete(question.id);
      onSpeak(customSpoken ?? question.successSpoken, 'feedback', `${question.id}_basari`);
    },
    [onComplete, onPlaySfx, onSpeak, question.id, question.successSpoken, question.successText],
  );

  const handleSelectOption = (option: ChoiceOption) => {
    if (solved) return;
    if (option.isCorrect) {
      handleSuccess(option.feedbackText, `${option.feedbackText} ${question.successSpoken}`);
    } else {
      setWrongId(option.id);
      setFeedback({ kind: 'retry', text: option.feedbackText });
      onPlaySfx('gentleWrong');
      onSpeak(option.feedbackText, 'feedback', `${question.id}_fb_${option.id}`);
      window.setTimeout(() => setWrongId(null), 900);
    }
  };

  const handleListenAllOptions = () => {
    if (!question.options || question.options.length === 0) return;
    const segments = [
      { id: 'prompt', text: question.spokenPrompt, audioKey: `${question.id}_soru` },
      ...question.options.map((opt, idx) => ({
        id: opt.id,
        text: `${idx + 1}. seçenek: ${opt.spokenText}`,
        audioKey: `${question.id}_opt_${opt.id}`,
      })),
    ];
    onSpeakSequence(segments);
  };

  const handleClueFound = (clue: DetectiveClue) => {
    onPlaySfx('stamp');
    setFeedback({ kind: 'success', text: `${clue.title}: ${clue.explanation}` });
    onSpeak(clue.spokenText, clue.id, `clue_${clue.id}`);
  };

  const isLast = questionIndex === totalQuestions - 1;
  const hasOptionList = Boolean(question.options && question.options.length > 0);

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8">
      {/* Top station bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            onStopSpeaking();
            onBackToMap();
          }}
          className="btn-press flex min-h-11 items-center gap-1.5 rounded-xl border border-line bg-surface px-3.5 py-2 text-sm font-bold text-ink hover:bg-meadow focus-visible:outline-2 focus-visible:outline-teal cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Haritaya Dön</span>
        </button>

        <div className="flex items-center gap-2 text-sm font-bold text-ink-muted">
          <span className="tabular-nums text-ink">
            Durak {question.order} / {totalQuestions}
          </span>
          <span aria-hidden="true">·</span>
          <span>{question.stationTitle}</span>
        </div>
      </div>

      {/* Tactile step progress paws */}
      <div className="flex items-center gap-1.5" aria-label={`Soru ${question.order} / ${totalQuestions}`}>
        {Array.from({ length: totalQuestions }).map((_, i) => (
          <span
            key={i}
            className={`h-2.5 flex-1 rounded-full transition-colors ${
              i < questionIndex
                ? 'bg-sun'
                : i === questionIndex
                  ? solved
                    ? 'bg-teal'
                    : 'bg-teal/55'
                  : 'bg-meadow-deep'
            }`}
          />
        ))}
      </div>

      {/* Dedicated Voice Guide Character ("Rehber Pati") */}
      <VoiceGuideCharacter
        title={`Rehber Pati · ${question.stationTitle}`}
        message={question.promptText}
        isSpeaking={isSpeaking}
        onListen={() => onSpeak(question.spokenPrompt, 'prompt', `${question.id}_soru`)}
        onStop={onStopSpeaking}
        onListenAllOptions={hasOptionList ? handleListenAllOptions : undefined}
        listenLabel="Dinle"
      />

      {/* Interactive stage by question type */}
      {question.type === 'wave-experiment' && question.options && (
        <WaveExperiment
          imageUrl={question.imageUrl}
          imageAlt={question.imageAlt}
          options={question.options}
          solved={solved}
          highlightedOptionId={highlightedSegmentId}
          onPlayWave={() => onPlaySfx('wave')}
          onPlayBounce={() => onPlaySfx('bounce')}
          onSpeak={(text, segId, audioKey) => onSpeak(text, segId, audioKey)}
          onSelectOption={handleSelectOption}
        />
      )}

      {question.type === 'choice' && question.options && (
        <div className="space-y-6">
          {question.imageUrl && (
            <ImageWithFallback
              src={question.imageUrl}
              alt={question.imageAlt || question.stationTitle}
              className="mx-auto aspect-[16/9] max-h-[340px] w-full rounded-3xl border border-line bg-meadow shadow-card"
              imgClassName="h-full w-full object-cover scale-[1.06]"
            />
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            {question.options.map((opt) => {
              const isHighlighted = highlightedSegmentId === opt.id;
              const isWrong = wrongId === opt.id;
              const isCorrect = solved && opt.isCorrect;

              return (
                <div
                  key={opt.id}
                  className={`flex flex-col justify-between gap-4 rounded-3xl border-2 bg-surface p-6 transition-all ${
                    isCorrect
                      ? 'border-teal bg-teal-soft shadow-card'
                      : isWrong
                        ? 'animate-gentle-shake border-coral bg-coral-soft'
                        : isHighlighted
                          ? 'border-sun bg-sun-soft ring-4 ring-sun/30'
                          : 'border-line shadow-card hover:border-teal/65'
                  }`}
                >
                  <button
                    type="button"
                    disabled={solved}
                    onClick={() => handleSelectOption(opt)}
                    className="btn-press flex flex-col items-center gap-4 text-center cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                  >
                    <StoryGraphic id={opt.graphic} className="h-24 w-24 sm:h-28 sm:w-28" />
                    <span className="font-display text-2xl font-bold leading-snug text-ink">
                      {opt.label}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSpeak(opt.spokenText, opt.id, `${question.id}_opt_${opt.id}`)}
                    className="btn-press mx-auto flex min-h-11 items-center gap-2 rounded-xl bg-sun-soft px-5 py-2 text-sm font-bold text-sun-dark hover:bg-sun/25 focus-visible:outline-2 focus-visible:outline-sun cursor-pointer"
                  >
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                    <span>Dinle</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {question.type === 'sort' && question.sortItems && (
        <SortBasket
          items={question.sortItems}
          onCorrectSort={(msg, audioKey) => {
            onPlaySfx('star');
            setFeedback({ kind: 'success', text: msg });
            onSpeak(msg, 'feedback', audioKey);
          }}
          onGentleRetry={(msg, audioKey) => {
            onPlaySfx('gentleWrong');
            setFeedback({ kind: 'retry', text: msg });
            onSpeak(msg, 'feedback', audioKey);
          }}
          onSpeak={(text, segId, audioKey) => onSpeak(text, segId, audioKey)}
          onAllSorted={() => {
            if (!solved) handleSuccess();
          }}
        />
      )}

      {question.type === 'password' && question.options && (
        <PasswordSafe
          questionId={question.id}
          options={question.options}
          solved={solved}
          highlightedOptionId={highlightedSegmentId}
          onSpeak={(text, segId, audioKey) => onSpeak(text, segId, audioKey)}
          onUnlock={() => onPlaySfx('unlock')}
          onSelectOption={handleSelectOption}
        />
      )}

      {question.type === 'detective' && question.clues && (
        <DetectiveHunt
          clues={question.clues}
          onClueFound={handleClueFound}
          onSpeak={(text, audioKey) => onSpeak(text, 'clue', audioKey)}
          onAllFound={() => {
            if (!solved) {
              window.setTimeout(() => handleSuccess(), 900);
            }
          }}
        />
      )}

      {/* Feedback & Next Station banner */}
      {feedback && (
        <div
          className={`animate-pop-in flex flex-col gap-4 rounded-3xl border-2 p-5 sm:flex-row sm:items-center sm:justify-between ${
            feedback.kind === 'success'
              ? 'border-teal bg-teal-soft text-ink'
              : 'border-sun bg-sun-soft text-ink'
          }`}
          role="status"
          aria-live="polite"
        >
          <div className="flex items-start gap-3 sm:items-center">
            {feedback.kind === 'success' ? (
              <CheckCircle2 className="h-8 w-8 shrink-0 text-teal" aria-hidden="true" />
            ) : (
              <HelpCircle className="h-8 w-8 shrink-0 text-sun-dark" aria-hidden="true" />
            )}
            <p className="font-display text-lg font-bold leading-snug sm:text-xl">
              {feedback.text}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onSpeak(feedback.text, 'feedback')}
              className="btn-press flex min-h-12 items-center gap-1.5 rounded-2xl border border-line bg-surface px-4 py-2 text-sm font-bold text-ink hover:bg-meadow cursor-pointer"
            >
              <Volume2 className="h-4 w-4 text-sun-dark" />
              <span>Dinle</span>
            </button>

            {solved && (
              <button
                type="button"
                onClick={() => {
                  onStopSpeaking();
                  onNext();
                }}
                className="btn-press shadow-tactile-teal flex min-h-14 items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-teal px-6 py-3 font-display text-xl font-bold text-white hover:bg-teal-dark cursor-pointer"
              >
                <span>{isLast ? 'Rozetimi Al' : 'Sonraki Durak'}</span>
                {isLast ? (
                  <Star className="h-5 w-5 fill-current" aria-hidden="true" />
                ) : (
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
