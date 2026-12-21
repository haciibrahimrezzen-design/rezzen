import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { GAME_QUESTIONS } from './data/questions';
import {
  hasTurkishVoice,
  playSfx,
  speakSequence,
  speakTurkish,
  stopSpeaking,
  type SpeechSpeed,
} from './lib/audio';
import { getCloudKeys, getRecordedKeys, initVoiceStore } from './lib/voiceStore';
import { loadPublishedCloudVoices } from './lib/cloudVoiceSync';
import { auth, googleProvider, testConnection } from './lib/firebase';
import { VOICE_SCRIPTS } from './lib/voiceScripts';
import { Header } from './components/Header';
import { TitleScreen } from './components/TitleScreen';
import { TrailMap } from './components/TrailMap';
import { QuestionStage } from './components/QuestionStage';
import { CelebrationScreen } from './components/CelebrationScreen';
import { ParentGuideModal } from './components/ParentGuideModal';
import { VoiceStudioModal } from './components/VoiceStudioModal';

type GameView = 'TITLE_MENU' | 'MAP' | 'PLAYING' | 'CELEBRATION';

const STORAGE_KEY = 'izci-pati-progress-v1';

interface StoredState {
  completedIds: string[];
  muted: boolean;
  speed: SpeechSpeed;
}

function loadStoredState(): StoredState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completedIds: [], muted: false, speed: 'slow' };
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    return {
      completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
      muted: Boolean(parsed.muted),
      speed: parsed.speed === 'normal' ? 'normal' : 'slow',
    };
  } catch {
    return { completedIds: [], muted: false, speed: 'slow' };
  }
}

