import WeatherCard from "../../features/weather/components/WeatherCard/WeatherCard";
import { citiesWeather } from "../../features/weather/mocks/weather.mock";

interface DashboardProps {
  search: string;
}

function Dashboard({ search }: DashboardProps) {
  const filteredCities = citiesWeather.filter((weather) =>
    weather.city.toLowerCase().includes(search.toLowerCase().trim()),
  );

  return (
    <section className="mx-auto max-w-7xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>

        <p className="mt-2 text-slate-400">Weather overview for your cities</p>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {filteredCities.map((weather) => (
          <WeatherCard key={weather.city} weather={weather} />
        ))}
      </div>
      {filteredCities.length === 0 && (
        <div className="rounded-2xl border border-blue-900/40 bg-[#11213A] p-12 text-center">
          <h2 className="text-xl font-semibold text-white">No cities found</h2>

          <p className="mt-2 text-sm text-slate-400">
            Try searching for another city.
          </p>
        </div>
      )}
    </section>
  );
}

export default Dashboard;
