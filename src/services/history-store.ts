import { HassServiceTarget } from "../types/hass";

const STORAGE_KEY = "actions-card-history";
const MAX_HISTORY_ITEMS = 50;

export interface HistoryEntry {
  id: string;
  service: string;
  data: Record<string, unknown>;
  target: HassServiceTarget;
  timestamp: number;
}

export interface NewHistoryEntry {
  service: string;
  data: Record<string, unknown>;
  target: HassServiceTarget;
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function getHistory(): HistoryEntry[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored) as HistoryEntry[];
  } catch {
    console.warn("Failed to load history from localStorage");
    return [];
  }
}

export function saveHistoryEntry(entry: NewHistoryEntry): HistoryEntry {
  const history = getHistory();

  const newEntry: HistoryEntry = {
    id: generateId(),
    service: entry.service,
    data: entry.data,
    target: entry.target,
    timestamp: Date.now(),
  };

  // Remove duplicate entries for the same service+data combination
  const filtered = history.filter(
    (h) =>
      !(
        h.service === entry.service &&
        JSON.stringify(h.data) === JSON.stringify(entry.data) &&
        JSON.stringify(h.target) === JSON.stringify(entry.target)
      )
  );

  // Add new entry at the beginning and limit size
  const updated = [newEntry, ...filtered].slice(0, MAX_HISTORY_ITEMS);

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    console.warn("Failed to save history to localStorage");
  }

  return newEntry;
}

export function removeHistoryEntry(id: string): void {
  const history = getHistory();
  const updated = history.filter((h) => h.id !== id);

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    console.warn("Failed to update history in localStorage");
  }
}

export function clearHistory(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    console.warn("Failed to clear history from localStorage");
  }
}
