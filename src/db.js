const DB_NAME = "smart-delta-db";
const STORE = "cache";
const VERSION = 1;

function openDB() {
  if (typeof window === "undefined") {
    return Promise.resolve(null);
  }

  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, VERSION);

    req.onupgradeneeded = () => {
      req.result.createObjectStore(STORE);
    };

    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function readCache(key, cacheTime) {
  const db = await openDB();
  if (!db) return null;

  return new Promise(resolve => {
    const tx = db.transaction(STORE, "readonly");
    const store = tx.objectStore(STORE);
    const req = store.get(key);

    req.onsuccess = () => {
      const entry = req.result;
      if (!entry) return resolve(null);
      if (cacheTime && Date.now() - entry.time > cacheTime)
        return resolve(null);
      resolve(entry.data);
    };
  });
}

export async function writeCache(key, data) {
  const db = await openDB();
  if (!db) return;

  const tx = db.transaction(STORE, "readwrite");
  tx.objectStore(STORE).put({ data, time: Date.now() }, key);
}
