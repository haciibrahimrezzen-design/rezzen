import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import { setMemoryRecording, deleteMemoryRecording } from './voiceStore';

const COLLECTION = 'voiceClips';
const MAX_BASE64_LENGTH = 700_000;
const MIN_BASE64_LENGTH = 100;

export function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(reader.error ?? new Error('Dosya okunamadı.'));
    reader.readAsDataURL(blob);
  });
}

export function base64ToBlob(base64: string, mimeType: string): Blob {
  const binary = window.atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType || 'audio/webm' });
}

function normalizeMimeType(raw: string): string {
  const trimmed = (raw || '').trim();
  if (trimmed.startsWith('audio/') && trimmed.length >= 6 && trimmed.length <= 80) {
    return trimmed;
  }
  return 'audio/webm';
}

export async function loadPublishedCloudVoices(): Promise<string[]> {
  const path = COLLECTION;
  try {
    const q = query(
      collection(db, COLLECTION),
      where('isPublished', '==', true),
      limit(120),
    );
    const snapshot = await getDocs(q);
    const loadedKeys: string[] = [];

    snapshot.forEach((docSnap) => {
      const data = docSnap.data() as {
        clipKey?: string;
        mimeType?: string;
        audioBase64?: string;
      };
      const key = typeof data.clipKey === 'string' ? data.clipKey : docSnap.id;
      if (typeof data.audioBase64 === 'string' && data.audioBase64.length >= MIN_BASE64_LENGTH) {
        const blob = base64ToBlob(data.audioBase64, normalizeMimeType(data.mimeType ?? 'audio/webm'));
        setMemoryRecording(key, blob);
        loadedKeys.push(key);
      }
    });

    return loadedKeys;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function uploadVoiceClipToCloud(
  clipKey: string,
  blob: Blob,
  uid: string,
): Promise<void> {
  const mimeType = normalizeMimeType(blob.type);
  const audioBase64 = await blobToBase64(blob);

  if (audioBase64.length < MIN_BASE64_LENGTH) {
    throw new Error('Ses kaydı çok kısa. Lütfen biraz daha uzun kaydedin.');
  }
  if (audioBase64.length > MAX_BASE64_LENGTH) {
    throw new Error(
      'Ses dosyası bulut sınırı için çok büyük (yaklaşık 500 KB üzeri). Lütfen daha kısa veya sıkıştırılmış bir ses yükleyin.',
    );
  }

  const ref = doc(db, COLLECTION, clipKey);
  const path = `${COLLECTION}/${clipKey}`;

  let exists = false;
  try {
    const snap = await getDoc(ref);
    exists = snap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }

  try {
    if (exists) {
      await updateDoc(ref, {
        mimeType,
        audioBase64,
        isPublished: true,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        clipKey,
        mimeType,
        audioBase64,
        isPublished: true,
        ownerId: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    setMemoryRecording(clipKey, blob);
  } catch (error) {
    handleFirestoreError(error, exists ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteVoiceClipFromCloud(clipKey: string): Promise<void> {
  const ref = doc(db, COLLECTION, clipKey);
  const path = `${COLLECTION}/${clipKey}`;
  try {
    await deleteDoc(ref);
    deleteMemoryRecording(clipKey);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
