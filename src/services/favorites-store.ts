import { QuickAction } from "../types/config";

const STORAGE_KEY = "actions-card-favorites";

function generateId(): string {
  return `fav-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function getFavorites(): QuickAction[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored) as QuickAction[];
  } catch {
    console.warn("Failed to load favorites from localStorage");
    return [];
  }
}

export function saveFavorite(action: Omit<QuickAction, "id">): QuickAction {
  const favorites = getFavorites();

  const newFavorite: QuickAction = {
    id: generateId(),
    ...action,
  };

  const updated = [...favorites, newFavorite];

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    console.warn("Failed to save favorite to localStorage");
  }

  return newFavorite;
}

export function updateFavorite(id: string, updates: Partial<QuickAction>): void {
  const favorites = getFavorites();
  const index = favorites.findIndex((f) => f.id === id);

  if (index === -1) return;

  favorites[index] = { ...favorites[index], ...updates };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  } catch {
    console.warn("Failed to update favorite in localStorage");
  }
}

export function deleteFavorite(id: string): void {
  const favorites = getFavorites();
  const updated = favorites.filter((f) => f.id !== id);

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    console.warn("Failed to delete favorite from localStorage");
  }
}

export function reorderFavorites(fromIndex: number, toIndex: number): void {
  const favorites = getFavorites();
  const [removed] = favorites.splice(fromIndex, 1);
  favorites.splice(toIndex, 0, removed);

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  } catch {
    console.warn("Failed to reorder favorites in localStorage");
  }
}

export function clearFavorites(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    console.warn("Failed to clear favorites from localStorage");
  }
}

export function isFavorite(
  service: string,
  data: Record<string, unknown>,
  target: Record<string, unknown> | unknown
): boolean {
  const favorites = getFavorites();
  return favorites.some(
    (f) =>
      f.service === service &&
      JSON.stringify(f.data) === JSON.stringify(data) &&
      JSON.stringify(f.target) === JSON.stringify(target)
  );
}
