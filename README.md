# Weather App - COMP3123 Lab Test 2

Student ID: 101539862
Name: Junyong Choi

This is a simple React app that displays the current weather for a given city. It shows the weather for Toronto by default, and you can check the weather for other cities by entering them into the search bar.

## Live demo

https://101539862-comp3123-labtest2.vercel.app

## Features

- Displays the current weather in Toronto upon page load.
- Allows searching by city name (search triggers automatically once you stop typing).
- Weather icons, provided by OpenWeatherMap, update based on current weather conditions.
- The background theme changes with the weather condition (clear, clouds, rain, snow, thunderstorm, mist).
- Displays the date, temperature, weather description, "feels like" temperature, minimum/maximum temperatures, humidity, pressure (also sea level and ground level), wind speed and direction, visibility, cloud cover, coordinates, and sunrise/sunset times.
- The date, sunrise and sunset times are shown based on the local time of the searched city.
- Displays a "City not found" message if a search is performed for a city that does not exist.

## Tech used

| Tool | Where it is used |
|---|---|
| React (Vite) | Function components with `useState`, `useEffect`, `useRef` and props |
| axios | Calls the weather API in `App.jsx` |
| RxJS | `Subject` with `debounceTime`, `filter` and `distinctUntilChanged` in `SearchBar.jsx` |
| CSS | Gradient background, card layout, grid for the details, Poppins font from Google Fonts |

## Components

- `App.jsx` - Manages state (`weather`, `city`, `error`) and triggers an API call whenever the `city` value changes.
- `components/SearchBar.jsx` - Functions as an input field. It passes user-entered text to an RxJS `Subject`; if no further input occurs for 600ms after the last keystroke, it invokes `onSearch` (a prop passed down from `App`).
- `components/WeatherCard.jsx` - Receives a `weather` object as a prop and displays it on the screen.

## API

I used the OpenWeatherMap Current Weather Data API.

```
GET https://api.openweathermap.org/data/2.5/weather?q={city}&units=metric&appid={API key}
```

Icons come from `https://openweathermap.org/img/wn/{icon}@2x.png`.

## Setup

1. Clone the repository

   ```
   git clone https://github.com/Junyong0619/101539862_comp3123_labtest2.git
   cd 101539862_comp3123_labtest2
   ```

2. Install the packages

   ```
   npm install
   ```

3. Copy `.env.example` to `.env` and put your OpenWeatherMap API key in it

   ```
   VITE_OWM_API_KEY=your_openweathermap_api_key
   ```

4. Start the app

   ```
   npm run dev
   ```

5. Open local server >> http://localhost:5173

## Screenshots

### Deployed on Vercel

![Deployed app on Vercel](screenshots/06-deployed-vercel.png)

### Running on localhost

![localhost page](screenshots/05-localhost.png)

### Default city (Toronto) - clouds theme

![Default city (Toronto)](screenshots/01-home-toronto.png)

### Searching for Sydney - clear theme

![Searching for Sydney (clear sky)](screenshots/02-search-sydney.png)

### Searching for Seattle - rain theme

![Searching for Seattle (rain)](screenshots/03-search-seattle.png)

### Searching for Moscow - snow theme

![Searching for Moscow (snow)](screenshots/07-search-moscow.png)

### City not found

![City not found (error)](screenshots/04-city-not-found.png)

## Notes and assumptions

- The API key is not included in the repository. Instead, it is retrieved via the `VITE_OWM_API_KEY` environment variable (defined in a `.env` file for local development, or configured as a separate environment variable in the Vercel environment).
- Temperatures are displayed in Celsius (`units=metric`).
- `sample/weather_api_output.json` contains sample response data provided for this exercise. The application uses this data as its initial state until an actual response is received.
- If a city cannot be found, the results from the last successful search remain displayed below the error message.
- A minimum of two characters must be entered to perform a search.
