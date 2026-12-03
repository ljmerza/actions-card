import { HassServices } from "../types/service";

const CACHE_KEY = "actions-card-services-cache";
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

interface CacheEntry {
  data: HassServices;
  timestamp: number;
}

export function getCachedServices(): HassServices | null {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) return null;

    const entry: CacheEntry = JSON.parse(cached);
    const now = Date.now();

    // Check if cache is still valid
    if (now - entry.timestamp > CACHE_DURATION) {
      localStorage.removeItem(CACHE_KEY);
      return null;
    }

    return entry.data;
  } catch {
    return null;
  }
}

export function setCachedServices(services: HassServices): void {
  try {
    const entry: CacheEntry = {
      data: services,
      timestamp: Date.now(),
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(entry));
  } catch (err) {
    console.warn("Failed to cache services:", err);
  }
}

export function clearServicesCache(): void {
  try {
    localStorage.removeItem(CACHE_KEY);
  } catch {
    console.warn("Failed to clear services cache");
  }
}
