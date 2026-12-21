import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Mic,
  Square,
  Play,
  Trash2,
  Upload,
  X,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Cloud,
  CloudUpload,
  LogIn,
  LogOut,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import { VOICE_GROUPS, VOICE_SCRIPTS } from '../lib/voiceScripts';
import {
  clearAllRecordings,
  deleteRecording,
  getCloudKeys,
  getLocalOnlyEntries,
  getRecordedKeys,
  saveRecording,
} from '../lib/voiceStore';
import {
  deleteVoiceClipFromCloud,
  uploadVoiceClipToCloud,
} from '../lib/cloudVoiceSync';
import { ADMIN_EMAIL } from '../lib/firebase';
import { stopSpeaking } from '../lib/audio';

interface VoiceStudioModalProps {
  open: boolean;
  user: User | null;
  recordedKeys: string[];
  cloudKeys: string[];
  onRecordingsChanged: (keys: string[], nextCloudKeys: string[]) => void;
  onPlayPreview: (text: string, audioKey: string) => void;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onClose: () => void;
}

function pickRecorderMimeType(): string | undefined {
  if (typeof MediaRecorder === 'undefined') return undefined;
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
  ];
  return candidates.find((type) => {
    try {
      return MediaRecorder.isTypeSupported(type);
    } catch {
      return false;
    }
  });
}

function describeMicError(err: unknown): string {
  const name = err instanceof Error ? err.name : '';
  const isIframe =
    typeof window !== 'undefined' && window.self !== window.top;

  if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
    if (isIframe) {
      return 'Bu önizleme penceresinde mikrofon izni engellendi. Uygulamayı yeni sekmede açarak deneyin ya da tarayıcının adres çubuğundaki kilit simgesinden mikrofona "İzin Ver" seçin. İsterseniz Dosya Yükle düğmesiyle de ses ekleyebilirsiniz.';
    }
    return 'Mikrofon izni verilmedi. Tarayıcı adres çubuğundaki kilit/kamera simgesinden mikrofona "İzin Ver" seçip tekrar deneyin.';
  }
  if (name === 'SecurityError') {
    return 'Güvenlik nedeniyle bu pencerede mikrofon açılamıyor. Uygulamayı yeni sekmede açıp tekrar deneyin.';
  }
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
    return 'Bu cihazda kullanılabilir bir mikrofon bulunamadı. Kulaklık/mikrofon takıp deneyin veya Dosya Yükle düğmesini kullanın.';
  }
  if (name === 'NotReadableError' || name === 'TrackStartError') {
    return 'Mikrofon şu anda başka bir uygulama tarafından kullanılıyor olabilir. Diğer uygulamayı kapatıp tekrar deneyin.';
  }
  return 'Mikrofon başlatılamadı. Uygulamayı yeni sekmede açıp deneyebilir ya da Dosya Yükle ile hazır ses ekleyebilirsiniz.';
}

