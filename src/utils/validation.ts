import { ServiceSchema, ServiceField } from "../types/service";
import { HassServiceTarget } from "../types/hass";

export interface ValidationResult {
  valid: boolean;
  missingFields: string[];
}

export function validateFormData(
  schema: ServiceSchema,
  formData: Record<string, unknown>,
  target: HassServiceTarget
): ValidationResult {
  const missingFields: string[] = [];

  // Check if target is required
  if (schema.target && !hasValidTarget(target)) {
    missingFields.push("target");
  }

  // Check required fields
  const fields = schema.fields || {};
  for (const [fieldName, field] of Object.entries(fields)) {
    if (field.required && !isFieldValid(formData[fieldName])) {
      missingFields.push(field.name || fieldName);
    }
  }

  return {
    valid: missingFields.length === 0,
    missingFields,
  };
}

function hasValidTarget(target: HassServiceTarget): boolean {
  return !!(
    (target.entity_id && target.entity_id.length > 0) ||
    (target.device_id && target.device_id.length > 0) ||
    (target.area_id && target.area_id.length > 0) ||
    (target.floor_id && target.floor_id.length > 0) ||
    (target.label_id && target.label_id.length > 0)
  );
}

function isFieldValid(value: unknown): boolean {
  if (value === undefined || value === null) return false;
  if (typeof value === "string" && value.trim() === "") return false;
  if (Array.isArray(value) && value.length === 0) return false;
  return true;
}

export function getRequiredFields(schema: ServiceSchema): string[] {
  const required: string[] = [];

  if (schema.target) {
    required.push("target");
  }

  const fields = schema.fields || {};
  for (const [fieldName, field] of Object.entries(fields)) {
    if (field.required) {
      required.push(field.name || fieldName);
    }
  }

  return required;
}
