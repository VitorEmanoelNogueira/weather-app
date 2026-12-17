import weatherConditions from "../assets/data/weatherIcons"

export default function WeatherIcon({className, code}){
    
    if (!weatherConditions[code]) return null;

    const {icon, description} = weatherConditions[code]

    return(
        <img className={className} width="320" height="320" src={icon} alt={description} />
    )
}