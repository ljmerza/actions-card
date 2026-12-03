import { LovelaceCardConfig } from "./hass";

export interface ActionsCardConfig extends LovelaceCardConfig {
  type: "custom:actions-card";
  title?: string;
  services: string[] | ServiceConfig[];
  auto_select_single?: boolean;
  history?: HistoryConfig;
  layout?: LayoutConfig;
  defaults?: DefaultsConfig;
  confirmations?: ConfirmationsConfig;
  undo?: UndoConfig;
  cache_schemas?: boolean;
  favorites?: FavoritesConfig;
}

export interface ServiceConfig {
  service: string;
  icon?: string;
  color?: string;
  label?: string;
}

export interface HistoryConfig {
  enabled?: boolean;
  max_items?: number;
  show_timestamp?: boolean;
}

export interface LayoutConfig {
  mode?: "dropdown" | "buttons" | "compact";
  compact?: boolean;
  show_service_description?: boolean;
  columns?: number;
}

export interface DefaultsConfig {
  [service: string]: Record<string, unknown>;
}

export interface ConfirmationsConfig {
  [service: string]: boolean | string;
}

export interface UndoConfig {
  enabled?: boolean;
  timeout?: number;
}

export interface FavoritesConfig {
  enabled?: boolean;
  show_in_toolbar?: boolean;
  actions?: QuickAction[];
}

export interface QuickAction {
  id?: string;
  name: string;
  service: string;
  icon?: string;
  color?: string;
  data?: Record<string, unknown>;
  target?: {
    entity_id?: string | string[];
    device_id?: string | string[];
    area_id?: string | string[];
  };
}

export const DEFAULT_CONFIG: Partial<ActionsCardConfig> = {
  services: [],
  auto_select_single: true,
  cache_schemas: true,
  history: {
    enabled: true,
    max_items: 20,
    show_timestamp: true,
  },
  layout: {
    mode: "dropdown",
    compact: false,
    show_service_description: true,
    columns: 2,
  },
  undo: {
    enabled: true,
    timeout: 10000,
  },
  favorites: {
    enabled: true,
    show_in_toolbar: true,
    actions: [],
  },
};

// Helper functions
export function normalizeServiceConfig(
  service: string | ServiceConfig
): ServiceConfig {
  if (typeof service === "string") {
    return { service };
  }
  return service;
}

export function getServiceString(service: string | ServiceConfig): string {
  return typeof service === "string" ? service : service.service;
}

export function getServiceConfigs(
  services: string[] | ServiceConfig[]
): ServiceConfig[] {
  return services.map(normalizeServiceConfig);
}
