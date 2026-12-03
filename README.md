# Actions Card

A custom Lovelace card for Home Assistant that provides a configurable interface for executing services with dynamic form generation based on service schemas.

## Features

- **Configurable Service List**: Choose which services to display
- **Dynamic Forms**: Auto-generated forms based on Home Assistant service schemas
- **Native Integration**: Uses Home Assistant's native `ha-selector` components
- **Execution History**: Save recent actions for quick re-execution
- **Visual Editor**: Configure the card directly in the UI
- **Custom Icons & Colors**: Personalize each service with custom icons and colors
- **Button Mode**: Display services as buttons instead of dropdown for quick access
- **Keyboard Shortcuts**: Execute actions with Enter, clear with Escape
- **Template Support**: Use Jinja2 templates in default values
- **Field Validation**: Visual indicators for required fields
- **Service Caching**: Cache service schemas for faster load times
- **Response Display**: View service responses for debugging
- **Undo Actions**: Undo the last executed action within a time window
- **Favorites/Quick Actions**: Save frequently used action combinations for one-click execution

## Installation

### HACS (Recommended)

1. Open HACS in your Home Assistant instance
2. Go to "Frontend"
3. Click the menu button (⋮) and select "Custom repositories"
4. Add this repository URL and select "Lovelace" as the category
5. Click "Install"
6. Restart Home Assistant

### Manual Installation

1. Download `actions-card.js` from the latest release
2. Copy it to `config/www/actions-card.js`
3. Add the resource in Lovelace:
   ```yaml
   resources:
     - url: /local/actions-card.js
       type: module
   ```
4. Restart Home Assistant

## Configuration

### Basic Configuration

```yaml
type: custom:actions-card
title: Quick Actions
services:
  - light.turn_on
  - light.turn_off
  - script.movie_mode
```

### Full Configuration

```yaml
type: custom:actions-card
title: Service Actions
services:
  # Simple string format
  - light.turn_on
  - light.turn_off
  # Advanced format with icons and colors
  - service: script.movie_mode
    icon: mdi:movie
    color: "#9c27b0"
    label: "Movie Time"
  - service: climate.set_temperature
    icon: mdi:thermostat
    color: "#2196f3"
auto_select_single: true  # Auto-select if only one service configured
cache_schemas: true  # Cache service schemas for faster loading
history:
  enabled: true
  max_items: 10
  show_timestamp: true
layout:
  mode: buttons  # Options: dropdown, buttons, compact
  columns: 2  # Number of columns for button mode
  show_service_description: true
defaults:
  light.turn_on:
    brightness_pct: 100
    transition: 2
  script.movie_mode:
    # Template support with Jinja2
    message: "Movie mode activated at {{ now().strftime('%H:%M') }}"
confirmations:
  # Require confirmation for critical actions
  script.reset_system: "Are you sure you want to reset the system?"
  automation.trigger: true  # Use default confirmation message
undo:
  enabled: true
  timeout: 10000  # 10 seconds to undo
```

## Configuration Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `type` | string | **Required** | Must be `custom:actions-card` |
| `title` | string | _none_ | Card title |
| `services` | list | **Required** | List of services (strings or objects with `service`, `icon`, `color`, `label`) |
| `auto_select_single` | boolean | `true` | Auto-select service when only one is configured |
| `cache_schemas` | boolean | `true` | Cache service schemas in localStorage |
| `history.enabled` | boolean | `true` | Enable action history |
| `history.max_items` | number | `20` | Maximum history items to display |
| `history.show_timestamp` | boolean | `true` | Show timestamps in history |
| `layout.mode` | string | `dropdown` | Layout mode: `dropdown`, `buttons`, or `compact` |
| `layout.columns` | number | `2` | Number of columns for button mode |
| `layout.show_service_description` | boolean | `true` | Show service descriptions |
| `defaults` | object | `{}` | Default values for service fields (supports Jinja2 templates) |
| `confirmations` | object | `{}` | Confirmation messages per service (boolean or string) |
| `undo.enabled` | boolean | `true` | Enable undo functionality |
| `undo.timeout` | number | `10000` | Undo timeout in milliseconds |
| `favorites.enabled` | boolean | `true` | Enable favorites/quick actions |
| `favorites.show_in_toolbar` | boolean | `true` | Show favorites in toolbar area |
| `favorites.actions` | array | `[]` | Pre-configured quick actions (see below) |

### Service Object Format

When using the advanced service format:

```yaml
services:
  - service: domain.service  # Required
    icon: mdi:icon-name      # Optional
    color: "#rrggbb"         # Optional
    label: "Custom Label"    # Optional
```

### Quick Action Format

Pre-configure favorite actions that execute with one click:

```yaml
favorites:
  enabled: true
  actions:
    - name: "Movie Mode"
      service: script.movie_mode
      icon: mdi:movie
      color: "#9c27b0"
      data:
        mode: "cinema"
    - name: "All Lights Off"
      service: light.turn_off
      icon: mdi:lightbulb-off
      color: "#9e9e9e"
      target:
        area_id: all_areas
```

Users can also add favorites dynamically by clicking the star icon when a form is filled out.

## Keyboard Shortcuts

- **Enter**: Execute the selected action
- **Escape**: Clear the form and deselect service

## Usage Examples

### Quick Light Control

```yaml
type: custom:actions-card
title: Living Room Lights
services:
  - service: light.turn_on
    icon: mdi:lightbulb-on
    color: "#ffc107"
    label: "On"
  - service: light.turn_off
    icon: mdi:lightbulb-off
    color: "#9e9e9e"
    label: "Off"
layout:
  mode: buttons
  columns: 2
auto_select_single: false
```

### Script Execution with Templates

```yaml
type: custom:actions-card
title: Notifications
services:
  - notify.mobile_app_phone
defaults:
  notify.mobile_app_phone:
    title: "Home Assistant"
    message: "Notification sent at {{ now().strftime('%I:%M %p') }}"
```

### Critical Actions with Confirmation

```yaml
type: custom:actions-card
title: System Control
services:
  - homeassistant.restart
  - homeassistant.stop
confirmations:
  homeassistant.restart: "Restart Home Assistant?"
  homeassistant.stop: "Stop Home Assistant?"
undo:
  enabled: false  # Disable undo for system commands
```

### Quick Actions Dashboard

```yaml
type: custom:actions-card
title: Quick Actions
services:
  - light.turn_on
  - light.turn_off
  - script.movie_mode
  - script.good_night
  - climate.set_temperature
favorites:
  enabled: true
  actions:
    - name: "Movie Mode"
      service: script.movie_mode
      icon: mdi:movie
      color: "#9c27b0"
    - name: "Bedtime"
      service: script.good_night
      icon: mdi:weather-night
      color: "#303f9f"
    - name: "Living Room 100%"
      service: light.turn_on
      icon: mdi:lightbulb
      color: "#ffc107"
      data:
        brightness_pct: 100
      target:
        area_id: living_room
    - name: "All Lights Off"
      service: light.turn_off
      icon: mdi:lightbulb-off
      color: "#9e9e9e"
      target:
        entity_id: all
```

## Development

### Setup

```bash
npm install
```

### Development Build

```bash
npm run watch
```

### Production Build

```bash
npm run build
```

## License

MIT
