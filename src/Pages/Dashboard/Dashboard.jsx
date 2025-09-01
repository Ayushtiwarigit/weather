import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchWeatherByCity } from "../../redux/Slice/weatherSlice";
import "./Dashboard.css";
import TemperatureChart from "../TemperatureChart/TemperatureChart";
import WeatherChatBot from "../WeatherChatBot/WeatherChatBot";
import weatherlogo from "../../assets/weatherlogo.png";

const AnimatedWeather = ({ condition }) => {
  const getWeatherAnimation = (cond) => {
    const condition = cond.toLowerCase();
    if (
      condition.includes("snow") ||
      condition.includes("blizzard") ||
      condition.includes("sleet")
    ) {
      return (
        <div className="weather-animation-container">
          <div className="main-icon animate-snow-icon">❄️</div>
          <div className="snow-container">
            {[...Array(20)].map((_, i) => (
              <div key={i} className={`snowflake snowflake-${i % 5}`}>
                ❄
              </div>
            ))}
          </div>
        </div>
      );
    }
    if (
      condition.includes("rain") ||
      condition.includes("drizzle") ||
      condition.includes("shower")
    ) {
      return (
        <div className="weather-animation-container">
          <div className="main-icon animate-rain-icon">🌧️</div>
          <div className="rain-container">
            {[...Array(15)].map((_, i) => (
              <div key={i} className={`raindrop raindrop-${i % 3}`}></div>
            ))}
          </div>
        </div>
      );
    }
    if (
      condition.includes("thunder") ||
      condition.includes("storm") ||
      condition.includes("lightning")
    ) {
      return (
        <div className="weather-animation-container">
          <div className="main-icon animate-thunder">⛈️</div>
          <div className="lightning-flash"></div>
        </div>
      );
    }
    if (
      condition.includes("sun") ||
      condition.includes("clear") ||
      condition.includes("bright")
    ) {
      return (
        <div className="weather-animation-container">
          <div className="main-icon animate-sun">☀️</div>
          <div className="sun-rays">
            {[...Array(8)].map((_, i) => (
              <div key={i} className={`sun-ray ray-${i}`}></div>
            ))}
          </div>
        </div>
      );
    }
    if (
      condition.includes("fog") ||
      condition.includes("mist") ||
      condition.includes("haze")
    ) {
      return (
        <div className="weather-animation-container">
          <div className="main-icon animate-fog">🌫️</div>
          <div className="fog-container">
            {[...Array(5)].map((_, i) => (
              <div key={i} className={`fog-layer fog-layer-${i}`}></div>
            ))}
          </div>
        </div>
      );
    }
    if (
      condition.includes("cloud") ||
      condition.includes("overcast") ||
      condition.includes("partly")
    ) {
      return (
        <div className="weather-animation-container">
          <div className="main-icon animate-cloud">☁️</div>
          <div className="cloud-movement">
            <div className="cloud-small cloud-1"></div>
            <div className="cloud-small cloud-2"></div>
            <div className="cloud-small cloud-3"></div>
          </div>
        </div>
      );
    }
    if (
      condition.includes("wind") ||
      condition.includes("breezy") ||
      condition.includes("gusty")
    ) {
      return (
        <div className="weather-animation-container">
          <div className="main-icon animate-wind">💨</div>
          <div className="wind-lines">
            {[...Array(6)].map((_, i) => (
              <div key={i} className={`wind-line wind-line-${i}`}></div>
            ))}
          </div>
        </div>
      );
    }
    return (
      <div className="weather-animation-container">
        <div className="main-icon animate-cloud">⛅</div>
      </div>
    );
  };
  return (
    <div className="weather-display">{getWeatherAnimation(condition)}</div>
  );
};

