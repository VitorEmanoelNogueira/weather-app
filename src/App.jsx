import { useState } from "react"
import "./_App.scss"
import Header from "./components/Header/Header"
import Search from "./components/Search/Search"
import DayForecast from "./components/DayForecast/DayForecast"
import DailyForecast from "./components/DailyForecast/DailyForecast"
import HourlyForecast from "./components/HourlyForecast/HourlyForecast"
import Footer from "./components/Footer/Footer"
import weather from "./weatherService"

function App() {

  const [units, setUnits] = useState({
    temperature: "celsius",
    windSpeed: "km/h",
    precipitation: "mm"
  })

  const weatherFormatters = {
    formatTemperature(tempC) {
      return units.temperature === "celsius" ? Math.round(tempC) : Math.round((tempC * 9 / 5) + 32)
    },

    formatSpeed(speedKmh) {
      return units.windSpeed === "km/h" ? `${Math.round(speedKmh)} km/h` : `${Math.round(speedKmh * 0.621371)} mph`
    },

    formatPrecipitation(mmLength) {
      return units.precipitation === "mm" ? `${Math.round(mmLength)} mm` : `${Math.round(mmLength / 25.4)} in`
    }
  }

  return (
    <div className="l-container">
      <Header units={units} setUnits={setUnits} />

      <main className="l-main">
        <h1>How’s the sky looking today?</h1>
        <Search />

        <div className="l-forecasts">
          <DayForecast
            currentWeather={weather.current}
            timezone={weather.timezone}
            units={units}
            weatherFormatters={weatherFormatters}
          />

          <DailyForecast
            dailyWeather={weather.daily}
            timezone={weather.timezone}
            temperatureUnit={units.temperature}
            tempFormatter={weatherFormatters.formatTemperature}
          />

          <HourlyForecast
            days={weather.daily.time}
            currentDay={weather.current.time}
            hourlyWeather={weather.hourly}
            timezone={weather.timezone}
            temperatureUnit={units.temperature}
            tempFormatter={weatherFormatters.formatTemperature}
          />
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
