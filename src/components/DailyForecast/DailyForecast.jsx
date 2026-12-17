import "./DailyForecast.scss";
import WeatherIcon from "../WeatherIcon";

export default function DailyForecast(props) {
    
    function formatDay(date) {
        return (Intl.DateTimeFormat("en-US", {
            weekday: "short",
            timeZone: "UTC"
        }).format(new Date(date)))
    }

    const dailyForecastCardsElements = props.dailyWeather.time.map((day, index) => {
        return(
            <li className="c-daily-forecast__card o-surface o-surface--bordered" key={day}>
                    <time className="c-daily-forecast__day" dateTime={day}>{formatDay(day)}</time>
                    <WeatherIcon 
                    className="c-daily-forecast__icon"
                    code={props.dailyWeather.weather_code[index]}
                    />

                    <div className="c-daily-forecast__temperatures">
                        <span className="c-daily-forecast__max-temp">
                            <span className="u-sr-only">Maximum Temperature: </span>
                            {props.tempFormatter(props.dailyWeather.temperature_2m_max[index])}°
                        </span>

                        <span className="c-daily-forecast__min-temp">
                            <span className="u-sr-only">Minimum Temperature:</span>
                            {props.tempFormatter(props.dailyWeather.temperature_2m_min[index])}°
                        </span>
                    </div>
                </li>
        )
    })

    
    return (
        <section className="c-daily-forecast" aria-labelledby="daily-forecast-title">
            <h3 className="c-daily-forecast__title" id="daily-forecast-title">Daily forecast</h3>
            <ol className="c-daily-forecast__cards">
                {dailyForecastCardsElements}
            </ol>
        </section>
    )
}