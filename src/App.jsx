import { useState } from "react"
import "./_App.scss"
import Header from "./components/Header/Header"
import Search from "./components/Search/Search"
import DayForecast from "./components/DayForecast/DayForecast"
import DailyForecast from "./components/DailyForecast/DailyForecast"
import HourlyForecast from "./components/HourlyForecast/HourlyForecast"
import Footer from "./components/Footer/Footer"

function App() {

  const [units, setUnits] = useState({
    temperature: "celsius",
    windSpeed: "km/h",
    precipitation: "mm"
  })
  
  return (
    <div className="l-container">
      <Header units={units} setUnits={setUnits} />

      <main className="l-main">
        <h1>How’s the sky looking today?</h1>
        <Search />
        
        <div className="l-forecasts">
          <DayForecast 
          units={units}
          />

          <DailyForecast 
          temperatureUnit={units.temperature}
          />

          <HourlyForecast 
          temperatureUnit={units.temperature}
          />
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