export default function App() {
  const initial = loadStoredState();
  const [view, setView] = useState<GameView>('TITLE_MENU');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [completedIds, setCompletedIds] = useState<string[]>(initial.completedIds);
  const [muted, setMuted] = useState<boolean>(initial.muted);
  const [speed, setSpeed] = useState<SpeechSpeed>(initial.speed);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [highlightedSegmentId, setHighlightedSegmentId] = useState<string | null>(null);
  const [guideOpen, setGuideOpen] = useState<boolean>(false);
  const [studioOpen, setStudioOpen] = useState<boolean>(false);
  const [recordedKeys, setRecordedKeys] = useState<string[]>([]);
  const [cloudKeys, setCloudKeys] = useState<string[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [trVoiceAvailable, setTrVoiceAvailable] = useState<boolean>(true);

  useEffect(() => {
    try {
      const payload: StoredState = { completedIds, muted, speed };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota or sandbox restrictions
    }
  }, [completedIds, muted, speed]);

  useEffect(() => {
    void testConnection();
    const unsubAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    void (async () => {
      await initVoiceStore();
      setRecordedKeys(getRecordedKeys());
      try {
        await loadPublishedCloudVoices();
        setRecordedKeys(getRecordedKeys());
        setCloudKeys(getCloudKeys());
      } catch {
        // Keep local recordings and Web Speech fallback active if offline
      }
    })();

    const check = () => setTrVoiceAvailable(hasTurkishVoice());
    const timer = window.setTimeout(check, 500);
    return () => {
      unsubAuth();
      window.clearTimeout(timer);
      stopSpeaking();
    };
  }, []);

  const handleStopSpeaking = useCallback(() => {
    stopSpeaking();
    setIsSpeaking(false);
    setHighlightedSegmentId(null);
  }, []);

  const handleSpeak = useCallback(
    (text: string, segmentId?: string, audioKey?: string) => {
      setHighlightedSegmentId(segmentId ?? null);
      speakTurkish(text, {
        muted,
        speed,
        audioKey,
        onStart: () => setIsSpeaking(true),
        onEnd: () => {
          setIsSpeaking(false);
          setHighlightedSegmentId(null);
        },
      });
    },
    [muted, speed],
  );

  const handleSpeakSequence = useCallback(
    (segments: { id: string; text: string; audioKey?: string }[]) => {
      if (muted) return;
      setIsSpeaking(true);
      speakSequence(segments, {
        muted,
        speed,
        onSegmentChange: (segId) => setHighlightedSegmentId(segId),
        onComplete: () => {
          setIsSpeaking(false);
          setHighlightedSegmentId(null);
        },
      });
    },
    [muted, speed],
  );

  const handlePlaySfx = useCallback(
    (
      kind:
        | 'tap'
        | 'correct'
        | 'gentleWrong'
        | 'star'
        | 'wave'
        | 'bounce'
        | 'unlock'
        | 'victory'
        | 'stamp'
        | 'prompt',
    ) => {
      playSfx(kind, muted);
    },
    [muted],
  );

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    if (next) {
      handleStopSpeaking();
    } else {
      playSfx('tap', false);
    }
  };

  const handleStartFromTitle = () => {
    playSfx('tap', muted);
    handleStopSpeaking();
    setView('MAP');
    const isContinuing = completedIds.length > 0;
    const msg = isContinuing
      ? 'Orman yoluna hoş geldin! Sıradaki durağa dokunup maceraya devam edebilirsin.'
      : 'Orman yoluna hoş geldin! Birinci duraktan başlayalım.';
    const key = isContinuing ? 'harita_devam' : 'harita_ilk';
    window.setTimeout(() => handleSpeak(msg, undefined, key), 220);
  };

  const handleListenIntro = () => {
    handleSpeak(
      'Merhaba minik kaşif! Ben İzci Pati. Dijital Ayak İzi Ormanına hoş geldin! Benimle oynayıp internette nasıl güvenli iz bırakacağını keşfetmeye hazır mısın? Haydi Oyuna Başla düğmesine dokun!',
      undefined,
      'giris_hosgeldin',
    );
  };

  const handleSelectStation = (index: number) => {
    playSfx('tap', muted);
    handleStopSpeaking();
    setActiveIndex(index);
    setView('PLAYING');
  };

  const handleCompleteQuestion = useCallback((questionId: string) => {
    setCompletedIds((prev) => (prev.includes(questionId) ? prev : [...prev, questionId]));
  }, []);

  const handleNextQuestion = () => {
    if (activeIndex < GAME_QUESTIONS.length - 1) {
      setActiveIndex((prev) => prev + 1);
    } else {
      setView('CELEBRATION');
    }
  };

  const handleReplay = () => {
    playSfx('tap', muted);
    handleStopSpeaking();
    setCompletedIds([]);
    setActiveIndex(0);
    setView('PLAYING');
  };

  const handleResetProgress = () => {
    handleStopSpeaking();
    setCompletedIds([]);
    setActiveIndex(0);
    setGuideOpen(false);
    setView('TITLE_MENU');
  };

  const handleSignIn = async () => {
    await signInWithPopup(auth, googleProvider);
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const activeQuestion = GAME_QUESTIONS[activeIndex] ?? GAME_QUESTIONS[0];

  return (
    <div className="storybook-paper flex min-h-screen flex-col text-ink">
      <Header
        completedCount={completedIds.length}
        totalCount={GAME_QUESTIONS.length}
        muted={muted}
        showMapButton={view !== 'TITLE_MENU' && view !== 'MAP'}
        onGoHome={() => {
          handleStopSpeaking();
          setView('TITLE_MENU');
        }}
        onGoMap={() => {
          handleStopSpeaking();
          setView('MAP');
        }}
        onToggleMute={handleToggleMute}
        onOpenParentGuide={() => {
          playSfx('tap', muted);
          setTrVoiceAvailable(hasTurkishVoice());
          setGuideOpen(true);
        }}
      />

      {view === 'TITLE_MENU' && (
        <TitleScreen
          completedCount={completedIds.length}
          totalCount={GAME_QUESTIONS.length}
          isSpeaking={isSpeaking}
          onListenIntro={handleListenIntro}
          onStopSpeaking={handleStopSpeaking}
          onStart={handleStartFromTitle}
        />
      )}

      {view === 'MAP' && (
        <TrailMap
          completedIds={completedIds}
          onSelectStation={handleSelectStation}
          onSpeakStation={(text, audioKey) => handleSpeak(text, undefined, audioKey)}
          onOpenCelebration={() => {
            handleStopSpeaking();
            setView('CELEBRATION');
          }}
        />
      )}

      {view === 'PLAYING' && (
        <QuestionStage
          question={activeQuestion}
          questionIndex={activeIndex}
          totalQuestions={GAME_QUESTIONS.length}
          isSpeaking={isSpeaking}
          highlightedSegmentId={highlightedSegmentId}
          onSpeak={handleSpeak}
          onSpeakSequence={handleSpeakSequence}
          onStopSpeaking={handleStopSpeaking}
          onPlaySfx={handlePlaySfx}
          onComplete={handleCompleteQuestion}
          onNext={handleNextQuestion}
          onBackToMap={() => setView('MAP')}
        />
      )}

      {view === 'CELEBRATION' && (
        <CelebrationScreen
          completedCount={completedIds.length}
          totalCount={GAME_QUESTIONS.length}
          isSpeaking={isSpeaking}
          onSpeak={(text, audioKey) => handleSpeak(text, undefined, audioKey)}
          onStopSpeaking={handleStopSpeaking}
          onPlayVictory={() => playSfx('victory', muted)}
          onReplay={handleReplay}
          onGoMap={() => {
            handleStopSpeaking();
            setView('MAP');
          }}
        />
      )}

      <ParentGuideModal
        open={guideOpen}
        speed={speed}
        hasTrVoice={trVoiceAvailable}
        recordedCount={recordedKeys.length}
        cloudCount={cloudKeys.length}
        totalScripts={VOICE_SCRIPTS.length}
        onChangeSpeed={(s) => {
          setSpeed(s);
          playSfx('tap', muted);
        }}
        onTestVoice={() =>
          handleSpeak(
            'Merhaba! Ben Rehber Pati. Ses ayarların çok güzel çalışıyor!',
            undefined,
            'ses_test',
          )
        }
        onOpenVoiceStudio={() => {
          handleStopSpeaking();
          setGuideOpen(false);
          setStudioOpen(true);
        }}
        onResetProgress={handleResetProgress}
        onClose={() => setGuideOpen(false)}
      />

      <VoiceStudioModal
        open={studioOpen}
        user={user}
        recordedKeys={recordedKeys}
        cloudKeys={cloudKeys}
        onRecordingsChanged={(keys, nextCloud) => {
          setRecordedKeys(keys);
          setCloudKeys(nextCloud);
        }}
        onPlayPreview={(text, audioKey) =>
          speakTurkish(text, {
            muted: false,
            speed,
            audioKey,
            onStart: () => setIsSpeaking(true),
            onEnd: () => setIsSpeaking(false),
          })
        }
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
        onClose={() => {
          handleStopSpeaking();
          setStudioOpen(false);
        }}
      />
    </div>
  );
}
