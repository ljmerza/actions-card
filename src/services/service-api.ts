import { HomeAssistant } from "../types/hass";
import { HassServices, ServiceSchema } from "../types/service";

export async function getServices(hass: HomeAssistant): Promise<HassServices> {
  return hass.callWS<HassServices>({ type: "get_services" });
}

export function getServiceSchema(
  services: HassServices,
  domain: string,
  service: string
): ServiceSchema | null {
  return services[domain]?.[service] || null;
}

export function filterServices(
  services: HassServices,
  allowedServices: string[]
): HassServices {
  const filtered: HassServices = {};

  for (const serviceString of allowedServices) {
    const [domain, service] = serviceString.split(".");
    if (domain && service && services[domain]?.[service]) {
      if (!filtered[domain]) {
        filtered[domain] = {};
      }
      filtered[domain][service] = services[domain][service];
    }
  }

  return filtered;
}
