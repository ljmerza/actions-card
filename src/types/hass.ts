import { Connection } from "home-assistant-js-websocket";

export interface HomeAssistant {
  connection: Connection;
  callWS<T>(msg: { type: string; [key: string]: unknown }): Promise<T>;
  callService(
    domain: string,
    service: string,
    serviceData?: Record<string, unknown>,
    target?: HassServiceTarget
  ): Promise<void>;
  formatEntityState(stateObj: HassEntity): string;
  localize(key: string, ...args: unknown[]): string;
  states: { [entity_id: string]: HassEntity };
  config: HassConfig;
  themes: Record<string, unknown>;
  selectedTheme: Record<string, unknown> | null;
  panels: Record<string, unknown>;
  panelUrl: string;
  language: string;
  locale: Record<string, unknown>;
  resources: Record<string, unknown>;
  user?: HassUser;
}

export interface HassConfig {
  latitude: number;
  longitude: number;
  elevation: number;
  unit_system: {
    length: string;
    mass: string;
    temperature: string;
    volume: string;
  };
  location_name: string;
  time_zone: string;
  components: string[];
  config_dir: string;
  allowlist_external_dirs: string[];
  allowlist_external_urls: string[];
  version: string;
  config_source: string;
  safe_mode: boolean;
  state: string;
  external_url: string | null;
  internal_url: string | null;
  currency: string;
}

export interface HassUser {
  id: string;
  name: string;
  is_owner: boolean;
  is_admin: boolean;
  credentials: Array<{ auth_provider_type: string; auth_provider_id: string }>;
  mfa_modules: Array<{ id: string; name: string; enabled: boolean }>;
}

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
  last_changed: string;
  last_updated: string;
  context: {
    id: string;
    parent_id: string | null;
    user_id: string | null;
  };
}

export interface HassServiceTarget {
  entity_id?: string | string[];
  device_id?: string | string[];
  area_id?: string | string[];
  floor_id?: string | string[];
  label_id?: string | string[];
}

export interface LovelaceCardConfig {
  type: string;
  [key: string]: unknown;
}

export interface LovelaceCard extends HTMLElement {
  hass?: HomeAssistant;
  setConfig(config: LovelaceCardConfig): void;
  getCardSize?(): number | Promise<number>;
}

export interface LovelaceCardEditor extends HTMLElement {
  hass?: HomeAssistant;
  setConfig(config: LovelaceCardConfig): void;
}
