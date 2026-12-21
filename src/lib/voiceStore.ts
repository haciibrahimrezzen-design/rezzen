// IndexedDB storage + in-memory URL/blob cache for both local and cloud-synced voice clips.

const DB_NAME = 'izci-pati-voices-db';
const DB_VERSION = 1;
const STORE_NAME = 'recordings';

const urlCache = new Map<string, string>();
const localBlobCache = new Map<string, Blob>();
const cloudKeySet = new Set<string>();
let initialized = false;
let initPromise: Promise<string[]> | null = null;

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('Failed to open voice database'));
  });
}

export async function initVoiceStore(): Promise<string[]> {
  if (initialized) return Array.from(urlCache.keys());
  if (initPromise) return initPromise;

  initPromise = (async () => {
    try {
      const db = await openDb();
      const keys = await new Promise<string[]>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const keyReq = store.getAllKeys();
        const valReq = store.getAll();

        tx.oncomplete = () => {
          const allKeys = keyReq.result as string[];
          const allVals = valReq.result as Blob[];
          allKeys.forEach((k, i) => {
            const blob = allVals[i];
            if (blob instanceof Blob) {
              localBlobCache.set(k, blob);
              if (!urlCache.has(k)) {
                urlCache.set(k, URL.createObjectURL(blob));
              }
            }
          });
          resolve(Array.from(urlCache.keys()));
        };
        tx.onerror = () => reject(tx.error);
      });
      db.close();
      initialized = true;
      return keys;
    } catch {
      initialized = true;
      return [];
    }
  })();

  return initPromise;
}

export function getRecordedKeys(): string[] {
  return Array.from(urlCache.keys());
}

export function getCloudKeys(): string[] {
  return Array.from(cloudKeySet);
}

export function getLocalOnlyEntries(): { key: string; blob: Blob }[] {
  const result: { key: string; blob: Blob }[] = [];
  localBlobCache.forEach((blob, key) => {
    if (!cloudKeySet.has(key)) {
      result.push({ key, blob });
    }
  });
  return result;
}

export function getRecordingUrl(key: string): string | null {
  return urlCache.get(key) ?? null;
}

export function hasRecording(key: string): boolean {
  return urlCache.has(key);
}

export function setMemoryRecording(key: string, blob: Blob, fromCloud = true): void {
  const previousUrl = urlCache.get(key);
  if (previousUrl) {
    URL.revokeObjectURL(previousUrl);
  }
  urlCache.set(key, URL.createObjectURL(blob));
  if (fromCloud) {
    cloudKeySet.add(key);
  }
}

export function deleteMemoryRecording(key: string): void {
  cloudKeySet.delete(key);
  if (!localBlobCache.has(key)) {
    const existing = urlCache.get(key);
    if (existing) {
      URL.revokeObjectURL(existing);
      urlCache.delete(key);
    }
  }
}

export async function saveRecording(key: string, blob: Blob): Promise<void> {
  const previousUrl = urlCache.get(key);
  if (previousUrl) {
    URL.revokeObjectURL(previousUrl);
  }
  const objectUrl = URL.createObjectURL(blob);
  urlCache.set(key, objectUrl);
  localBlobCache.set(key, blob);

  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(blob, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

export async function deleteRecording(key: string): Promise<void> {
  localBlobCache.delete(key);
  const existing = urlCache.get(key);
  if (existing) {
    URL.revokeObjectURL(existing);
    urlCache.delete(key);
  }

  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

export async function clearAllRecordings(): Promise<void> {
  urlCache.forEach((url) => URL.revokeObjectURL(url));
  urlCache.clear();
  localBlobCache.clear();

  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}
