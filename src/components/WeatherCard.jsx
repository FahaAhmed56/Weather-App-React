import { describeWeather } from '../weatherCodes.js'

// Pure display component: it just renders whatever weather object it's given.
function WeatherCard({ weather }) {
  const condition = describeWeather(weather.weather_code)

  return (
    <section className="card">
      <div className="card__place">
        <h2 className="card__city">{weather.place}</h2>
        <p className="card__country">{weather.country}</p>
      </div>

      <div className="card__main">
        <span className="card__icon" role="img" aria-label={condition.label}>
          {condition.icon}
        </span>
        {/* Math.round keeps the number tidy (e.g. 17 instead of 17.3) */}
        <span className="card__temp">{Math.round(weather.temperature_2m)}°</span>
      </div>

      <p className="card__condition">{condition.label}</p>

      <div className="card__stats">
        <Stat label="Feels like" value={`${Math.round(weather.apparent_temperature)}°`} />
        <Stat label="Humidity" value={`${weather.relative_humidity_2m}%`} />
        <Stat label="Wind" value={`${Math.round(weather.wind_speed_10m)} km/h`} />
      </div>
    </section>
  )
}

// A tiny helper component so the three stats stay consistent.
function Stat({ label, value }) {
  return (
    <div className="stat">
      <span className="stat__value">{value}</span>
      <span className="stat__label">{label}</span>
    </div>
  )
}

export default WeatherCard
