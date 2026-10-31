import { CloudSun } from "lucide-react";
import { fetchWeather, type Weather } from "../api/weather";
import Card from "../components/Card";
import { useAsync } from "../hooks/useAsync";
import { describeWeather } from "../utils/weatherCondition";

const REFRESH_MS = 10 * 60 * 1000;

export default function WeatherCard() {
  const state = useAsync(fetchWeather, REFRESH_MS);

  return (
    <Card title="Wetter" icon={CloudSun}>
      {state.status === "loading" && <p className="muted">Lade …</p>}
      {state.status === "error" && <p className="muted">{state.error}</p>}
      {state.status === "success" && <WeatherContent weather={state.data} />}
    </Card>
  );
}

function WeatherContent({ weather }: { weather: Weather }) {
  const { current } = weather;
  const { label, icon: Icon } = describeWeather(current);

  return (
    <>
      <div className="weather-main">
        <div className="stat">
          <span className="value">{Math.round(current.temperature)}°C</span>
          <span className="muted">{label}</span>
        </div>
        <Icon size={40} strokeWidth={1.25} className="weather-icon" />
      </div>
      <dl className="facts">
        <div>
          <dt>Bewölkung</dt>
          <dd>{current.cloudCover} %</dd>
        </div>
        <div>
          <dt>Regen</dt>
          <dd>{current.rain} mm</dd>
        </div>
        <div>
          <dt>Schnee</dt>
          <dd>{current.snowfall} cm</dd>
        </div>
      </dl>
    </>
  );
}
