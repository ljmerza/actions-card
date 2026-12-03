import { css } from "lit";

export const cardStyles = css`
  :host {
    --actions-card-padding: 16px;
  }

  ha-card {
    overflow: hidden;
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: var(--actions-card-padding);
    padding-bottom: 0;
  }

  .card-header h1 {
    margin: 0;
    font-size: 1.5rem;
    font-weight: 500;
    color: var(--primary-text-color);
  }

  .card-content {
    padding: var(--actions-card-padding);
  }

  .service-section {
    margin-bottom: 16px;
  }

  .service-description {
    color: var(--secondary-text-color);
    font-size: 0.875rem;
    margin-top: 8px;
    margin-bottom: 16px;
  }

  .form-section {
    margin-bottom: 16px;
  }

  .form-field {
    margin-bottom: 16px;
  }

  .form-field:last-child {
    margin-bottom: 0;
  }

  .field-label {
    display: block;
    font-weight: 500;
    margin-bottom: 4px;
    color: var(--primary-text-color);
  }

  .field-description {
    font-size: 0.75rem;
    color: var(--secondary-text-color);
    margin-top: 4px;
  }

  .required-indicator {
    color: var(--error-color, #db4437);
    margin-left: 2px;
  }

  .advanced-section {
    margin-top: 16px;
  }

  .advanced-toggle {
    display: flex;
    align-items: center;
    cursor: pointer;
    color: var(--primary-color);
    font-size: 0.875rem;
    margin-bottom: 8px;
  }

  .advanced-toggle ha-icon {
    margin-right: 4px;
    --mdc-icon-size: 18px;
  }

  .advanced-fields {
    padding-left: 8px;
    border-left: 2px solid var(--divider-color);
  }

  .actions-section {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    padding: var(--actions-card-padding);
    padding-top: 0;
  }

  .actions-buttons-wrapper {
    display: flex;
    gap: 8px;
    align-items: center;
    width: 100%;
  }

  .history-section {
    border-top: 1px solid var(--divider-color);
    padding: var(--actions-card-padding);
  }

  .history-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
  }

  .history-header h3 {
    margin: 0;
    font-size: 1rem;
    font-weight: 500;
    color: var(--primary-text-color);
  }

  .history-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .history-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 14px;
    background: var(--secondary-background-color);
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.2s ease;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    border: 1px solid var(--divider-color);
  }

  .history-item:hover {
    background: var(--primary-color);
    color: var(--text-primary-color);
    transform: translateY(-1px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.12);
    border-color: transparent;
  }

  .history-item:active {
    transform: translateY(0);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  }

  .history-item-service {
    font-weight: 500;
    font-size: 0.875rem;
  }

  .history-item-time {
    font-size: 0.75rem;
    color: var(--secondary-text-color);
  }

  .history-item:hover .history-item-time {
    color: var(--text-primary-color);
    opacity: 0.8;
  }

  .empty-state {
    text-align: center;
    padding: 32px 16px;
    color: var(--secondary-text-color);
  }

  .empty-state ha-icon {
    --mdc-icon-size: 48px;
    margin-bottom: 16px;
    opacity: 0.5;
  }

  .loading {
    display: flex;
    justify-content: center;
    padding: 32px;
  }

  .spinner {
    width: 40px;
    height: 40px;
    box-sizing: border-box;
    border: 4px solid var(--divider-color);
    border-top-color: var(--primary-color);
    border-radius: 50%;
    animation: actions-card-spin 1s linear infinite;
  }

  @keyframes actions-card-spin {
    to {
      transform: rotate(360deg);
    }
  }

  /* Native replacements for HA's removed mwc-* elements */
  .icon-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: none;
    color: inherit;
    cursor: pointer;
    --mdc-icon-size: 24px;
  }

  .icon-button:hover {
    background: rgba(127, 127, 127, 0.15);
  }

  .icon-button:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }

  .service-select {
    width: 100%;
    min-height: 48px;
    padding: 0 12px;
    box-sizing: border-box;
    border: 1px solid var(--divider-color);
    border-radius: var(--ha-card-border-radius, 12px);
    background: var(--card-background-color, var(--primary-background-color));
    color: var(--primary-text-color);
    font: inherit;
    font-size: 1rem;
    cursor: pointer;
  }

  .service-select:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 1px;
  }

  .error-message {
    color: var(--error-color, #db4437);
    padding: 16px;
    text-align: center;
  }

  /* Button Mode Styles */
  .service-buttons {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(var(--button-columns, 2), 1fr);
  }

  .service-button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 12px 16px;
    background: var(--primary-color);
    color: var(--text-primary-color);
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.2s ease;
    border: none;
    font-size: 0.875rem;
    font-weight: 500;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.08);
    position: relative;
    overflow: hidden;
  }

  .service-button::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 50%;
    background: linear-gradient(to bottom, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0));
    pointer-events: none;
  }

  .service-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15), 0 3px 6px rgba(0, 0, 0, 0.1);
  }

  .service-button:active {
    transform: translateY(0);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  }

  .service-button.selected {
    box-shadow: 0 0 0 3px var(--primary-color), 0 0 0 5px rgba(var(--rgb-primary-color), 0.3);
  }

  .service-button ha-icon {
    --mdc-icon-size: 20px;
  }

  .compact-mode .service-buttons {
    grid-template-columns: repeat(var(--button-columns, 3), 1fr);
  }

  .compact-mode .service-button {
    padding: 8px 12px;
    font-size: 0.8rem;
  }

  /* Validation Styles */
  .field-invalid {
    border-color: var(--error-color, #db4437);
  }

  .validation-message {
    color: var(--error-color, #db4437);
    font-size: 0.75rem;
    margin-top: 4px;
  }

  .required-fields-hint {
    color: var(--secondary-text-color);
    font-size: 0.75rem;
    font-style: italic;
    margin-top: 8px;
  }

  /* Response Display */
  .response-section {
    margin-top: 16px;
    padding: 16px;
    background: var(--secondary-background-color);
    border-radius: 8px;
    border-left: 4px solid var(--success-color, #4caf50);
  }

  .response-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
  }

  .response-header h4 {
    margin: 0;
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--primary-text-color);
  }

  .response-content {
    font-family: monospace;
    font-size: 0.8rem;
    white-space: pre-wrap;
    word-break: break-all;
    max-height: 200px;
    overflow-y: auto;
  }

  .response-error {
    border-left-color: var(--error-color, #db4437);
  }

  /* Undo Button */
  .undo-section {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px var(--actions-card-padding);
    background: var(--warning-color, #ff9800);
    color: var(--text-primary-color);
    border-top: 1px solid var(--divider-color);
  }

  .undo-message {
    flex: 1;
    font-size: 0.875rem;
  }

  .undo-timer {
    font-size: 0.75rem;
    opacity: 0.8;
  }

  /* Keyboard Shortcut Hints */
  .keyboard-hint {
    font-size: 0.7rem;
    color: var(--secondary-text-color);
    margin-left: 4px;
    opacity: 0.7;
  }

  /* Favorites Section */
  .favorites-section {
    border-bottom: 1px solid var(--divider-color);
    padding: var(--actions-card-padding);
  }

  .favorites-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
  }

  .favorites-header h3 {
    margin: 0;
    font-size: 1rem;
    font-weight: 500;
    color: var(--primary-text-color);
  }

  .favorites-toolbar {
    display: flex;
    gap: 4px;
  }

  .favorites-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 8px;
  }

  .favorite-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: 12px 8px;
    background: var(--primary-color);
    color: var(--text-primary-color);
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.2s ease;
    position: relative;
    min-height: 80px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.08);
    overflow: hidden;
  }

  .favorite-item::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 50%;
    background: linear-gradient(to bottom, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0));
    pointer-events: none;
  }

  .favorite-item:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15), 0 3px 6px rgba(0, 0, 0, 0.1);
  }

  .favorite-item:active {
    transform: translateY(0);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  }

  .favorite-item ha-icon {
    --mdc-icon-size: 24px;
  }

  .favorite-name {
    font-size: 0.75rem;
    font-weight: 500;
    text-align: center;
    word-break: break-word;
  }

  .favorite-delete {
    position: absolute;
    top: 4px;
    right: 4px;
    opacity: 0;
    transition: opacity 0.2s;
  }

  .favorite-item:hover .favorite-delete {
    opacity: 1;
  }

  .favorite-add-button {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .star-button {
    --mdc-icon-size: 20px;
    color: var(--warning-color, #ff9800);
  }

  .star-button.active {
    color: var(--warning-color, #ff9800);
  }

  .star-button:not(.active) {
    color: var(--disabled-text-color);
  }
`;
