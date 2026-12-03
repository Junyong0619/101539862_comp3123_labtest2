function WeatherCard({ weather }){
    return (
    <div className="card">
        <h1>{weather.name}, {weather.sys.country}</h1>
        <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt={weather.weather[0].description} />
        <p className="temp">{Math.round(weather.main.temp)} °C</p>
        <p className="description">{weather.weather[0].description}</p>
        <div className="details">
            <div className="detail">
            <span>Feels like: </span>
            <strong>{Math.round(weather.main.feels_like)} °C</strong>
            </div>

            <div className="detail">
                <span>Min / Max: </span>
                <strong>{Math.round(weather.main.temp_min)} / {Math.round(weather.main.temp_max)} °C</strong>
            </div>

            <div className="detail">
                <span>Humidity: </span>
                <strong>{weather.main.humidity} %</strong>
            </div>

            <div className="detail">
                <span>Pressure: </span>
                <strong>{weather.main.pressure} hPa</strong>
            </div>

            <div className="detail">
                <span>Wind: </span>
                <strong>{weather.wind.speed} m/s</strong>
            </div>

            <div className="detail">
                <span>Visibility: </span>
                <strong>{weather.visibility / 1000} km</strong>
            </div>

            <div className="detail">
                <span>Clouds: </span>
                <strong>{weather.clouds.all} %</strong>
            </div>

            <div className="detail">
                <span>Sunrise: </span>
                <strong>{new Date((weather.sys.sunrise + weather.timezone) * 1000).toLocaleTimeString('en-US', {timeZone: 'UTC'})}</strong>
            </div>

            <div className="detail">
                <span>Sunset: </span>
                <strong>{new Date((weather.sys.sunset + weather.timezone) * 1000).toLocaleTimeString('en-US', {timeZone: 'UTC'})}</strong>
            </div>

        </div>
        
    </div>
)
}

export default WeatherCard
