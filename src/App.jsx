import { useState, useEffect } from "react";
import { useFavoritesStore } from "./store/useFavoritesStore";
import { useTheme } from "./context/ThemeContext";

function getWeatherEmoji(code) {
  if (code === 0) return "☀️";
  if (code >= 1 && code <= 3) return "⛅";
  if (code === 45 || code === 48) return "🌫️";
  if (code >= 51 && code <= 67) return "🌧️";
  if (code >= 71 && code <= 77) return "❄️";
  if (code >= 80 && code <= 82) return "🌦️";
  if (code >= 95 && code <= 99) return "⛈️";
  return "❓";
}

function App() {
  const [city, setCity] = useState("");
  const [place, setPlace] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { theme, toggleTheme } = useTheme();

  const favorites = useFavoritesStore((state) => state.favorites);
  const addFavorite = useFavoritesStore((state) => state.addFavorite);
  const removeFavorite = useFavoritesStore((state) => state.removeFavorite);

  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError("");

    const url = `${import.meta.env.VITE_GEO_URL}/search?name=${cityName}&count=1`;
    const response = await fetch(url);
    const data = await response.json();

    if (!data.results) {
      setError("City not found");
      setWeather(null);
      setLoading(false);
      return;
    }

    const found = data.results[0];

    const weatherUrl = `${import.meta.env.VITE_WEATHER_URL}/forecast?latitude=${found.latitude}&longitude=${found.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;
    const weatherResponse = await fetch(weatherUrl);
    const weatherData = await weatherResponse.json();

    setPlace(found);
    setWeather(weatherData.current);
    setLoading(false);
  };

  useEffect(() => {
    fetchWeather("Cairo");
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-sky-600 dark:from-gray-800 dark:to-gray-950 p-4 sm:p-6">
      {" "}
      <div className="w-full max-w-md md:max-w-xl mx-auto">
        <button
          onClick={toggleTheme}
          className="fixed top-6 right-7 w-12 h-12 rounded-full bg-white dark:bg-gray-700 shadow-lg border-2 border-transparent hover:border-black dark:hover:border-white transition text-xl flex items-center justify-center"
        >
          {theme === "light" ? "🌙" : "☀️"}
        </button>
        <h1 className="text-2xl sm:text-3xl font-bold text-center mt-22 text-sky-900 dark:text-white mb-8">
          Weather App
        </h1>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            className="flex-1 bg-white dark:bg-gray-800 dark:text-white dark:placeholder-gray-400 border border-sky-200 dark:border-gray-600 p-3 rounded-xl outline-none focus:ring-2 focus:ring-sky-400"
            placeholder="Enter a city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button
            onClick={() => fetchWeather(city)}
            className="bg-gradient-to-b from-sky-600 to-sky-500 border-2 border-transparent hover:border-black dark:hover:border-white transition text-white px-5 py-3 rounded-xl font-semibold"
          >
            Search
          </button>
        </div>

        {loading && (
          <p className="mt-6 text-center text-sky-800 dark:text-gray-300">
            Loading...
          </p>
        )}

        {error && (
          <p className="mt-6 text-center text-red-600 dark:text-red-400 font-medium">
            {error}
          </p>
        )}

        {!loading && weather && (
          <div className="mt-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 sm:p-6 text-center">
            <div className="text-6xl sm:text-7xl">
              {getWeatherEmoji(weather.weather_code)}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white mt-2">
              {place.name}, {place.country}
            </h2>
            <p className="text-4xl sm:text-5xl font-bold text-sky-600 dark:text-sky-400 my-3">
              {weather.temperature_2m}°C
            </p>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="bg-sky-50 dark:bg-gray-700 rounded-xl p-3">
                <p className="text-sm text-gray-500 dark:text-gray-300">
                  Humidity
                </p>
                <p className="font-semibold text-gray-800 dark:text-white">
                  {weather.relative_humidity_2m}%
                </p>
              </div>
              <div className="bg-sky-50 dark:bg-gray-700 rounded-xl p-3">
                <p className="text-sm text-gray-500 dark:text-gray-300">Wind</p>
                <p className="font-semibold text-gray-800 dark:text-white">
                  {weather.wind_speed_10m} km/h
                </p>
              </div>
            </div>

            <button
              onClick={() =>
                addFavorite({ name: place.name, country: place.country })
              }
              className="w-full mt-5 bg-gradient-to-b from-sky-600 to-sky-500 text-white border-2 border-transparent hover:border-black dark:hover:border-white transition rounded-xl py-2 font-semibold"
            >
              ⭐ Add to favorites
            </button>
          </div>
        )}

        <h3 className="mt-8 mb-3 text-lg font-bold text-olive-950 dark:text-white">
          Favorites
        </h3>

        {favorites.length === 0 && (
          <p className="text-sky-800 dark:text-gray-300">No favorites yet</p>
        )}

        <ul className="flex flex-wrap gap-2">
          {favorites.map((fav) => (
            <li
              key={fav.name}
              className="flex items-center gap-2 bg-white dark:bg-gray-800 dark:text-white rounded-full shadow px-3 py-1"
            >
              <button
                onClick={() => fetchWeather(fav.name)}
                className="hover:text-sky-600 dark:hover:text-sky-400"
              >
                {fav.name}, {fav.country}
              </button>
              <button
                onClick={() => removeFavorite(fav.name)}
                className="text-red-500 pl-6 pr-2 font-bold hover:text-red-800 dark:hover:text-red-400"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;