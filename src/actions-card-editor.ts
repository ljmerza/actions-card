import { LitElement, html, css, PropertyValues, TemplateResult } from 'lit';
import { property, state } from 'lit/decorators.js';
import type { HomeAssistant } from './types/hass';
import { ActionsCardConfig, ServiceConfig, getServiceString } from './types/config';
import type { HassServices } from './types/service';
import { getServices } from './services/service-api';

interface ServiceOption {
  value: string;
  label: string;
}

interface SchemaItem {
  name: string;
  type?: 'expandable';
  title?: string;
  selector?: Record<string, unknown>;
  schema?: SchemaItem[];
}

/** What ha-form shows: the config with the card's defaults filled in. */
interface EditorData {
  title: string;
  services: string[];
  auto_select_single: boolean;
  history: { enabled: boolean; max_items: number; show_timestamp: boolean };
  layout: { compact: boolean; show_service_description: boolean };
}

const LABELS: Record<string, string> = {
  title: 'Title (optional)',
  services: 'Services (e.g., light.turn_on)',
  auto_select_single: 'Auto-select when only one service',
  enabled: 'Enable history',
  max_items: 'Max history items',
  show_timestamp: 'Show timestamps',
  compact: 'Compact mode',
  show_service_description: 'Show service descriptions',
};

const HISTORY_KEYS = ['enabled', 'max_items', 'show_timestamp'] as const;
const LAYOUT_KEYS = ['compact', 'show_service_description'] as const;

export class ActionsCardEditor extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;

  @state() private _config!: ActionsCardConfig;
  @state() private _services: HassServices = {};
  @state() private _serviceOptions: ServiceOption[] = [];
  @state() private _loading = true;

  private _loadStarted = false;

  public async setConfig(config: ActionsCardConfig): Promise<void> {
    this._config = config;
    await this._loadServices();
  }

  protected updated(changedProps: PropertyValues): void {
    // HA may set hass after setConfig; load the service list once it's available.
    if (changedProps.has('hass') && this.hass && this._config && !this._loadStarted) {
      this._loadServices();
    }
  }

  private async _loadServices(): Promise<void> {
    if (!this.hass) return;
    this._loadStarted = true;

    try {
      this._services = await getServices(this.hass);
      this._serviceOptions = this._buildServiceOptions();
      this._loading = false;
    } catch (err) {
      console.error('Failed to load services:', err);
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

  private _schema(): SchemaItem[] {
    return [
      { name: 'title', selector: { text: {} } },
      {
        name: 'services',
        selector: {
          select: {
            multiple: true,
            custom_value: true,
            reorder: true,
            options: this._serviceOptions,
          },
        },
      },
      { name: 'auto_select_single', selector: { boolean: {} } },
      {
        name: 'history',
        type: 'expandable',
        title: 'History Settings',
        schema: [
          { name: 'enabled', selector: { boolean: {} } },
          { name: 'max_items', selector: { number: { mode: 'box' } } },
          { name: 'show_timestamp', selector: { boolean: {} } },
        ],
      },
      {
        name: 'layout',
        type: 'expandable',
        title: 'Layout Settings',
        schema: [
          { name: 'compact', selector: { boolean: {} } },
          { name: 'show_service_description', selector: { boolean: {} } },
        ],
      },
    ];
  }

  private _data(): EditorData {
    const config = this._config;
    return {
      title: config.title || '',
      services: (config.services || []).map(getServiceString),
      auto_select_single: config.auto_select_single !== false,
      history: {
        enabled: config.history?.enabled !== false,
        max_items: config.history?.max_items || 20,
        show_timestamp: config.history?.show_timestamp !== false,
      },
      layout: {
        compact: config.layout?.compact === true,
        show_service_description: config.layout?.show_service_description !== false,
      },
    };
  }

  protected render(): TemplateResult {
    if (!this._config || this._loading) {
      return html`<div>Loading...</div>`;
    }

    return html`
      <ha-form
        .hass=${this.hass}
        .data=${this._data()}
        .schema=${this._schema()}
        .computeLabel=${(item: SchemaItem) => LABELS[item.name] ?? item.name}
        @value-changed=${this._formChanged}
      ></ha-form>
    `;
  }

  /** Write back only the keys the user changed, so untouched defaults stay out of the YAML. */
  private _formChanged(e: CustomEvent): void {
    e.stopPropagation();
    const next = e.detail.value as EditorData;
    const prev = this._data();
    let config: ActionsCardConfig = { ...this._config };

    if (next.title !== prev.title) {
      config.title = next.title || undefined;
    }
    if (JSON.stringify(next.services ?? []) !== JSON.stringify(prev.services)) {
      config.services = this._mergeServices(next.services ?? []);
    }
    if (next.auto_select_single !== prev.auto_select_single) {
      config.auto_select_single = next.auto_select_single;
    }
    for (const key of HISTORY_KEYS) {
      if (next.history?.[key] !== prev.history[key]) {
        config = { ...config, history: { ...config.history, [key]: next.history?.[key] } };
      }
    }
    for (const key of LAYOUT_KEYS) {
      if (next.layout?.[key] !== prev.layout[key]) {
        config = { ...config, layout: { ...config.layout, [key]: next.layout?.[key] } };
      }
    }

    this._updateConfig(config);
  }

  /** Map picked service strings back, keeping any existing object entries (icon/color/label). */
  private _mergeServices(picked: string[]): string[] | ServiceConfig[] {
    const remaining = [...(this._config.services || [])] as (string | ServiceConfig)[];
    return picked.map((service) => {
      const index = remaining.findIndex((entry) => getServiceString(entry) === service);
      if (index === -1) return service;
      return remaining.splice(index, 1)[0];
    }) as string[] | ServiceConfig[];
  }

  private _updateConfig(config: ActionsCardConfig): void {
    this._config = config;
    const event = new CustomEvent('config-changed', {
      detail: { config },
      bubbles: true,
      composed: true,
    });
    this.dispatchEvent(event);
  }

  static styles = css`
    ha-form {
      display: block;
    }
  `;
}

if (!customElements.get('actions-card-editor')) {
  customElements.define('actions-card-editor', ActionsCardEditor);
}

declare global {
  interface HTMLElementTagNameMap {
    'actions-card-editor': ActionsCardEditor;
  }
}
