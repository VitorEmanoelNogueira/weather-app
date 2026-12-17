import "./DayForecast.scss";
import WeatherIcon from "../WeatherIcon";

export default function DayForecast(props) {
    
    const formattedTime = Intl.DateTimeFormat("en-US", {
        weekday: "long",
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC"
    }).format(new Date(props.currentWeather.time + "Z"))

    return (
        <section className="c-day-forecast" aria-labelledby="day-forecast-title">

            <div className="c-day-forecast__overview">

                <div className="c-day-forecast__location-info">
                    <h2 className="c-day-forecast__location" id="day-forecast-title">Berlin, Germany</h2>

                    <time className="c-day-forecast__date" dateTime={props.currentWeather.time}>{formattedTime}</time>
                </div>

                <div className="c-day-forecast__weather">
                    <WeatherIcon className="c-day-forecast__climate-icon" code={props.currentWeather.weather_code} />

                    <span className="c-day-forecast__temperature">
                        {props.weatherFormatters.formatTemperature(props.currentWeather.temperature_2m)}
                        <span className="c-day-forecast__temperature-icon">°</span>
                    </span>
                </div>
            </div>

            <dl className="c-day-forecast__conditions">
                <div className="c-day-forecast__condition o-surface o-surface--bordered">
                    <dt className="c-day-forecast__condition-label">Feels Like</dt>
                    <dd className="c-day-forecast__condition-value">
                         {props.weatherFormatters.formatTemperature(props.currentWeather.apparent_temperature)}°
                    </dd>
                </div>

                <div className="c-day-forecast__condition o-surface o-surface--bordered">
                    <dt className="c-day-forecast__condition-label">Humidity</dt>
                    <dd className="c-day-forecast__condition-value">
                        {props.currentWeather.relative_humidity_2m}%
                    </dd>
                </div>

                <div className="c-day-forecast__condition o-surface o-surface--bordered">
                    <dt className="c-day-forecast__condition-label">Wind</dt>
                    <dd className="c-day-forecast__condition-value">
                        {props.weatherFormatters.formatSpeed(props.currentWeather.wind_speed_10m)}

                    </dd>
                </div>

                <div className="c-day-forecast__condition o-surface o-surface--bordered">
                    <dt className="c-day-forecast__condition-label">Precipitation</dt>
                    <dd className="c-day-forecast__condition-value">
                        {props.weatherFormatters.formatPrecipitation(props.currentWeather.precipitation)}
                    </dd>
                </div>
            </dl>
        </section>
    )
}