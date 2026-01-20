import { readCache, writeCache } from "./db";
import { diffById, getItemId } from "./utils";

export function createTracker({ key, cacheTime }) {
  return {
    async apply(newData, handlers = {}) {
      const list = Array.isArray(newData) ? newData : [newData];
      const oldData = (await readCache(key, cacheTime)) || [];

      // First load
      if (!oldData.length) {
        list.forEach(item => handlers.onUpdate?.(item));
        await writeCache(key, list);
        return;
      }

      const { added, updated, removed } =
        diffById(oldData, list, getItemId);

      added.forEach(item => handlers.onUpdate?.(item));
      updated.forEach(item => handlers.onUpdate?.(item));
      removed.forEach(id => handlers.onRemove?.(id));

      await writeCache(key, list);
    }
  };
}
