function WeatherCard({ data }) {
  const {
    name,
    sys: { country },
    main: { temp, humidity, feels_like },
    weather: [{ description, icon }],
    wind: { speed },
    visibility,
  } = data;

  return (
    <div className="weather-card">
      <div className="weather-location">
        <h2>{name}</h2>
        <span>{country}</span>
      </div>

      <div className="weather-main">
        <img
          className="weather-icon"
          src={`https://openweathermap.org/img/wn/${icon}@4x.png`}
          alt={description}
        />
        <span className="weather-temp">{Math.round(temp)}°C</span>
      </div>

      <p className="weather-desc">{description}</p>
      <p className="weather-feels">Feels like {Math.round(feels_like)}°C</p>

      <div className="weather-details">
        <div className="detail-item">
          <p className="detail-label">Humidity</p>
          <p className="detail-value">{humidity}%</p>
        </div>
        <div className="detail-item">
          <p className="detail-label">Wind</p>
          <p className="detail-value">{speed} m/s</p>
        </div>
        <div className="detail-item">
          <p className="detail-label">Visibility</p>
          <p className="detail-value">{(visibility / 1000).toFixed(1)} km</p>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
