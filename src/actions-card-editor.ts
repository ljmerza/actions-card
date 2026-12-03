import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { HomeAssistant } from "./types/hass";
import { ActionsCardConfig } from "./types/config";
import { HassServices } from "./types/service";
import { getServices } from "./services/service-api";

interface ServiceOption {
  value: string;
  label: string;
}

@customElement("actions-card-editor")
export class ActionsCardEditor extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;

  @state() private _config!: ActionsCardConfig;
  @state() private _services: HassServices = {};
  @state() private _serviceOptions: ServiceOption[] = [];
  @state() private _loading = true;

  public async setConfig(config: ActionsCardConfig): Promise<void> {
    this._config = config;
    await this._loadServices();
  }

  private async _loadServices(): Promise<void> {
    if (!this.hass) return;

    try {
      this._services = await getServices(this.hass);
      this._serviceOptions = this._buildServiceOptions();
      this._loading = false;
    } catch (err) {
      console.error("Failed to load services:", err);
      this._loading = false;
    }
  }

  private _buildServiceOptions(): ServiceOption[] {
    const options: ServiceOption[] = [];
    for (const domain of Object.keys(this._services).sort()) {
      for (const service of Object.keys(this._services[domain]).sort()) {
        const fullName = `${domain}.${service}`;
        const schema = this._services[domain][service];
        const label = schema.name ? `${fullName} (${schema.name})` : fullName;
        options.push({ value: fullName, label });
      }
    }
    return options;
  }

  protected render(): TemplateResult {
    if (!this._config || this._loading) {
      return html`<div>Loading...</div>`;
    }

    return html`
      <div class="card-config">
        <ha-textfield
          .label=${"Title (optional)"}
          .value=${this._config.title || ""}
          .configValue=${"title"}
          @input=${this._valueChanged}
        ></ha-textfield>

        <div class="services-section">
          <label>Services</label>
          ${this._renderServicesList()}
          <mwc-button @click=${this._addService}>Add Service</mwc-button>
        </div>

        <ha-formfield .label=${"Auto-select when only one service"}>
          <ha-switch
            .checked=${this._config.auto_select_single !== false}
            @change=${(e: Event) =>
              this._updateConfig({
                ...this._config,
                auto_select_single: (e.target as HTMLInputElement).checked,
              })}
          ></ha-switch>
        </ha-formfield>

        <ha-expansion-panel .header=${"History Settings"} outlined>
          <div class="expansion-content">
            <ha-formfield .label=${"Enable history"}>
              <ha-switch
                .checked=${this._config.history?.enabled !== false}
                @change=${(e: Event) =>
                  this._updateHistoryConfig(
                    "enabled",
                    (e.target as HTMLInputElement).checked
                  )}
              ></ha-switch>
            </ha-formfield>

            <ha-textfield
              type="number"
              .label=${"Max history items"}
              .value=${String(this._config.history?.max_items || 20)}
              @input=${(e: Event) =>
                this._updateHistoryConfig(
                  "max_items",
                  parseInt((e.target as HTMLInputElement).value, 10)
                )}
            ></ha-textfield>

            <ha-formfield .label=${"Show timestamps"}>
              <ha-switch
                .checked=${this._config.history?.show_timestamp !== false}
                @change=${(e: Event) =>
                  this._updateHistoryConfig(
                    "show_timestamp",
                    (e.target as HTMLInputElement).checked
                  )}
              ></ha-switch>
            </ha-formfield>
          </div>
        </ha-expansion-panel>

        <ha-expansion-panel .header=${"Layout Settings"} outlined>
          <div class="expansion-content">
            <ha-formfield .label=${"Compact mode"}>
              <ha-switch
                .checked=${this._config.layout?.compact === true}
                @change=${(e: Event) =>
                  this._updateLayoutConfig(
                    "compact",
                    (e.target as HTMLInputElement).checked
                  )}
              ></ha-switch>
            </ha-formfield>

            <ha-formfield .label=${"Show service descriptions"}>
              <ha-switch
                .checked=${this._config.layout?.show_service_description !== false}
                @change=${(e: Event) =>
                  this._updateLayoutConfig(
                    "show_service_description",
                    (e.target as HTMLInputElement).checked
                  )}
              ></ha-switch>
            </ha-formfield>
          </div>
        </ha-expansion-panel>
      </div>
    `;
  }

  private _renderServicesList(): TemplateResult {
    const services = this._config.services || [];

    return html`
      <div class="services-list">
        ${services.map(
          (service, index) => html`
            <div class="service-item">
              <ha-combo-box
                .hass=${this.hass}
                .value=${service}
                .items=${this._serviceOptions}
                item-value-path="value"
                item-label-path="label"
                allow-custom-value
                .label=${"Service (e.g., light.turn_on)"}
                @value-changed=${(e: CustomEvent) =>
                  this._updateService(index, e.detail.value || "")}
              ></ha-combo-box>
              <mwc-icon-button @click=${() => this._removeService(index)}>
                <ha-icon icon="mdi:delete"></ha-icon>
              </mwc-icon-button>
            </div>
          `
        )}
      </div>
    `;
  }

  private _valueChanged(e: Event): void {
    const target = e.target as HTMLInputElement & { configValue: string };
    if (!target.configValue) return;

    this._updateConfig({
      ...this._config,
      [target.configValue]: target.value || undefined,
    });
  }

  private _addService(): void {
    const services = [...(this._config.services || []), ""] as string[];
    this._updateConfig({ ...this._config, services });
  }

  private _updateService(index: number, value: string): void {
    const services = [...(this._config.services || [])] as string[];
    services[index] = value;
    this._updateConfig({ ...this._config, services });
  }

  private _removeService(index: number): void {
    const services = [...(this._config.services || [])] as string[];
    services.splice(index, 1);
    this._updateConfig({ ...this._config, services });
  }

  private _updateHistoryConfig(key: string, value: unknown): void {
    this._updateConfig({
      ...this._config,
      history: {
        ...this._config.history,
        [key]: value,
      },
    });
  }

  private _updateLayoutConfig(key: string, value: unknown): void {
    this._updateConfig({
      ...this._config,
      layout: {
        ...this._config.layout,
        [key]: value,
      },
    });
  }

  private _updateConfig(config: ActionsCardConfig): void {
    this._config = config;
    const event = new CustomEvent("config-changed", {
      detail: { config },
      bubbles: true,
      composed: true,
    });
    this.dispatchEvent(event);
  }

  static styles = css`
    .card-config {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .services-section {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .services-section label {
      font-weight: 500;
    }
    .services-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .service-item {
      display: flex;
      gap: 8px;
      align-items: center;
    }
    .service-item ha-textfield,
    .service-item ha-combo-box {
      flex: 1;
    }
    .expansion-content {
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    ha-expansion-panel {
      margin-top: 8px;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "actions-card-editor": ActionsCardEditor;
  }
}