const Dashboard = () => {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.weather);
  const [searchCity, setSearchCity] = useState("Indore");
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    if (!data && !loading) {
      dispatch(fetchWeatherByCity("Indore"));
    }
  }, [dispatch, data, loading]);

  const handleInputChange = async (e) => {
    const value = e.target.value;
    setSearchCity(value);
    if (value.length >= 2) {
      try {
        const res = await fetch(
          `http://api.weatherapi.com/v1/search.json?key=63856b672a6a47d29fb113149252306&q=${value}`
        );
        const result = await res.json();
        setSuggestions(result || []);
      } catch (err) {
        console.error("Autocomplete error:", err);
      }
    } else {
      setSuggestions([]);
    }
  };

  const handleSuggestionClick = (cityName) => {
    setSearchCity(cityName);
    setSuggestions([]);
    dispatch(fetchWeatherByCity(cityName));
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchCity.trim()) {
      dispatch(fetchWeatherByCity(searchCity));
      setSuggestions([]);
    }
  };

  const WeatherLoader = () => (
    <div className="weather-loader">
      <div className="loader-icon animate-spin-slow">☀️</div>
      <p>Fetching weather...</p>
    </div>
  );

  const getWeatherIcon = (condition) => {
    const cond = condition.toLowerCase();
    if (cond.includes("snow"))
      return <span className="small-icon animate-pulse">❄️</span>;
    if (cond.includes("sun") || cond.includes("clear"))
      return <span className="small-icon animate-spin-slow">☀️</span>;
    if (cond.includes("cloud"))
      return <span className="small-icon animate-float">☁️</span>;
    if (cond.includes("rain"))
      return <span className="small-icon animate-bounce">🌧️</span>;
    if (cond.includes("thunder"))
      return <span className="small-icon animate-flash">⛈️</span>;
    if (cond.includes("fog") || cond.includes("mist"))
      return <span className="small-icon animate-fade">🌫️</span>;
    if (cond.includes("wind"))
      return <span className="small-icon animate-sway">💨</span>;
    return <span className="small-icon animate-pulse">⛅</span>;
  };

  return (
    <>
      <div className="dashboard">
        <header className="navbar">
          <div className="navbar-brand d-flex align-items-center gap-2">
            <img
              src={weatherlogo}
              alt="Weather India Logo"
              className="weather-logo ms-2"
            />
            <span className="fw-bold fs-5">India Weather</span>
          </div>
          <form
            className="search-form position-relative"
            onSubmit={handleSearchSubmit}
          >
            <input
              type="text"
              placeholder="Search city"
              value={searchCity}
              onChange={handleInputChange}
              className="search-input me-2"
            />
            <button type="submit" className="search-button me-3">
              Search
            </button>
            {suggestions.length > 0 && (
              <ul className="autocomplete-suggestions">
                {suggestions.map((sugg, idx) => (
                  <li
                    key={idx}
                    onClick={() => handleSuggestionClick(sugg.name)}
                  >
                    {sugg.name}, {sugg.region}, {sugg.country}
                  </li>
                ))}
              </ul>
            )}
          </form>
        </header>
        <div className="container">
          {loading && <WeatherLoader />}
          {!loading && error && <p>Error: {error}</p>}
          {!loading && data && (
            <>
              <div className="main-weather-card">
                <div className="weather-info">
                  <h2 className="location text-dark fw-bold">
                    {data.city}, {data.region}
                  </h2>
                  <div className="temperature-row">
                    <span className="temperature text-danger">
                      {data.temperature}°C
                    </span>
                    <span className="condition-icon">
                      {getWeatherIcon(data.condition)}
                    </span>
                  </div>
                  <p className="condition-text">
                    {data.condition} | Feels like {data.feelsLike}°C
                  </p>
                  {Array.isArray(data.forecast) && data.forecast.length > 0 && (
                    <p className="range-text">
                      Today's Range: {data.forecast[0].high}° /{" "}
                      {data.forecast[0].low}°
                    </p>
                  )}
                </div>
                <div className="weather-animation">
                  <AnimatedWeather condition={data.condition} />
                </div>
              </div>
              <div className="metrics-grid">
                <div className="metric-card">
                  <div className="metric-icon">💧</div>
                  <div className="metric-label text-dark fw-bold">Humidity</div>
                  <div className="metric-value">{data.humidity}%</div>
                </div>
                <div className="metric-card">
                  <div className="metric-icon">💨</div>
                  <div className="metric-label text-dark fw-bold">
                    Wind Speed
                  </div>
                  <div className="metric-value">{data.windSpeed} km/h</div>
                </div>
                <div className="metric-card">
                  <div className="metric-icon">👁️</div>
                  <div className="metric-label text-dark fw-bold">
                    Visibility
                  </div>
                  <div className="metric-value">{data.visibility} km</div>
                </div>
                <div className="metric-card">
                  <div className="metric-icon">🌡️</div>
                  <div className="metric-label text-dark fw-bold">Pressure</div>
                  <div className="metric-value">{data.pressure} hPa</div>
                </div>
                <div className="metric-card">
                  <div className="metric-icon">🔆</div>
                  <div className="metric-label text-dark fw-bold">UV Index</div>
                  <div className="metric-value">{data.uvIndex}</div>
                </div>
                <div className="metric-card">
                  <div className="metric-icon">🔥</div>
                  <div className="metric-label text-dark fw-bold">
                    Feels Like
                  </div>
                  <div className="metric-value">{data.feelsLike}°C</div>
                </div>
              </div>
              {Array.isArray(data.forecast) && (
                <div className="forecast-card">
                  <div className="forecast-header">
                    <h3 className="text-dark fw-bold">5-Day Forecast</h3>
                  </div>
                  <div className="forecast-grid">
                    {data.forecast.map((day, index) => (
                      <div key={index} className="forecast-item">
                        <div className="forecast-day text-dark fw-bold">
                          {day.day}
                        </div>
                        <div className="forecast-icon text-dark fw-bold">
                          {getWeatherIcon(day.condition)}
                        </div>
                        <div className="forecast-condition text-dark fw-bold">
                          {day.condition}
                        </div>
                        <div className="forecast-temp">
                          <span className="high text-dark fw-bold">
                            {day.high}°
                          </span>
                          <span className="low text-dark fw-bold">
                            {day.low}°
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {Array.isArray(data.forecast) && data.forecast.length > 0 && (
                <div className="mt-4 mb-4">
                  <TemperatureChart forecast={data.forecast} />
                </div>
              )}
            </>
          )}
        </div>
      </div>
      <WeatherChatBot />
      <footer className="footer mt-4 py-3 text-center">
        <p className="mb-0">
          &copy; {new Date().getFullYear()} India Weather. Made ❤️ by Ayush
        </p>
      </footer>
    </>
  );
};

export default Dashboard;
