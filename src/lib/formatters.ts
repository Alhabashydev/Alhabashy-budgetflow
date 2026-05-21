export const formatPercentage = (value: number): string => {
  const safe = Number.isFinite(value) ? value : 0;
  return `${Math.round(safe)}%`;
};

export const clamp = (value: number, min: number, max: number): number => Math.min(Math.max(value, min), max);

export const generateId = (): string => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

export const normalizeText = (value: string): string => value.trim().toLowerCase();
