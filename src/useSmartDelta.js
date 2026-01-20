import { createTracker } from "./tracker";

export function useSmartDelta({ key, cacheTime }) {
  if (!key) {
    throw new Error("useSmartDelta: `key` is required");
  }

  return createTracker({
    key: `smart-delta::${key}`,
    cacheTime
  });
}
