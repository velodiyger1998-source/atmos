import type { Weather } from "../types/weather.types";

export const citiesWeather: Weather[] = [
  {
    city: "Weiden",
    temperature: 12,
    isDay: false,
    humidity: 72,
    windSpeed: 15,
    pressure: 1013,
  },
  {
    city: "München",
    temperature: 8,
    isDay: true,
    humidity: 65,
    windSpeed: 20,
    pressure: 1020,
  },
  {
    city: "Berlin",
    temperature: 14,
    isDay: true,
    humidity: 55,
    windSpeed: 17,
    pressure: 1010,
  },
];
