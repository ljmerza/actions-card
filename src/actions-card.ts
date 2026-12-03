import { LitElement, html, nothing, PropertyValues, TemplateResult } from "lit";
import { property, state } from "lit/decorators.js";
import { HomeAssistant, HassServiceTarget } from "./types/hass";
import {
  ActionsCardConfig,
  DEFAULT_CONFIG,
  getServiceConfigs,
} from "./types/config";
import type { LovelaceGridOptions } from "./types/lovelace";
import { HassServices, ServiceSchema, parseService } from "./types/service";
import { cardStyles } from "./styles/card-styles";
import { getServices, getServiceSchema } from "./services/service-api";
import { executeService } from "./services/service-executor";
import {
  HistoryEntry,
  saveHistoryEntry,
  getHistory,
  clearHistory,
} from "./services/history-store";
import {
  getFavorites,
  saveFavorite,
  deleteFavorite,
  isFavorite,
} from "./services/favorites-store";
import { QuickAction } from "./types/config";
import { getCachedServices, setCachedServices } from "./utils/cache";
import {
  renderTemplatesInObject,
  hasTemplates,
} from "./utils/templates";
import { validateFormData, ValidationResult } from "./utils/validation";
import { undoManager } from "./services/undo-manager";

export class ActionsCard extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;

  @state() private _config!: ActionsCardConfig;
  @state() private _services: HassServices = {};
  @state() private _selectedService: string | null = null;
  @state() private _serviceSchema: ServiceSchema | null = null;
  @state() private _formData: Record<string, unknown> = {};
  @state() private _target: HassServiceTarget = {};
  @state() private _executing = false;
  @state() private _loading = true;
  @state() private _error: string | null = null;
  @state() private _history: HistoryEntry[] = [];
  @state() private _showAdvanced = false;
  @state() private _validation: ValidationResult = { valid: true, missingFields: [] };
  @state() private _lastResponse: unknown = null;
  @state() private _responseError: string | null = null;
  @state() private _canUndo = false;
  @state() private _undoTimeRemaining = 0;
  @state() private _favorites: QuickAction[] = [];
  @state() private _isFavorited = false;

  private _undoTimerInterval: number | null = null;

  static styles = cardStyles;

  public setConfig(config: ActionsCardConfig): void {
    if (!config.services || !Array.isArray(config.services)) {
      throw new Error("You must define at least one service");
    }

    this._config = {
      ...DEFAULT_CONFIG,
      ...config,
      history: { ...DEFAULT_CONFIG.history, ...config.history },
      layout: { ...DEFAULT_CONFIG.layout, ...config.layout },
    } as ActionsCardConfig;
  }

  public static getConfigElement(): HTMLElement {
    return document.createElement("actions-card-editor");
  }

  public static getStubConfig(): Partial<ActionsCardConfig> {
    return {
      services: ["light.turn_on", "light.turn_off"],
    };
  }

  public getCardSize(): number {
    return 3;
  }

  public getGridOptions(): LovelaceGridOptions {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  protected async firstUpdated(): Promise<void> {
    await this._loadServices();
    this._loadHistory();
    this._loadFavorites();
    undoManager.loadFromStorage();
    this._canUndo = undoManager.canUndo();

    // Add keyboard event listeners
    this.addEventListener("keydown", this._handleKeyDown);
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener("keydown", this._handleKeyDown);
    if (this._undoTimerInterval) {
      clearInterval(this._undoTimerInterval);
    }
  }

  protected updated(changedProps: PropertyValues): void {
    if (changedProps.has("hass") && this.hass) {
      const oldHass = changedProps.get("hass") as HomeAssistant | undefined;
      if (!oldHass || oldHass.connection !== this.hass.connection) {
        this._loadServices();
      }
    }
  }

  private async _loadServices(): Promise<void> {
    if (!this.hass) return;

    this._loading = true;
    this._error = null;

    try {
      // Try to load from cache first
      if (this._config?.cache_schemas !== false) {
        const cached = getCachedServices();
        if (cached) {
          this._services = cached;
          this._loading = false;
          this._autoSelectSingle();
          // Fetch fresh data in background
          getServices(this.hass).then((services) => {
            this._services = services;
            setCachedServices(services);
          });
          return;
        }
      }

      // Fetch from API
      this._services = await getServices(this.hass);

      // Cache the result
      if (this._config?.cache_schemas !== false) {
        setCachedServices(this._services);
      }

      this._autoSelectSingle();
    } catch (err) {
      this._error = `Failed to load services: ${err instanceof Error ? err.message : "Unknown error"}`;
      console.error("Failed to load services:", err);
    } finally {
      this._loading = false;
    }
  }

  private _autoSelectSingle(): void {
    // Auto-select single service if configured
    if (this._config?.auto_select_single !== false && this._config?.services?.length === 1) {
      const serviceConfig = getServiceConfigs(this._config.services)[0];
      const serviceString = serviceConfig.service;
      const parsed = parseService(serviceString);
      if (parsed && this._services[parsed.domain]?.[parsed.service]) {
        this._selectedService = serviceString;
        this._serviceSchema = getServiceSchema(
          this._services,
          parsed.domain,
          parsed.service
        );
        // Apply defaults from config
        if (this._config.defaults?.[serviceString]) {
          this._formData = { ...this._config.defaults[serviceString] };
        }
        this._validateForm();
      }
    }
  }

  private _loadHistory(): void {
    if (this._config?.history?.enabled !== false) {
      this._history = getHistory();
    }
  }

  private _loadFavorites(): void {
    if (this._config?.favorites?.enabled !== false) {
      const stored = getFavorites();
      const configured = this._config?.favorites?.actions || [];
      // Merge configured favorites with stored ones
      this._favorites = [...configured, ...stored];
    }
  }

  private _checkFavoriteStatus(): void {
    if (!this._selectedService) {
      this._isFavorited = false;
      return;
    }
    this._isFavorited = isFavorite(this._selectedService, this._formData, this._target);
  }

  private _handleKeyDown = (e: KeyboardEvent): void => {
    // Only handle if not focused in an input. e.target is retargeted to this card for
    // events from inside shadow DOM, so look at the real origin via composedPath().
    const path = e.composedPath();
    const origin = path[0] as HTMLElement | undefined;
    if (
      origin &&
      (["INPUT", "TEXTAREA", "SELECT"].includes(origin.tagName) || origin.isContentEditable)
    ) {
      return;
    }
    const cardIndex = path.indexOf(this);
    const inCard = path.slice(0, cardIndex === -1 ? path.length : cardIndex) as Element[];
    const insideFormControl = inCard.some(
      (node) => node.localName === "ha-form" || node.localName === "ha-selector"
    );
    if (insideFormControl) {
      return;
    }
    // Enter on a focused button or link only activates that control.
    const onButton = inCard.some(
      (node) =>
        node.localName === "button" ||
        node.localName === "ha-button" ||
        node.localName === "a" ||
        node.getAttribute?.("role") === "button"
    );

    if (e.key === "Enter" && !onButton && this._selectedService && !this._executing) {
      e.preventDefault();
      this._handleExecute();
    } else if (e.key === "Escape") {
      e.preventDefault();
      this._clearForm();
    }
  };

  private _clearForm(): void {
    this._selectedService = null;
    this._serviceSchema = null;
    this._formData = {};
    this._target = {};
    this._showAdvanced = false;
    this._validation = { valid: true, missingFields: [] };
    this._lastResponse = null;
    this._responseError = null;
  }

  private _validateForm(): void {
    if (!this._serviceSchema) {
      this._validation = { valid: true, missingFields: [] };
      return;
    }

    this._validation = validateFormData(
      this._serviceSchema,
      this._formData,
      this._target
    );
  }

  protected render(): TemplateResult {
    if (!this._config) {
      return html`<ha-card>No configuration</ha-card>`;
    }

    return html`
      <ha-card>
        ${this._config.title
          ? html`
              <div class="card-header">
                <h1>${this._config.title}</h1>
              </div>
            `
          : nothing}
        ${this._renderFavorites()}
        <div class="card-content">
          ${this._loading
            ? this._renderLoading()
            : this._error
              ? this._renderError()
              : this._renderContent()}
        </div>
        ${this._selectedService
          ? html`
              <div class="actions-section">
                ${!this._validation.valid
                  ? html`
                      <div class="required-fields-hint">
                        Required: ${this._validation.missingFields.join(", ")}
                      </div>
                    `
                  : nothing}
                <div style="display: flex; gap: 8px; align-items: center;">
                  ${this._config?.favorites?.enabled !== false
                    ? html`
                        <button
                          type="button"
                          class="icon-button star-button ${this._isFavorited ? "active" : ""}"
                          @click=${this._handleToggleFavorite}
                          title="${this._isFavorited ? "Remove from favorites" : "Add to favorites"}"
                          aria-label="${this._isFavorited ? "Remove from favorites" : "Add to favorites"}"
                        >
                          <ha-icon .icon=${this._isFavorited ? "mdi:star" : "mdi:star-outline"}></ha-icon>
                        </button>
                      `
                    : nothing}
                  <ha-button
                    class="execute-button"
                    @click=${this._handleExecute}
                    .disabled=${this._executing || !this._validation.valid}
                  >
                    ${this._executing ? "Executing..." : "Execute"}
                    <span class="keyboard-hint">(Enter)</span>
                  </ha-button>
                </div>
              </div>
            `
          : nothing}
        ${this._renderResponse()}
        ${this._canUndo ? this._renderUndo() : nothing}
        ${this._renderHistory()}
      </ha-card>
    `;
  }

  private _renderLoading(): TemplateResult {
    return html`
      <div class="loading">
        <div class="spinner" role="progressbar" aria-label="Loading"></div>
      </div>
    `;
  }

  private _renderError(): TemplateResult {
    return html` <div class="error-message">${this._error}</div> `;
  }

  private _renderContent(): TemplateResult {
    const showServicePicker = !(
      this._config?.auto_select_single !== false &&
      this._config?.services?.length === 1
    );

    const layoutMode = this._config?.layout?.mode || "dropdown";
    const isCompact = this._config?.layout?.compact || layoutMode === "compact";

    return html`
      <div class="${isCompact ? "compact-mode" : ""}">
        ${showServicePicker
          ? html`
              <div class="service-section">
                ${layoutMode === "dropdown"
                  ? this._renderServiceDropdown()
                  : this._renderServiceButtons()}
              </div>
            `
          : nothing}
        ${this._selectedService && this._serviceSchema
          ? html`
              ${this._config.layout?.show_service_description &&
              this._serviceSchema.description
                ? html`
                    <div class="service-description">
                      ${this._serviceSchema.description}
                    </div>
                  `
                : nothing}
              <div class="form-section">${this._renderForm()}</div>
            `
          : nothing}
      </div>
    `;
  }

  private _renderServiceDropdown(): TemplateResult {
    const serviceConfigs = getServiceConfigs(this._config.services);
    const validServices = serviceConfigs.filter((config) => {
      const parsed = parseService(config.service);
      return (
        parsed && this._services[parsed.domain]?.[parsed.service] !== undefined
      );
    });

    return html`
      <select
        class="service-select"
        aria-label="Select Action"
        @change=${this._handleServiceSelected}
      >
        <option value="" disabled .selected=${!this._selectedService}>
          Select Action
        </option>
        ${validServices.map(
          (config) => html`
            <option
              .value=${config.service}
              .selected=${this._selectedService === config.service}
            >
              ${config.label || this._getServiceDisplayName(config.service)}
            </option>
          `
        )}
      </select>
    `;
  }

  private _renderServiceButtons(): TemplateResult {
    const serviceConfigs = getServiceConfigs(this._config.services);
    const validServices = serviceConfigs.filter((config) => {
      const parsed = parseService(config.service);
      return (
        parsed && this._services[parsed.domain]?.[parsed.service] !== undefined
      );
    });

    const columns = this._config?.layout?.columns || 2;

    return html`
      <div
        class="service-buttons"
        style="--button-columns: ${columns}"
      >
        ${validServices.map(
          (config) => html`
            <button
              class="service-button ${this._selectedService === config.service ? "selected" : ""}"
              style="${config.color ? `background: ${config.color}` : ""}"
              @click=${() => this._selectService(config.service)}
            >
              ${config.icon
                ? html`<ha-icon .icon=${config.icon}></ha-icon>`
                : nothing}
              <span>${config.label || this._getServiceDisplayName(config.service)}</span>
            </button>
          `
        )}
      </div>
    `;
  }

  private _getServiceDisplayName(service: string): string {
    const parsed = parseService(service);
    if (!parsed) return service;

    const schema = this._services[parsed.domain]?.[parsed.service];
    if (schema?.name) {
      return `${parsed.domain}: ${schema.name}`;
    }
    return service;
  }

  private _renderForm(): TemplateResult {
    if (!this._serviceSchema) {
      return html``;
    }

    const fields = this._serviceSchema.fields || {};
    const regularFields = Object.entries(fields).filter(
      ([, field]) => !field.advanced
    );
    const advancedFields = Object.entries(fields).filter(
      ([, field]) => field.advanced
    );

    return html`
      ${this._serviceSchema.target
        ? html`
            <div class="form-field">
              <ha-selector
                .hass=${this.hass}
                .selector=${{ target: this._serviceSchema.target }}
                .value=${this._target}
                .label=${"Target"}
                @value-changed=${this._handleTargetChanged}
              ></ha-selector>
            </div>
          `
        : nothing}
      ${regularFields.map(([name, field]) => this._renderField(name, field))}
      ${advancedFields.length > 0
        ? html`
            <div class="advanced-section">
              <div
                class="advanced-toggle"
                @click=${() => (this._showAdvanced = !this._showAdvanced)}
              >
                <ha-icon
                  .icon=${this._showAdvanced
                    ? "mdi:chevron-down"
                    : "mdi:chevron-right"}
                ></ha-icon>
                Show advanced options
              </div>
              ${this._showAdvanced
                ? html`
                    <div class="advanced-fields">
                      ${advancedFields.map(([name, field]) =>
                        this._renderField(name, field)
                      )}
                    </div>
                  `
                : nothing}
            </div>
          `
        : nothing}
    `;
  }

  private _renderField(
    name: string,
    field: { name?: string; description?: string; required?: boolean; selector?: Record<string, unknown>; default?: unknown }
  ): TemplateResult {
    const selector = field.selector || { text: {} };
    const value = this._formData[name] ?? field.default;

    return html`
      <div class="form-field">
        <ha-selector
          .hass=${this.hass}
          .selector=${selector}
          .value=${value}
          .label=${field.name || name}
          .required=${field.required || false}
          @value-changed=${(e: CustomEvent) =>
            this._handleFieldChanged(name, e)}
        ></ha-selector>
        ${field.description
          ? html`<div class="field-description">${field.description}</div>`
          : nothing}
      </div>
    `;
  }

  private _renderResponse(): TemplateResult | typeof nothing {
    if (!this._lastResponse && !this._responseError) {
      return nothing;
    }

    return html`
      <div class="response-section ${this._responseError ? "response-error" : ""}">
        <div class="response-header">
          <h4>${this._responseError ? "Error" : "Response"}</h4>
          <button
            type="button"
            class="icon-button"
            aria-label="Close"
            @click=${() => {
              this._lastResponse = null;
              this._responseError = null;
            }}
          >
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </div>
        <div class="response-content">
          ${this._responseError || JSON.stringify(this._lastResponse, null, 2)}
        </div>
      </div>
    `;
  }

  private _renderUndo(): TemplateResult {
    return html`
      <div class="undo-section">
        <div class="undo-message">
          Action executed
          ${this._undoTimeRemaining > 0
            ? html`<span class="undo-timer">(${Math.ceil(this._undoTimeRemaining / 1000)}s)</span>`
            : nothing}
        </div>
        <ha-button
          class="undo-button"
          appearance="plain"
          size="s"
          @click=${this._handleUndo}
        >
          Undo
        </ha-button>
      </div>
    `;
  }

  private _renderFavorites(): TemplateResult | typeof nothing {
    if (
      this._config?.favorites?.enabled === false ||
      this._favorites.length === 0
    ) {
      return nothing;
    }

    return html`
      <div class="favorites-section">
        <div class="favorites-header">
          <h3>Quick Actions</h3>
        </div>
        <div class="favorites-list">
          ${this._favorites.map(
            (fav) => html`
              <div
                class="favorite-item"
                style="${fav.color ? `background: ${fav.color}` : ""}"
                @click=${() => this._handleFavoriteClick(fav)}
              >
                ${fav.icon
                  ? html`<ha-icon .icon=${fav.icon}></ha-icon>`
                  : html`<ha-icon icon="mdi:star"></ha-icon>`}
                <div class="favorite-name">${fav.name}</div>
                ${fav.id
                  ? html`
                      <button
                        type="button"
                        class="icon-button favorite-delete"
                        aria-label="Delete quick action"
                        @click=${(e: Event) => {
                          e.stopPropagation();
                          this._handleDeleteFavorite(fav.id!);
                        }}
                      >
                        <ha-icon icon="mdi:close"></ha-icon>
                      </button>
                    `
                  : nothing}
              </div>
            `
          )}
        </div>
      </div>
    `;
  }

  private _renderHistory(): TemplateResult | typeof nothing {
    if (
      this._config?.history?.enabled === false ||
      this._history.length === 0
    ) {
      return nothing;
    }

    const maxItems = this._config.history?.max_items || 20;
    const displayHistory = this._history.slice(0, maxItems);

    return html`
      <div class="history-section">
        <div class="history-header">
          <h3>Recent Actions</h3>
          <button
            type="button"
            class="icon-button"
            aria-label="Clear history"
            @click=${this._handleClearHistory}
          >
            <ha-icon icon="mdi:delete-outline"></ha-icon>
          </button>
        </div>
        <div class="history-list">
          ${displayHistory.map(
            (entry) => html`
              <div
                class="history-item"
                @click=${() => this._handleHistorySelect(entry)}
              >
                <span class="history-item-service">${entry.service}</span>
                ${this._config.history?.show_timestamp
                  ? html`
                      <span class="history-item-time">
                        ${this._formatTimestamp(entry.timestamp)}
                      </span>
                    `
                  : nothing}
              </div>
            `
          )}
        </div>
      </div>
    `;
  }

  private _formatTimestamp(timestamp: number): string {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();

    if (diff < 60000) {
      return "Just now";
    } else if (diff < 3600000) {
      const mins = Math.floor(diff / 60000);
      return `${mins}m ago`;
    } else if (diff < 86400000) {
      const hours = Math.floor(diff / 3600000);
      return `${hours}h ago`;
    } else {
      return date.toLocaleDateString();
    }
  }

  private _selectService(service: string): void {
    this._selectedService = service;
    this._formData = {};
    this._target = {};
    this._showAdvanced = false;
    this._lastResponse = null;
    this._responseError = null;

    const parsed = parseService(service);
    if (parsed) {
      this._serviceSchema = getServiceSchema(
        this._services,
        parsed.domain,
        parsed.service
      );

      // Apply defaults from config
      if (this._config.defaults?.[service]) {
        this._formData = { ...this._config.defaults[service] };
      }

      this._validateForm();
      this._checkFavoriteStatus();
    }
  }

  private _handleServiceSelected(e: Event): void {
    const value = (e.target as HTMLSelectElement).value;
    if (!value) return;
    this._selectService(value);
  }

  private _handleTargetChanged(e: CustomEvent): void {
    this._target = e.detail.value || {};
    this._validateForm();
    this._checkFavoriteStatus();
  }

  private _handleFieldChanged(name: string, e: CustomEvent): void {
    this._formData = {
      ...this._formData,
      [name]: e.detail.value,
    };
    this._validateForm();
    this._checkFavoriteStatus();
  }

  private async _handleExecute(): Promise<void> {
    if (!this._selectedService || this._executing) return;

    const parsed = parseService(this._selectedService);
    if (!parsed) return;

    // Check for confirmation
    const confirmMsg = this._config?.confirmations?.[this._selectedService];
    if (confirmMsg) {
      const message = typeof confirmMsg === "string" ? confirmMsg : "Are you sure you want to execute this action?";
      if (!confirm(message)) return;
    }

    this._executing = true;
    this._lastResponse = null;
    this._responseError = null;

    try {
      // Render templates in form data if present
      let processedData = { ...this._formData };
      if (hasTemplates(processedData)) {
        processedData = await renderTemplatesInObject(this.hass, processedData);
      }

      const target = Object.keys(this._target).length > 0 ? this._target : undefined;

      // Record action for undo
      if (this._config?.undo?.enabled !== false) {
        undoManager.recordAction(
          this.hass,
          parsed.domain,
          parsed.service,
          processedData,
          target
        );
      }

      // Execute service with return_response support
      try {
        const response = await this.hass.callWS<unknown>({
          type: "call_service",
          domain: parsed.domain,
          service: parsed.service,
          service_data: processedData,
          target,
          return_response: true,
        });

        // Store response if present
        if (response && Object.keys(response).length > 0) {
          this._lastResponse = response;
        }
      } catch {
        // Fallback to regular service call if return_response not supported
        await executeService(
          this.hass,
          parsed.domain,
          parsed.service,
          processedData,
          target
        );
      }

      // Save to history
      if (this._config.history?.enabled !== false) {
        const entry = saveHistoryEntry({
          service: this._selectedService,
          data: this._formData,
          target: this._target,
        });
        this._history = [entry, ...this._history.filter((h) => h.id !== entry.id)];
      }

      // Setup undo timer
      if (this._config?.undo?.enabled !== false) {
        this._canUndo = true;
        this._undoTimeRemaining = this._config.undo?.timeout || 10000;

        if (this._undoTimerInterval) {
          clearInterval(this._undoTimerInterval);
        }

        this._undoTimerInterval = window.setInterval(() => {
          this._undoTimeRemaining -= 100;
          if (this._undoTimeRemaining <= 0) {
            this._canUndo = false;
            if (this._undoTimerInterval) {
              clearInterval(this._undoTimerInterval);
              this._undoTimerInterval = null;
            }
          }
        }, 100);
      }

      // Show success toast
      this._showToast("Action executed successfully");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      this._responseError = message;
      this._showToast(`Execution failed: ${message}`);
      console.error("Service execution failed:", err);
    } finally {
      this._executing = false;
    }
  }

  private async _handleUndo(): Promise<void> {
    try {
      await undoManager.undo(this.hass);
      this._canUndo = false;
      if (this._undoTimerInterval) {
        clearInterval(this._undoTimerInterval);
        this._undoTimerInterval = null;
      }
      this._showToast("Action undone");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      this._showToast(`Undo failed: ${message}`);
      console.error("Undo failed:", err);
    }
  }

  private _handleHistorySelect(entry: HistoryEntry): void {
    this._selectedService = entry.service;
    this._formData = { ...entry.data };
    this._target = { ...entry.target };

    const parsed = parseService(entry.service);
    if (parsed) {
      this._serviceSchema = getServiceSchema(
        this._services,
        parsed.domain,
        parsed.service
      );
    }
    this._checkFavoriteStatus();
  }

  private _handleClearHistory(): void {
    clearHistory();
    this._history = [];
  }

  private async _handleFavoriteClick(fav: QuickAction): Promise<void> {
    // Load the favorite's action into the form
    this._selectedService = fav.service;
    this._formData = { ...fav.data || {} };
    this._target = { ...fav.target || {} };

    const parsed = parseService(fav.service);
    if (parsed) {
      this._serviceSchema = getServiceSchema(
        this._services,
        parsed.domain,
        parsed.service
      );
      this._validateForm();
    }
    this._checkFavoriteStatus();

    // If the favorite has all required fields, auto-execute
    if (this._validation.valid && this._config?.favorites?.actions?.includes(fav)) {
      await this._handleExecute();
    }
  }

  private _handleDeleteFavorite(id: string): void {
    deleteFavorite(id);
    this._loadFavorites();
    this._checkFavoriteStatus();
  }

  private _handleToggleFavorite(): void {
    if (!this._selectedService) return;

    if (this._isFavorited) {
      // Find and remove the favorite
      const fav = this._favorites.find(
        (f) =>
          f.service === this._selectedService &&
          JSON.stringify(f.data) === JSON.stringify(this._formData) &&
          JSON.stringify(f.target) === JSON.stringify(this._target)
      );
      if (fav?.id) {
        deleteFavorite(fav.id);
      }
    } else {
      // Add new favorite - prompt for name
      const name = prompt("Enter a name for this quick action:", this._selectedService);
      if (!name) return;

      // Get icon and color from service config if available
      const serviceConfigs = getServiceConfigs(this._config.services);
      const serviceConfig = serviceConfigs.find((c) => c.service === this._selectedService);

      saveFavorite({
        name,
        service: this._selectedService,
        data: this._formData,
        target: this._target,
        icon: serviceConfig?.icon,
        color: serviceConfig?.color,
      });
    }

    this._loadFavorites();
    this._checkFavoriteStatus();
  }

  private _showToast(message: string): void {
    const event = new CustomEvent("hass-notification", {
      bubbles: true,
      composed: true,
      detail: { message },
    });
    this.dispatchEvent(event);
  }
}

if (!customElements.get("actions-card")) {
  customElements.define("actions-card", ActionsCard);
}

declare global {
  interface HTMLElementTagNameMap {
    "actions-card": ActionsCard;
  }
}
