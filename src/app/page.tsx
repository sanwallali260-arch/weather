"use client";

import { useState, useEffect } from "react";

export default function WeatherPage() {
  const [weather, setWeather] = useState<any>(null);

  useEffect(() => {
    // Example: Open-Meteo API (free, no API key)
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=40.71&longitude=-74.01&current_weather=true"
    )
      .then((res) => res.json())
      .then((data) => setWeather(data.current_weather));
  }, []);

  return (
    <section className="max-w-xl mx-auto text-center p-6 bg-white rounded-lg shadow">
      <h1 className="text-3xl font-bold text-blue-700 mb-4">
        🌦️ Current Weather
      </h1>

      {weather ? (
        <div>
          <p className="text-lg">📍 Location: New York</p>
          <p className="text-2xl font-semibold">
            🌡️ {weather.temperature}°C
          </p>
          <p className="text-gray-600">💨 Wind: {weather.windspeed} km/h</p>
        </div>
      ) : (
        <p className="text-gray-500">Loading weather...</p>
      )}
    </section>
  );
}
