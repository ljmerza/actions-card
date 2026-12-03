import { HomeAssistant, HassServiceTarget, HassEntity } from "../types/hass";

export interface UndoAction {
  domain: string;
  service: string;
  data: Record<string, unknown>;
  target?: HassServiceTarget;
  timestamp: number;
  previousStates: Record<string, HassEntity>;
}

const UNDO_STORAGE_KEY = "actions-card-undo";

export class UndoManager {
  private lastAction: UndoAction | null = null;
  private undoTimeout: number | null = null;

  public recordAction(
    hass: HomeAssistant,
    domain: string,
    service: string,
    data: Record<string, unknown>,
    target?: HassServiceTarget
  ): void {
    // Capture previous states before action
    const previousStates = this.captureStates(hass, target);

    this.lastAction = {
      domain,
      service,
      data,
      target,
      timestamp: Date.now(),
      previousStates,
    };

    // Persist to localStorage
    try {
      localStorage.setItem(UNDO_STORAGE_KEY, JSON.stringify(this.lastAction));
    } catch {
      console.warn("Failed to persist undo state");
    }
  }

  public canUndo(): boolean {
    return this.lastAction !== null;
  }

  public async undo(hass: HomeAssistant): Promise<void> {
    if (!this.lastAction) return;

    const { domain, service, target, previousStates } = this.lastAction;

    // Try to reverse the action
    try {
      if (["toggle", "turn_on", "turn_off"].includes(service)) {
        // Put every targeted entity back the way it was before the action
        await this.restoreStates(hass, previousStates, true);
      } else if (this.isReversible(domain, service)) {
        const reverseService = this.getReverseService(service);

        if (reverseService && target) {
          await hass.callService(domain, reverseService, {}, target);
        }
      } else {
        // For other actions, try to restore previous states
        await this.restoreStates(hass, previousStates);
      }

      this.clearUndo();
    } catch (err) {
      console.error("Failed to undo action:", err);
      throw err;
    }
  }

  public clearUndo(): void {
    this.lastAction = null;
    try {
      localStorage.removeItem(UNDO_STORAGE_KEY);
    } catch {
      console.warn("Failed to clear undo state");
    }
  }

  public getLastAction(): UndoAction | null {
    return this.lastAction;
  }

  public loadFromStorage(): void {
    try {
      const stored = localStorage.getItem(UNDO_STORAGE_KEY);
      if (stored) {
        this.lastAction = JSON.parse(stored);
      }
    } catch {
      console.warn("Failed to load undo state from storage");
    }
  }

  private captureStates(
    hass: HomeAssistant,
    target?: HassServiceTarget
  ): Record<string, HassEntity> {
    const states: Record<string, HassEntity> = {};

    if (!target) return states;

    const entityIds = this.getEntityIds(target);
    for (const entityId of entityIds) {
      const state = hass.states[entityId];
      if (state) {
        states[entityId] = { ...state };
      }
    }

    return states;
  }

  private getEntityIds(target: HassServiceTarget): string[] {
    const entityIds: string[] = [];

    if (target.entity_id) {
      if (Array.isArray(target.entity_id)) {
        entityIds.push(...target.entity_id);
      } else {
        entityIds.push(target.entity_id);
      }
    }

    return entityIds;
  }

  private isReversible(domain: string, service: string): boolean {
    const reversible = ["toggle", "turn_on", "turn_off", "open", "close"];
    return reversible.includes(service);
  }

  private getReverseService(service: string): string | null {
    if (service === "open") return "close";
    if (service === "close") return "open";
    return null;
  }

  // Data for turn_on that brings a light back to how it looked. Only one color attribute is sent
  // (HA rejects mixing them) and color temperature is in Kelvin (HA dropped mireds in 2026.3).
  private getRestoreData(domain: string, state: HassEntity): Record<string, unknown> {
    const data: Record<string, unknown> = {};
    if (domain !== "light") return data;

    const attrs = state.attributes;
    if (typeof attrs.brightness === "number") {
      data.brightness = attrs.brightness;
    }

    const colorAttr: Record<string, string> = {
      color_temp: "color_temp_kelvin",
      hs: "hs_color",
      rgb: "rgb_color",
      rgbw: "rgbw_color",
      rgbww: "rgbww_color",
      xy: "xy_color",
    };
    const key = colorAttr[attrs.color_mode as string];
    if (key && attrs[key] != null) {
      data[key] = attrs[key];
    }

    return data;
  }

  private async restoreStates(
    hass: HomeAssistant,
    previousStates: Record<string, HassEntity>,
    throwOnFailure = false
  ): Promise<void> {
    let firstError: unknown = null;

    // Try to restore each entity to its previous state
    for (const [entityId, state] of Object.entries(previousStates)) {
      const domain = entityId.split(".")[0];

      try {
        if (state.state === "on") {
          await hass.callService(
            domain,
            "turn_on",
            this.getRestoreData(domain, state),
            { entity_id: entityId }
          );
        } else if (state.state === "off") {
          await hass.callService(domain, "turn_off", {}, { entity_id: entityId });
        }
      } catch (err) {
        console.warn(`Failed to restore state for ${entityId}:`, err);
        firstError ??= err;
      }
    }

    if (throwOnFailure && firstError) throw firstError;
  }
}

export const undoManager = new UndoManager();
