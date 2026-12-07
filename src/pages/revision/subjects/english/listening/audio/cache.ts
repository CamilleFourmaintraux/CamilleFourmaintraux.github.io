/**
 * Audios of the neural voices, kept in IndexedDB so that a text is asked
 * to the backend once per browser. Each entry stores when it was last
 * played; past MAX_CLIPS the oldest ones are dropped. Every failure is
 * silent: without IndexedDB (private window, old browser) audios are just
 * asked again.
 */
const DB_NAME = "english-audio";
const STORE = "clips";
const MAX_CLIPS = 400;

type Clip = { key: string; blob: Blob; usedAt: number };

let opening: Promise<IDBDatabase | null> | null = null;

function open(): Promise<IDBDatabase | null> {
  if (opening) return opening;
  opening = new Promise((resolve) => {
    if (typeof indexedDB === "undefined") return resolve(null);
    try {
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = () => {
        const store = request.result.createObjectStore(STORE, {
          keyPath: "key",
        });
        store.createIndex("usedAt", "usedAt");
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
      request.onblocked = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
  return opening;
}

function run<T>(
  mode: IDBTransactionMode,
  work: (store: IDBObjectStore) => IDBRequest<T> | void,
): Promise<T | undefined> {
  return open().then(
    (db) =>
      new Promise((resolve) => {
        if (!db) return resolve(undefined);
        try {
          const transaction = db.transaction(STORE, mode);
          const request = work(transaction.objectStore(STORE));
          transaction.oncomplete = () => resolve(request?.result);
          transaction.onerror = () => resolve(undefined);
          transaction.onabort = () => resolve(undefined);
        } catch {
          resolve(undefined);
        }
      }),
  );
}

export async function readClip(key: string): Promise<Blob | undefined> {
  const clip = await run<Clip | undefined>("readonly", (store) =>
    store.get(key),
  );
  if (!clip) return undefined;
  // Marks it as recently played, without waiting.
  void run("readwrite", (store) => store.put({ ...clip, usedAt: Date.now() }));
  return clip.blob;
}

export async function storeClip(key: string, blob: Blob) {
  await run("readwrite", (store) =>
    store.put({ key, blob, usedAt: Date.now() } satisfies Clip),
  );
  const count = await run<number>("readonly", (store) => store.count());
  if (count === undefined || count <= MAX_CLIPS) return;
  await run("readwrite", (store) => {
    let extra = count - MAX_CLIPS;
    const cursor = store.index("usedAt").openCursor();
    cursor.onsuccess = () => {
      const current = cursor.result;
      if (!current || extra <= 0) return;
      current.delete();
      extra--;
      current.continue();
    };
  });
}

/** Number of stored audios, for the voice lab. */
export const clipCount = () =>
  run<number>("readonly", (store) => store.count()).then((n) => n ?? 0);

export const clearClips = () => run("readwrite", (store) => store.clear());
