export interface ServiceSelector {
  entity?: EntitySelector;
  device?: DeviceSelector;
  area?: AreaSelector;
  target?: TargetSelector;
  text?: TextSelector;
  number?: NumberSelector;
  boolean?: BooleanSelector;
  select?: SelectSelector;
  time?: TimeSelector;
  date?: DateSelector;
  datetime?: DatetimeSelector;
  duration?: DurationSelector;
  color_rgb?: ColorRgbSelector;
  color_temp?: ColorTempSelector;
  icon?: IconSelector;
  template?: TemplateSelector;
  object?: ObjectSelector;
  action?: ActionSelector;
  [key: string]: unknown;
}

export interface EntitySelector {
  domain?: string | string[];
  device_class?: string | string[];
  integration?: string;
  multiple?: boolean;
  filter?: EntitySelectorFilter | EntitySelectorFilter[];
}

export interface EntitySelectorFilter {
  domain?: string | string[];
  device_class?: string | string[];
  integration?: string;
  supported_features?: number[];
}

export interface DeviceSelector {
  integration?: string;
  manufacturer?: string;
  model?: string;
  entity?: EntitySelectorFilter | EntitySelectorFilter[];
  multiple?: boolean;
  filter?: DeviceSelectorFilter | DeviceSelectorFilter[];
}

export interface DeviceSelectorFilter {
  integration?: string;
  manufacturer?: string;
  model?: string;
}

export interface AreaSelector {
  device?: DeviceSelectorFilter | DeviceSelectorFilter[];
  entity?: EntitySelectorFilter | EntitySelectorFilter[];
  multiple?: boolean;
}

export interface TargetSelector {
  entity?: EntitySelectorFilter | EntitySelectorFilter[];
  device?: DeviceSelectorFilter | DeviceSelectorFilter[];
}

export interface TextSelector {
  multiline?: boolean;
  type?: "text" | "password" | "email" | "url" | "number" | "search" | "tel";
  prefix?: string;
  suffix?: string;
  autocomplete?: string;
  multiple?: boolean;
}

export interface NumberSelector {
  min?: number;
  max?: number;
  step?: number | "any";
  unit_of_measurement?: string;
  mode?: "box" | "slider";
}

export type BooleanSelector = Record<string, never>; // No additional properties

export interface SelectSelector {
  options: SelectOption[] | string[];
  multiple?: boolean;
  custom_value?: boolean;
  mode?: "dropdown" | "list";
  translation_key?: string;
  sort?: boolean;
}

export interface SelectOption {
  value: string;
  label: string;
}

export type TimeSelector = Record<string, never>; // No additional properties

export type DateSelector = Record<string, never>; // No additional properties

export type DatetimeSelector = Record<string, never>; // No additional properties

export interface DurationSelector {
  enable_day?: boolean;
}

export type ColorRgbSelector = Record<string, never>; // No additional properties

export interface ColorTempSelector {
  min?: number;
  max?: number;
  min_mireds?: number;
  max_mireds?: number;
  unit?: "kelvin" | "mired";
}

export interface IconSelector {
  placeholder?: string;
}

export type TemplateSelector = Record<string, never>; // No additional properties

export type ObjectSelector = Record<string, never>; // No additional properties

export type ActionSelector = Record<string, never>; // No additional properties

export interface ServiceField {
  name?: string;
  description?: string;
  required?: boolean;
  advanced?: boolean;
  default?: unknown;
  example?: unknown;
  selector?: ServiceSelector;
}

export interface ServiceSchema {
  name?: string;
  description?: string;
  target?: TargetSelector;
  fields?: Record<string, ServiceField>;
}

export interface HassServices {
  [domain: string]: {
    [service: string]: ServiceSchema;
  };
}

export interface ParsedService {
  domain: string;
  service: string;
  fullName: string;
}

export function parseService(serviceString: string): ParsedService | null {
  const parts = serviceString.split(".");
  if (parts.length !== 2) return null;
  return {
    domain: parts[0],
    service: parts[1],
    fullName: serviceString,
  };
}
