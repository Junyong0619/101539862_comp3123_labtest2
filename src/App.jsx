import { useState, useEffect } from 'react'
import axios from 'axios'
import sampleWeather from '../sample/weather_api_output.json'
import './App.css'


function App() {
  const [weather, setWeather] = useState(sampleWeather)
  const [city] = useState('Toronto')

  useEffect(() => {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_OWM_API_KEY}`
    axios.get(url)
      .then((res) => setWeather(res.data))
      .catch((err) => console.error(err))
  }, [city])

  return (
    <div>
      <h1>{weather.name}, {weather.sys.country}</h1>
      <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt={weather.weather[0].description} />
      <p>{weather.main.temp} °C</p>
      <p>{weather.weather[0].description}</p>
    </div>
  )
}

export default App