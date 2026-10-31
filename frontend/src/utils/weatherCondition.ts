import { Cloud, CloudMoon, CloudRain, CloudSnow, CloudSun, Moon, Sun, type LucideIcon } from "lucide-react";
import type { Weather } from "../api/weather";

export function describeWeather({ rain, snowfall, cloudCover, isDay }: Weather["current"]): {
  label: string;
  icon: LucideIcon;
} {
  if (snowfall > 0) return { label: "Schneefall", icon: CloudSnow };
  if (rain > 0) return { label: "Regen", icon: CloudRain };
  if (cloudCover > 70) return { label: "Bewölkt", icon: Cloud };
  if (cloudCover > 25) return { label: "Wolkig", icon: isDay ? CloudSun : CloudMoon };
  return { label: isDay ? "Klar" : "Klare Nacht", icon: isDay ? Sun : Moon };
}
