import { useState, useEffect } from 'react'
import SearchBar from './components/SearchBar.jsx'
import WeatherCard from './components/WeatherCard.jsx'
import Loader from './components/Loader.jsx'
import ErrorMessage from './components/ErrorMessage.jsx'

function App() {
  // ---- STATE ----
  // `city` is the place we're currently showing weather for.
  // Changing it re-triggers the fetch (see useEffect below).
  const [city, setCity] = useState('London')

  // `weather` holds the data we get back from the API (null until it arrives).
  const [weather, setWeather] = useState(null)

  // `status` tracks which of three screens to show:
  // 'loading' -> spinner, 'error' -> message, 'success' -> the weather card.
  const [status, setStatus] = useState('loading')

  // `error` holds a human-friendly message when something goes wrong.
  const [error, setError] = useState('')

  // ---- DATA FETCHING ----
  // This effect runs once on first render, then again every time `city` changes.
  useEffect(() => {
    // A useEffect callback can't itself be `async`, so we define an async
    // function inside it and then call it.
    async function fetchWeather() {
      setStatus('loading')
      setError('')

      try {
        // STEP 1: turn the city name into latitude/longitude (geocoding).
        const geoUrl =
          'https://geocoding-api.open-meteo.com/v1/search' +
          `?name=${encodeURIComponent(city)}&count=1`
        const geoRes = await fetch(geoUrl)
        if (!geoRes.ok) throw new Error('Could not reach the location service.')
        const geoData = await geoRes.json()

        // If the API returns no results, the city name wasn't recognised.
        if (!geoData.results || geoData.results.length === 0) {
          throw new Error(`No place called "${city}" was found.`)
        }
        const place = geoData.results[0]

        // STEP 2: use those coordinates to fetch the current weather.
        const weatherUrl =
          'https://api.open-meteo.com/v1/forecast' +
          `?latitude=${place.latitude}&longitude=${place.longitude}` +
          '&current=temperature_2m,apparent_temperature,relative_humidity_2m,' +
          'wind_speed_10m,weather_code,is_day'
        const weatherRes = await fetch(weatherUrl)
        if (!weatherRes.ok) throw new Error('Could not load the weather.')
        const weatherData = await weatherRes.json()

        // Merge the place details with the weather readings into one object.
        setWeather({
          place: place.name,
          country: place.country,
          ...weatherData.current,
        })
        setStatus('success')
      } catch (err) {
        // Any throw above lands here. We show the message to the user.
        setError(err.message)
        setStatus('error')
      }
    }

    fetchWeather()
  }, [city]) // <-- the "dependency array": re-run the effect when `city` changes

  // Pick a day or night background based on the API's is_day flag.
  // Defaults to 'day' before any data has loaded.
  const timeOfDay = weather?.is_day === 0 ? 'night' : 'day'

  return (
    <div className="app" data-time={timeOfDay}>
      <div className="app__inner">
        <h1 className="app__title">Skycast</h1>

        {/* SearchBar reports the typed city back up to us */}
        <SearchBar onSearch={setCity} />

        {/* Show exactly one of these based on status */}
        {status === 'loading' && <Loader />}
        {status === 'error' && <ErrorMessage message={error} />}
        {status === 'success' && weather && <WeatherCard weather={weather} />}
      </div>
    </div>
  )
}

export default App
