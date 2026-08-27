# Skycast — React Weather App

Search any city and see its current weather: temperature, condition, "feels
like", humidity, and wind. The background shifts between **day and night**
depending on the local time at the place you searched.

Built as Day 4 of my MERN learning roadmap — my first app that talks to a
real API.

## Features

- Live weather for any city in the world
- Two-step API flow: city name → coordinates → weather
- Clear **loading**, **error**, and **success** states
- Day / night background driven by real API data
- No API key needed — works the moment you clone it

## API

Uses the free [Open-Meteo](https://open-meteo.com) API (no sign-up, no key):

- **Geocoding** — turns a city name into latitude/longitude
- **Forecast** — returns the current weather for those coordinates

## Tech

- React 18 (hooks)
- Vite
- Plain CSS (with CSS variables for day/night theming)
- The browser's built-in `fetch`

## React concepts practised

- `useEffect` to run code (the fetch) when the component loads and when the
  searched city changes
- The **dependency array** (`[city]`) that controls when an effect re-runs
- `async / await` with `fetch` for API calls
- Handling **loading / success / error** states with a single `status` value
- `try / catch` for error handling, including a "city not found" case
- Chaining two API calls (geocoding, then weather)
- Props to pass data down and callbacks up

## Project structure

```
src/
├── main.jsx                # boots React
├── App.jsx                 # state + the fetch logic (the important file)
├── weatherCodes.js         # maps weather codes to labels + icons
├── index.css               # styling + day/night themes
└── components/
    ├── SearchBar.jsx       # the city input
    ├── WeatherCard.jsx     # the result display
    ├── Loader.jsx          # spinner while fetching
    └── ErrorMessage.jsx    # shown when something goes wrong
```

## Run it locally

Needs [Node.js](https://nodejs.org) v18+.

```bash
npm install
npm run dev
# open the URL it prints (usually http://localhost:5173)
```

Build for production:

```bash
npm run build
npm run preview
```

## Ideas for later

- A 5-day forecast (Open-Meteo returns daily data too)
- Toggle between °C and °F
- Remember the last searched city
- Use the browser's geolocation to load your own city on start
