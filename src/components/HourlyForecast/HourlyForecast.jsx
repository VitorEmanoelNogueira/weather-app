import { useState, useRef } from "react";
import "./HourlyForecast.scss";
import WeatherIcon from "../WeatherIcon";

export default function HourlyForecast(props) {

    const [selectedDay, setSelectedDay] = useState(
        props.days[props.days.indexOf(props.currentDay.slice(0, 10))]
    )

    const dayPickerpopoverRef = useRef(null);

    const hourlyData = props.hourlyWeather.time.map((time, index) => ({
        time,
        temperature: props.hourlyWeather.temperature_2m[index],
        weather_code: props.hourlyWeather.weather_code[index]
    })) 

    function formatDay(date) {
        return (Intl.DateTimeFormat("en-US", {
            weekday: "long",
            timeZone: "UTC"
        }).format(new Date(date)))
    }

    function formatHour(date) {
        return (Intl.DateTimeFormat("en-US", {
                hour: "numeric",
                timeZone: "UTC"
            }).format(new Date(date + "Z")))
    }

    const dayOptionsElements = props.days.map((day) => {
        return(
        <li key={day} 
        className="c-hourly-forecast__day o-dropdown-panel__option" 
        role="option" 
        aria-selected="true"
        onClick={() => {
            setSelectedDay(day)
            dayPickerpopoverRef.current.hidePopover()
        }}
        >{formatDay(day)}</li>
    )
    })

    const HourItemsElements = hourlyData
    .filter(({time}) => time.includes(selectedDay))
    .map(({time, temperature, weather_code}) => {
        return(
            <li key={time} className="c-hourly-forecast__hour-item o-surface--bordered o-surface--small">
                <div className="c-hourly-forecast__weather">
                    <WeatherIcon
                    className="c-hourly-forecast__icon"
                    code={weather_code}
                    />
                    <time className="c-hourly-forecast__hour" dateTime={time}>{formatHour(time)}</time>
                </div>
                <span className="c-hourly-forecast__temperature">
                    {props.tempFormatter(temperature)}°
                </span>
            </li>
        )
    })

    return (
        <section className="c-hourly-forecast o-surface o-surface--large" aria-labelledby="hourly-forecast-title">
            <div className="c-hourly-forecast__header">

                <h3 className="c-hourly-forecast__title" id="hourly-forecast-title">Hourly forecast</h3>

                <button 
                className="c-hourly-forecast__toggle-picker"
                type="button" 
                popoverTarget="day-picker" 
                aria-haspopup="listbox">
                    {formatDay(selectedDay)}
                    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="13" height="8" fill="none" viewBox="0 0 13 8"><path fill="currentColor" d="M6.309 7.484 1.105 2.316c-.175-.14-.175-.421 0-.597l.704-.668a.405.405 0 0 1 .597 0l4.219 4.148 4.184-4.148c.175-.176.457-.176.597 0l.703.668c.176.176.176.457 0 .597L6.906 7.484a.405.405 0 0 1-.597 0Z" /></svg>
                </button>

                <ul
                className="c-hourly-forecast__day-picker o-surface o-surface--bordered o-dropdown-panel"
                id="day-picker"
                popover="auto"
                role="listbox"
                aria-label="Select a day"
                tabIndex="0"
                ref={dayPickerpopoverRef}>
                    {dayOptionsElements}
                </ul>
            </div>

            <ol className="c-hourly-forecast__hours-list">
                {HourItemsElements}
            </ol>
        </section>
    )
}