export function VoiceStudioModal({
  open,
  user,
  recordedKeys,
  cloudKeys,
  onRecordingsChanged,
  onPlayPreview,
  onSignIn,
  onSignOut,
  onClose,
}: VoiceStudioModalProps) {
  const [selectedGroup, setSelectedGroup] = useState<string>(VOICE_GROUPS[0]);
  const [recordingKey, setRecordingKey] = useState<string | null>(null);
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [syncingAll, setSyncingAll] = useState<boolean>(false);
  const [micReady, setMicReady] = useState<boolean>(false);
  const [micLevel, setMicLevel] = useState<number>(0);
  const [confirmClearAll, setConfirmClearAll] = useState<boolean>(false);

  const activeSessionRef = useRef<{
    recorder: MediaRecorder;
    stream: MediaStream;
    timer: number | null;
  } | null>(null);
  const meterRef = useRef<{
    ctx: AudioContext;
    stream: MediaStream;
    rafId: number;
  } | null>(null);

  const isAdmin = Boolean(
    user &&
      user.emailVerified &&
      user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase(),
  );

  const stopMeter = useCallback(() => {
    const m = meterRef.current;
    meterRef.current = null;
    if (m) {
      window.cancelAnimationFrame(m.rafId);
      m.stream.getTracks().forEach((t) => t.stop());
      m.ctx.close().catch(() => {});
    }
    setMicLevel(0);
  }, []);

  const stopActiveRecording = useCallback(() => {
    const session = activeSessionRef.current;
    activeSessionRef.current = null;
    if (!session) {
      setRecordingKey(null);
      return;
    }
    if (session.timer !== null) {
      window.clearInterval(session.timer);
    }
    try {
      if (session.recorder.state !== 'inactive') {
        session.recorder.requestData();
        session.recorder.stop();
      } else {
        session.stream.getTracks().forEach((t) => t.stop());
      }
    } catch {
      session.stream.getTracks().forEach((t) => t.stop());
      setRecordingKey(null);
    }
  }, []);

  useEffect(() => {
    if (!open) {
      stopActiveRecording();
      stopMeter();
      setErrorMsg(null);
      setStatusMsg(null);
      setConfirmClearAll(false);
    }
    return () => {
      stopActiveRecording();
      stopMeter();
    };
  }, [open, stopActiveRecording, stopMeter]);

  if (!open) return null;

  const isIframe = typeof window !== 'undefined' && window.self !== window.top;
  const localOnlyEntries = getLocalOnlyEntries();

  const attachLevelMeter = (stream: MediaStream) => {
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);

      const tick = () => {
        if (!meterRef.current) return;
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i += 1) {
          sum += data[i];
        }
        const avg = sum / data.length;
        setMicLevel(Math.min(100, Math.round((avg / 90) * 100)));
        meterRef.current.rafId = window.requestAnimationFrame(tick);
      };

      meterRef.current = {
        ctx,
        stream,
        rafId: window.requestAnimationFrame(tick),
      };
    } catch {
      // Optional visual meter
    }
  };

  const testMicrophonePermission = async () => {
    setErrorMsg(null);
    stopActiveRecording();
    stopMeter();

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setErrorMsg(
        'Bu tarayıcı mikrofon erişimini desteklemiyor. Dosya Yükle düğmesiyle ses ekleyebilirsiniz.',
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setMicReady(true);
      attachLevelMeter(stream);
      window.setTimeout(() => {
        stopMeter();
      }, 6000);
    } catch (err) {
      setMicReady(false);
      setErrorMsg(describeMicError(err));
    }
  };

  const persistClip = async (key: string, blob: Blob) => {
    await saveRecording(key, blob);
    if (isAdmin && user) {
      setBusyKey(key);
      try {
        await uploadVoiceClipToCloud(key, blob, user.uid);
        setStatusMsg('Ses buluta kaydedildi; artık tüm cihazlarda duyulabilir!');
      } catch (err) {
        const msg =
          err instanceof Error && !err.message.startsWith('{')
            ? err.message
            : 'Ses cihazınıza kaydedildi ancak buluta yüklenemedi. Giriş durumunuzu kontrol edip tekrar deneyin.';
        setErrorMsg(msg);
      } finally {
        setBusyKey(null);
      }
    } else {
      setStatusMsg(
        'Ses bu cihaza kaydedildi. Herkeste duyulması için yukarıdan giriş yapıp yayınlayabilirsiniz.',
      );
    }
    onRecordingsChanged(getRecordedKeys(), getCloudKeys());
  };

  const startRecording = async (key: string) => {
    setErrorMsg(null);
    setStatusMsg(null);
    stopSpeaking();
    stopMeter();
    if (activeSessionRef.current) {
      stopActiveRecording();
    }

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia ||
      typeof MediaRecorder === 'undefined'
    ) {
      setErrorMsg(
        'Bu tarayıcı doğrudan mikrofon kaydını desteklemiyor. Dosya Yükle düğmesiyle ses dosyası ekleyebilirsiniz.',
      );
      return;
    }

    try {
      const localStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
        },
      });
      setMicReady(true);

      const localChunks: BlobPart[] = [];
      const mimeType = pickRecorderMimeType();
      // 24 kbps keeps speech crisp while fitting comfortably inside Firestore doc limits
      const recorderOpts: MediaRecorderOptions = mimeType
        ? { mimeType, audioBitsPerSecond: 24000 }
        : { audioBitsPerSecond: 24000 };
      const localRecorder = new MediaRecorder(localStream, recorderOpts);

      localRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          localChunks.push(event.data);
        }
      };

      localRecorder.onstop = async () => {
        localStream.getTracks().forEach((t) => t.stop());
        if (activeSessionRef.current?.recorder === localRecorder) {
          if (activeSessionRef.current.timer !== null) {
            window.clearInterval(activeSessionRef.current.timer);
          }
          activeSessionRef.current = null;
        }
        stopMeter();
        setRecordingKey(null);
        setElapsedSec(0);

        const type = localRecorder.mimeType || 'audio/webm';
        const blob = new Blob(localChunks, { type });

        if (blob.size < 200) {
          setErrorMsg(
            'Kayıt çok kısa veya boş oldu. Kaydet düğmesine basıp cümleyi okuduktan sonra Durdur’a basın.',
          );
          return;
        }

        try {
          await persistClip(key, blob);
        } catch {
          setErrorMsg('Kayıt saklanırken bir sorun oluştu. Lütfen tekrar deneyin.');
        }
      };

      const timer = window.setInterval(() => {
        setElapsedSec((prev) => prev + 1);
      }, 1000);

      activeSessionRef.current = {
        recorder: localRecorder,
        stream: localStream,
        timer,
      };

      try {
        const meterStream = new MediaStream(
          localStream.getAudioTracks().map((t) => t.clone()),
        );
        attachLevelMeter(meterStream);
      } catch {
        // Optional meter
      }

      localRecorder.start(250);
      setRecordingKey(key);
      setElapsedSec(0);
    } catch (err) {
      setMicReady(false);
      setRecordingKey(null);
      setErrorMsg(describeMicError(err));
    }
  };

  const handleUploadFile = async (key: string, file: File | null) => {
    if (!file) return;
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      await persistClip(key, file);
    } catch {
      setErrorMsg('Ses dosyası kaydedilemedi. Lütfen kısa bir MP3, WAV veya M4A dosyası seçin.');
    }
  };

  const handlePublishAllLocal = async () => {
    if (!isAdmin || !user || localOnlyEntries.length === 0) return;
    setErrorMsg(null);
    setStatusMsg(null);
    setSyncingAll(true);
    let okCount = 0;
    try {
      for (const item of localOnlyEntries) {
        await uploadVoiceClipToCloud(item.key, item.blob, user.uid);
        okCount += 1;
      }
      onRecordingsChanged(getRecordedKeys(), getCloudKeys());
      setStatusMsg(`${okCount} kayıt buluta yayınlandı! Artık herkeste duyulacak.`);
    } catch {
      onRecordingsChanged(getRecordedKeys(), getCloudKeys());
      setErrorMsg(
        `${okCount} kayıt yüklendi. Kalanlar için dosya boyutunu veya bağlantıyı kontrol edip tekrar deneyin.`,
      );
    } finally {
      setSyncingAll(false);
    }
  };

  const handleDelete = async (key: string) => {
    setErrorMsg(null);
    setStatusMsg(null);
    setBusyKey(key);
    try {
      if (isAdmin && cloudKeys.includes(key)) {
        await deleteVoiceClipFromCloud(key);
      }
      await deleteRecording(key);
      onRecordingsChanged(getRecordedKeys(), getCloudKeys());
    } catch {
      setErrorMsg('Kayıt silinemedi.');
    } finally {
      setBusyKey(null);
    }
  };

  const handleClearAll = async () => {
    setErrorMsg(null);
    setStatusMsg(null);
    setSyncingAll(true);
    try {
      if (isAdmin) {
        for (const key of cloudKeys) {
          await deleteVoiceClipFromCloud(key);
        }
      }
      await clearAllRecordings();
      onRecordingsChanged([], []);
      setConfirmClearAll(false);
    } catch {
      setErrorMsg('Kayıtlar temizlenirken bir sorun oluştu.');
    } finally {
      setSyncingAll(false);
    }
  };

  const groupEntries = VOICE_SCRIPTS.filter((entry) => entry.group === selectedGroup);
  const recordedSet = new Set(recordedKeys);
  const cloudSet = new Set(cloudKeys);
  const currentGroupIndex = VOICE_GROUPS.indexOf(
    selectedGroup as (typeof VOICE_GROUPS)[number],
  );
  const hasPrevGroup = currentGroupIndex > 0;
  const hasNextGroup = currentGroupIndex >= 0 && currentGroupIndex < VOICE_GROUPS.length - 1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-2 backdrop-blur-xs sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="voice-studio-title"
      onClick={() => {
        stopActiveRecording();
        stopMeter();
        onClose();
      }}
    >
      <div
        className="animate-pop-in flex h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Compact Header with inline microphone test */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-line bg-canvas px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <h2 id="voice-studio-title" className="font-display text-xl font-bold text-ink sm:text-2xl">
              Ses Kayıt Stüdyosu
            </h2>
            <p className="text-xs font-bold text-ink-muted tabular-nums">
              {cloudKeys.length} / {VOICE_SCRIPTS.length} ses herkeste yayında <span aria-hidden="true">·</span> {selectedGroup}: {groupEntries.length} farklı cümle
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void testMicrophonePermission()}
              className="btn-press flex min-h-10 items-center gap-1.5 rounded-xl bg-teal px-3 py-1.5 text-xs font-bold text-white hover:bg-teal-dark cursor-pointer sm:text-sm"
            >
              <Mic className="h-4 w-4" aria-hidden="true" />
              <span>{micReady ? 'Mikrofon Hazır' : 'Mikrofonu Test Et'}</span>
            </button>
            <div
              className="hidden h-2.5 w-16 overflow-hidden rounded-full border border-line bg-surface sm:block"
              title="Mikrofon ses seviyesi"
            >
              <div
                className="h-full rounded-full bg-teal transition-all duration-75"
                style={{ width: `${micLevel}%` }}
              />
            </div>
            <button
              type="button"
              onClick={() => {
                stopActiveRecording();
                stopMeter();
                onClose();
              }}
              aria-label="Kapat"
              className="btn-press flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-ink hover:bg-meadow cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Cloud sync auth bar */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-line bg-teal-soft/65 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-2 text-xs font-bold text-ink sm:text-sm">
            <Cloud className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
            {isAdmin ? (
              <span>Yönetici girişi açık ({user?.email}). Kaydettiğiniz sesler otomatik herkese yayınlanır.</span>
            ) : user ? (
              <span>Bu hesap ({user.email}) sadece yerel kayıt yapabilir. Yayına almak için {ADMIN_EMAIL} ile giriş yapın.</span>
            ) : (
              <span>Seslerin tüm cihazlarda duyulması için yönetici Google hesabıyla giriş yapın.</span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isAdmin && localOnlyEntries.length > 0 && (
              <button
                type="button"
                disabled={syncingAll}
                onClick={() => void handlePublishAllLocal()}
                className="btn-press flex min-h-9 items-center gap-1.5 rounded-xl bg-sun px-3 py-1.5 text-xs font-bold text-white hover:bg-sun-dark disabled:opacity-60 cursor-pointer"
              >
                <CloudUpload className="h-4 w-4" aria-hidden="true" />
                <span>
                  {syncingAll
                    ? 'Yayınlanıyor…'
                    : `Yerel Kayıtları Yayınla (${localOnlyEntries.length})`}
                </span>
              </button>
            )}

            {user ? (
              <button
                type="button"
                onClick={() => void onSignOut()}
                className="btn-press flex min-h-9 items-center gap-1.5 rounded-xl border border-line bg-surface px-3 py-1.5 text-xs font-bold text-ink hover:bg-meadow cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Çıkış Yap</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setErrorMsg(null);
                  void onSignIn().catch(() =>
                    setErrorMsg('Giriş penceresi kapatıldı veya açılamadı. Tekrar deneyin.'),
                  );
                }}
                className="btn-press flex min-h-9 items-center gap-1.5 rounded-xl bg-teal px-3.5 py-1.5 text-xs font-bold text-white hover:bg-teal-dark cursor-pointer"
              >
                <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Google ile Giriş Yap</span>
              </button>
            )}
          </div>
        </div>

        {/* All group tabs wrapped visibly */}
        <div className="shrink-0 border-b border-line bg-surface px-4 py-2 sm:px-6">
          <div className="flex flex-wrap items-center gap-1.5">
            {VOICE_GROUPS.map((group) => {
              const entriesInGroup = VOICE_SCRIPTS.filter((s) => s.group === group);
              const doneInGroup = entriesInGroup.filter((s) => recordedSet.has(s.key)).length;
              const active = selectedGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => setSelectedGroup(group)}
                  className={`min-h-8 whitespace-nowrap rounded-xl px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? 'bg-teal text-white'
                      : doneInGroup === entriesInGroup.length
                        ? 'bg-teal-soft text-teal-dark hover:bg-teal/20'
                        : 'bg-canvas text-ink-muted hover:bg-meadow hover:text-ink'
                  }`}
                >
                  {group} <span className="tabular-nums">({doneInGroup}/{entriesInGroup.length})</span>
                </button>
              );
            })}
          </div>
          {isIframe && !micReady && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Mikrofon izni çıkmazsa uygulamayı yeni sekmede açın veya Dosya Yükle düğmesini kullanın.</span>
            </p>
          )}
        </div>

        {/* Status or error banner */}
        {errorMsg && (
          <div className="mx-4 mt-2.5 flex shrink-0 items-start gap-2 rounded-2xl border border-coral/35 bg-coral-soft px-4 py-2 text-xs font-bold text-coral sm:mx-6 sm:text-sm">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}
        {!errorMsg && statusMsg && (
          <div className="mx-4 mt-2.5 flex shrink-0 items-center gap-2 rounded-2xl border border-teal/35 bg-teal-soft px-4 py-2 text-xs font-bold text-teal-dark sm:mx-6 sm:text-sm">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{statusMsg}</span>
          </div>
        )}

        {/* Scrollable list of ALL sentences in the selected group */}
        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4 sm:px-6">
          {groupEntries.map((entry, idx) => {
            const isRecorded = recordedSet.has(entry.key);
            const isInCloud = cloudSet.has(entry.key);
            const isRecordingThis = recordingKey === entry.key;
            const isBusy = busyKey === entry.key;

            return (
              <div
                key={entry.key}
                className={`rounded-2xl border-2 p-4 transition-colors ${
                  isRecordingThis
                    ? 'border-coral bg-coral-soft/60'
                    : isInCloud
                      ? 'border-teal/50 bg-teal-soft/45'
                      : isRecorded
                        ? 'border-sun/45 bg-sun-soft/40'
                        : 'border-line bg-canvas/55'
                }`}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-sm font-bold text-teal-dark tabular-nums">
                    {idx + 1}.
                  </span>
                  {isInCloud ? (
                    <Cloud className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                  ) : isRecorded ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-sun-dark" aria-hidden="true" />
                  ) : null}
                  <span className="font-display text-sm font-bold text-ink">
                    {entry.label}
                  </span>
                  <span className="text-xs font-semibold text-ink-muted">
                    ·{' '}
                    {isBusy
                      ? 'Buluta yükleniyor…'
                      : isInCloud
                        ? 'Herkeste yayında'
                        : isRecorded
                          ? 'Sadece bu cihazda'
                          : 'Henüz kaydedilmedi'}
                  </span>
                </div>

                <p className="mt-1.5 text-base font-semibold leading-snug text-ink">
                  “{entry.text}”
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {isRecordingThis ? (
                    <button
                      type="button"
                      onClick={stopActiveRecording}
                      className="btn-press flex min-h-10 items-center gap-2 rounded-xl bg-coral px-4 py-2 text-sm font-bold text-white cursor-pointer"
                    >
                      <Square className="h-4 w-4 fill-current" aria-hidden="true" />
                      <span>Kaydı Durdur ({elapsedSec} sn)</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => void startRecording(entry.key)}
                      className="btn-press flex min-h-10 items-center gap-1.5 rounded-xl bg-teal px-4 py-2 text-sm font-bold text-white hover:bg-teal-dark disabled:opacity-60 cursor-pointer"
                    >
                      <Mic className="h-4 w-4" aria-hidden="true" />
                      <span>{isRecorded ? 'Yeniden Kaydet' : 'Kaydet'}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onPlayPreview(entry.text, entry.key)}
                    className="btn-press flex min-h-10 items-center gap-1.5 rounded-xl bg-sun-soft px-3.5 py-2 text-sm font-bold text-sun-dark hover:bg-sun/25 cursor-pointer"
                  >
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    <span>Dinle</span>
                  </button>

                  <label className="btn-press flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-line bg-surface px-3.5 py-2 text-sm font-bold text-ink hover:bg-meadow">
                    <Upload className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                    <span>Dosya Yükle</span>
                    <input
                      type="file"
                      accept="audio/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0] ?? null;
                        void handleUploadFile(entry.key, file);
                        e.currentTarget.value = '';
                      }}
                    />
                  </label>

                  {isRecorded && !isRecordingThis && (
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => void handleDelete(entry.key)}
                      aria-label={`${entry.label} kaydını sil`}
                      className="btn-press flex min-h-10 items-center gap-1 rounded-xl border border-coral/35 bg-surface px-3 py-2 text-sm font-bold text-coral hover:bg-coral-soft disabled:opacity-60 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      <span>Sil</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer with Önceki/Sonraki group navigation */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-line bg-canvas px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => hasPrevGroup && setSelectedGroup(VOICE_GROUPS[currentGroupIndex - 1])}
              disabled={!hasPrevGroup}
              className="btn-press min-h-10 rounded-xl border border-line bg-surface px-3.5 py-2 text-sm font-bold text-ink hover:bg-meadow disabled:opacity-40 cursor-pointer disabled:cursor-default"
            >
              Önceki Bölüm
            </button>
            <button
              type="button"
              onClick={() => hasNextGroup && setSelectedGroup(VOICE_GROUPS[currentGroupIndex + 1])}
              disabled={!hasNextGroup}
              className="btn-press min-h-10 rounded-xl border border-teal/40 bg-teal-soft px-3.5 py-2 text-sm font-bold text-teal-dark hover:bg-teal/20 disabled:opacity-40 cursor-pointer disabled:cursor-default"
            >
              Sonraki Bölüm
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {recordedKeys.length > 0 &&
              (confirmClearAll ? (
                <>
                  <button
                    type="button"
                    disabled={syncingAll}
                    onClick={() => void handleClearAll()}
                    className="min-h-10 rounded-xl bg-coral px-3 py-1.5 text-sm font-bold text-white cursor-pointer"
                  >
                    Evet, Hepsini Sil
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClearAll(false)}
                    className="min-h-10 rounded-xl border border-line bg-surface px-3 py-1.5 text-sm font-bold text-ink cursor-pointer"
                  >
                    Vazgeç
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmClearAll(true)}
                  className="btn-press flex min-h-10 items-center gap-1.5 rounded-xl border border-coral/35 bg-coral-soft px-3 py-1.5 text-sm font-bold text-coral hover:bg-coral/15 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  <span>Temizle</span>
                </button>
              ))}

            <button
              type="button"
              onClick={() => {
                stopActiveRecording();
                stopMeter();
                onClose();
              }}
              className="btn-press flex min-h-10 items-center rounded-xl bg-teal px-5 py-2 font-display text-base font-bold text-white hover:bg-teal-dark cursor-pointer"
            >
              Tamam
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
