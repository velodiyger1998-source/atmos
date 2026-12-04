import type { Weather } from "../../types/weather.types";

interface WeatherCardProps {
  weather: Weather;
}

function WeatherCard({ weather }: WeatherCardProps) {
  return (
    <section className="rounded-2xl border border-blue-900/40 bg-[#11213A] p-6 shadow-xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">{weather.city}</h2>

          <p className="mt-2 text-4xl font-bold">{weather.temperature}°C</p>

          <p className="mt-2 text-sm text-slate-400">
            {weather.isDay ? "☀️ Day" : "🌙 Night"}
          </p>
        </div>

        <span className="text-5xl">{weather.isDay ? "☀️" : "🌙"}</span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl bg-[#1B3150] p-4">
          <p className="text-sm text-slate-400">Humidity</p>
          <p className="mt-2 font-semibold">{weather.humidity}%</p>
        </div>

        <div className="rounded-xl bg-[#1B3150] p-4">
          <p className="text-sm text-slate-400">Wind</p>
          <p className="mt-2 font-semibold">{weather.windSpeed} km/h</p>
        </div>

        <div className="rounded-xl bg-[#1B3150] p-4">
          <p className="text-sm text-slate-400">Pressure</p>
          <p className="mt-2 font-semibold">{weather.pressure} hPa</p>
        </div>
      </div>
    </section>
  );
}

export default WeatherCard;
