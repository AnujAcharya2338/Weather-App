import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";

function App() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSearch() {
    if (!city.trim()) return;

    setLoading(true);
    setError(null);
    setWeatherData(null);

    try {
      // Step 1: Get coordinates from city name
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
      );
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        setError("City not found. Please try another name.");
        return;
      }

      const { latitude, longitude, name, country } = geoData.results[0];

      // Step 2: Get weather using coordinates
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weathercode,windspeed_10m`
      );
      const weather = await weatherRes.json();

      const current = weather.current;

      setWeatherData({
        city: `${name}, ${country}`,
        temperature: current.temperature_2m,
        humidity: current.relative_humidity_2m,
        windspeed: current.windspeed_10m,
        description: getWeatherDescription(current.weathercode),
      });

    } catch (err) {
      setError("Something went wrong. Please check your connection.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-indigo-600 flex flex-col items-center justify-center px-4">
      <h1 className="text-white text-4xl font-bold mb-8">Weather App</h1>
      <SearchBar
        city={city}
        onCityChange={setCity}
        onSearch={handleSearch}
      />

      {loading && (
        <p className="text-white mt-8 text-lg animate-pulse">Fetching weather...</p>
      )}

      {error && (
        <p className="text-red-200 mt-8 text-lg">{error}</p>
      )}

      <WeatherCard data={weatherData} />
    </div>
  );
}

// Converts Open-Meteo weather code to a readable description
function getWeatherDescription(code) {
  const codes = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Foggy",
    48: "Icy fog",
    51: "Light drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    71: "Slight snow",
    73: "Moderate snow",
    75: "Heavy snow",
    80: "Slight showers",
    81: "Moderate showers",
    82: "Violent showers",
    95: "Thunderstorm",
    99: "Thunderstorm with hail",
  };
  return codes[code] ?? "Unknown";
}

export default App;