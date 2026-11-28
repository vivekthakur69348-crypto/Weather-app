import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ErrorMessage from "./components/ErrorMessage";
import Loading from "./components/Loading";

const API_KEY = "c9b237e5e1926becd9f72e0c5cf3e81b";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async (city) => {
    setError(null);
    setLoading(true);
    setWeather(null);

    try {
      const response = await fetch(
        `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`,
      );

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("City not found! Please check the spelling.");
        }
        if (response.status === 401) {
          throw new Error(
            "Invalid API key! Check your OpenWeatherMap API key.",
          );
        }
        throw new Error("Something went wrong. Please try again.");
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>🌤️ Weather App</h1>
          <p>Search any city to get current weather</p>
        </header>

        <SearchBar onSearch={fetchWeather} />

        {loading && <Loading />}
        {error && <ErrorMessage message={error} />}
        {weather && <WeatherCard data={weather} />}

        <footer className="footer">
          <p>
            Built by <strong>Vivek Thakur</strong> | Powered by OpenWeatherMap
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
