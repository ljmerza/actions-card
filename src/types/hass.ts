import type {
  HassEntities,
  HassEntity,
  HassConfig,
  Auth,
  Connection,
  HassServices,
} from 'home-assistant-js-websocket';
import type { LovelaceCardConfig } from './lovelace';

export type { LovelaceCardConfig, HassEntity };

/** Subset of HA's `hass` object that cards rely on. Extend as needed; not a promised HA API. */
export interface HomeAssistant {
  auth: Auth;
  connection: Connection;
  states: HassEntities;
  services: HassServices;
  config: HassConfig;
  language: string;
  themes: { darkMode?: boolean } & Record<string, unknown>;
  callService(
    domain: string,
    service: string,
    data?: Record<string, unknown>,
    target?: Record<string, unknown>,
  ): Promise<unknown>;
  callWS<T>(msg: { type: string } & Record<string, unknown>): Promise<T>;
  formatEntityState?(stateObj: unknown, state?: string): string;
  formatEntityName?(stateObj: unknown, ...args: unknown[]): string;
  localize(key: string, ...args: unknown[]): string;
}

// A type alias (not an interface) so it stays assignable to callService's Record target.
export type HassServiceTarget = {
  entity_id?: string | string[];
  device_id?: string | string[];
  area_id?: string | string[];
  floor_id?: string | string[];
  label_id?: string | string[];
};
