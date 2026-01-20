export interface SmartDeltaOptions {
  key: string;
  cacheTime?: number;
}

export interface SmartDeltaHandlers<T> {
  onUpdate?: (item: T) => void;
  onRemove?: (id: string) => void;
}

export interface SmartDeltaTracker<T> {
  apply: (
    data: T | T[],
    handlers: SmartDeltaHandlers<T>
  ) => Promise<void>;
}

export function useSmartDelta<T = any>(
  options: SmartDeltaOptions
): SmartDeltaTracker<T>;
