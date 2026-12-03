import { HomeAssistant } from "../types/hass";

export async function renderTemplate(
  hass: HomeAssistant,
  template: string
): Promise<string> {
  try {
    const result = await hass.callWS<string>({
      type: "render_template",
      template: template,
    });
    return result;
  } catch (err) {
    console.warn("Failed to render template:", template, err);
    return template;
  }
}

export async function renderTemplatesInObject(
  hass: HomeAssistant,
  obj: Record<string, unknown>
): Promise<Record<string, unknown>> {
  const result: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === "string" && isTemplate(value)) {
      result[key] = await renderTemplate(hass, value);
    } else if (typeof value === "object" && value !== null && !Array.isArray(value)) {
      result[key] = await renderTemplatesInObject(hass, value as Record<string, unknown>);
    } else {
      result[key] = value;
    }
  }

  return result;
}

export function isTemplate(value: string): boolean {
  // Check if string contains Jinja2 template syntax
  return value.includes("{{") || value.includes("{%");
}

export function hasTemplates(obj: Record<string, unknown>): boolean {
  for (const value of Object.values(obj)) {
    if (typeof value === "string" && isTemplate(value)) {
      return true;
    }
    if (typeof value === "object" && value !== null && !Array.isArray(value)) {
      if (hasTemplates(value as Record<string, unknown>)) {
        return true;
      }
    }
  }
  return false;
}
