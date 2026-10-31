export type Weather = {
  timezone: string;
  current: {
    time: string;
    temperature: number;
    isDay: boolean;
    rain: number;
    snowfall: number;
    cloudCover: number;
  };
};

type WeatherDto = {
  timezone: string;
  current: {
    time: string;
    temperature_2m: number;
    is_day: number;
    rain: number;
    snowfall: number;
    cloud_cover: number;
  };
};

export async function fetchWeather(signal?: AbortSignal): Promise<Weather> {
  const res = await fetch("/api/weather", { signal });
  if (!res.ok) throw new Error(`Wetter nicht verfügbar (${res.status})`);
  const dto: WeatherDto = await res.json();

  return {
    timezone: dto.timezone,
    current: {
      time: dto.current.time,
      temperature: dto.current.temperature_2m,
      isDay: dto.current.is_day === 1,
      rain: dto.current.rain,
      snowfall: dto.current.snowfall,
      cloudCover: dto.current.cloud_cover,
    },
  };
}
