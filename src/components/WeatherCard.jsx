function WeatherCard({ weather }){
    return (
    <div className="card">
        <h2>{weather.name}, {weather.sys.country}</h2>
        <p className="date">{new Date((weather.dt + weather.timezone) * 1000)
        .toLocaleDateString('en-US', 
        {timeZone: 'UTC', weekday: 'long', month: 'short', day: 'numeric'
        })} </p>
        <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt={weather.weather[0].description} />
        <p className="temp">{Math.round(weather.main.temp)} °C</p>
        <p className="description">{weather.weather[0].description}</p>
        <div className="details">
            <div className="detail">
            <span>Feels like </span>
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
                <strong>{weather.wind.speed} m/s , {weather.wind.deg}°</strong>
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
                <span>Sunrise / Sunset: </span>
                <strong>{new Date((weather.sys.sunrise + weather.timezone) * 1000).toLocaleTimeString('en-US', {timeZone: 'UTC'})}</strong>
                <strong>{new Date((weather.sys.sunset + weather.timezone) * 1000).toLocaleTimeString('en-US', {timeZone: 'UTC'})}</strong>
            </div>

            <div className="detail">
                <span>Coordinates: </span>
                <strong>{weather.coord.lat}, {weather.coord.lon}</strong>
            </div>

            <div className="detail">
                <span>Sea / Ground level </span>
                <strong>{weather.main.sea_level} / {weather.main.grnd_level} hPa</strong>
            </div>

        </div>
        
    </div>
)
}

export default WeatherCard
