import { Routes, Route } from "react-router";

import Dashboard from "../../pages/Dashboard/Dashboard";
import Forecast from "../../pages/Forecast/Forecast";
import WeatherMap from "../../pages/WeatherMap/WeatherMap";
import Compare from "../../pages/Compare/Compare";
import Favorites from "../../pages/Favorites/Favorites";
import AirQuality from "../../pages/AirQuality/AirQuality";
import Settings from "../../pages/Settings/Settings";
import NotFound from "../../pages/NotFound/NotFound";

interface AppRouterProps {
  search: string;
}

function AppRouter({ search }: AppRouterProps) {
  return (
    <Routes>
      <Route path="/" element={<Dashboard search={search} />} />
      <Route path="/forecast" element={<Forecast />} />
      <Route path="/map" element={<WeatherMap />} />
      <Route path="/compare" element={<Compare />} />
      <Route path="/favorites" element={<Favorites />} />
      <Route path="/air-quality" element={<AirQuality />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRouter;
