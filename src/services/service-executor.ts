import { HomeAssistant, HassServiceTarget } from "../types/hass";

export async function executeService(
  hass: HomeAssistant,
  domain: string,
  service: string,
  serviceData?: Record<string, unknown>,
  target?: HassServiceTarget
): Promise<void> {
  // Filter out undefined values from service data
  const cleanedData = serviceData
    ? Object.fromEntries(
        Object.entries(serviceData).filter(([, v]) => v !== undefined && v !== null && v !== "")
      )
    : undefined;

  await hass.callService(domain, service, cleanedData, target);
}
