import drizzle from "../images/icon-drizzle.webp"
import fog from "../images/icon-fog.webp";
import overcast from "../images/icon-overcast.webp"
import partlyCloudy from "../images/icon-partly-cloudy.webp"
import rain from "../images/icon-rain.webp"
import snow from "../images/icon-snow.webp"
import storm from "../images/icon-storm.webp"
import clearSky from "../images/icon-sunny.webp"

const weatherConditions = {
    0: { icon: clearSky, description: "Clear sky" },
    1: { icon: clearSky, description: "Mainly clear" },
    2: { icon: partlyCloudy, description: "Partly cloudy" },
    3: { icon: overcast, description: "Overcast" },

    45: { icon: fog, description: "Fog" },
    48: { icon: fog, description: "Depositing rime fog" },

    51: { icon: drizzle, description: "Light drizzle" },
    53: { icon: drizzle, description: "Moderate drizzle" },
    55: { icon: drizzle, description: "Dense drizzle" },
    56: { icon: drizzle, description: "Light freezing drizzle" },
    57: { icon: drizzle, description: "Dense freezing drizzle" },

    61: { icon: rain, description: "Slight rain" },
    63: { icon: rain, description: "Moderate rain" },
    65: { icon: rain, description: "Heavy rain" },
    66: { icon: rain, description: "Light freezing rain" },
    67: { icon: rain, description: "Heavy freezing rain" },

    71: { icon: snow, description: "Slight snowfall" },
    73: { icon: snow, description: "Moderate snowfall" },
    75: { icon: snow, description: "Heavy snowfall" },
    77: { icon: snow, description: "Snow grains" },

    80: { icon: rain, description: "Slight rain showers" },
    81: { icon: rain, description: "Moderate rain showers" },
    82: { icon: rain, description: "Violent rain showers" },

    85: { icon: snow, description: "Slight snow showers" },
    86: { icon: snow, description: "Heavy snow showers" },

    95: { icon: storm, description: "Thunderstorm" },
    96: { icon: storm, description: "Thunderstorm with slight hail" },
    97: { icon: storm, description: "Heavy thunderstorm" },
    99: { icon: storm, description: "Thunderstorm with heavy hail" },
};

export default weatherConditions;