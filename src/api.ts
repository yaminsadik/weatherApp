import { WeatherSchema } from "./schemas/weatherSchema";


const API_KEY = import.meta.env.VITE_OPW_API_KEY



export async function getWeather({lat, lon}: {lat:number, lon:number}) {
    const response = await fetch(
        `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&units=imperial&exclude=alerts&appid=${API_KEY}`
    );
    const data = await response.json();
    return WeatherSchema.parse(data);
}
