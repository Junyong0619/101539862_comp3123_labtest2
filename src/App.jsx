import { useState, useEffect } from 'react'
import axios from 'axios'
import sampleWeather from '../sample/weather_api_output.json'
import WeatherCard from './components/WeatherCard'
import './App.css'
import SearchBar from './components/SearchBar'


function App() {
  const [weather, setWeather] = useState(sampleWeather)
  const [city, setCity] = useState('Toronto')
  const [error, setError] = useState('')

  useEffect(() => {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_OWM_API_KEY}`
    axios.get(url)
      .then((res) => setWeather(res.data))
      .then(() => setError(''))
      .catch((err) => {console.error(err); setError('City not found')})
  }, [city])

  useEffect(() => {
    document.body.className =weather.weather[0].main.toLowerCase()
  }, [weather])

  return (
    <div className="app">
      <h1 className="title">Weather App</h1>
      <SearchBar onSearch={setCity} />
      {error && <p className="error">{error}</p>}
      <WeatherCard weather={weather} />
    </div>
  )
}

export default App