import {getCity, getmeteo} from "./api.js";
import { getWeather } from "./data.js"
let weathercode = []

const villeinput = document.getElementById('ville');
const WeatherContainer =document.getElementById('Weather');
const searchMeteo = document.getElementById('searchMeteo')
searchMeteo.addEventListener('click', async()=>{
    const ville = villeinput.value;
    const city = await getCity(ville)
    const latitude = city.latitude
    const longitude = city.longitude
    const weather = await getmeteo(latitude, longitude)
    weathercode = await getWeather();
    const description = weathercode[weather.weather_code];
    WeatherContainer.innerHTML = "";
    WeatherContainer.innerHTML += `
            <p class="text-gray-900 font-bold text-5xl">${weather.temperature_2m} °C</p>
            <p class="text-3xl">vent ${weather.wind_speed_10m} km/h</p>
            <p class="text-2xl">pluie ${weather.precipitation} mm</p>
            <p class="text-gray-900">condition douces : ${description}</p>
    `;
})
villeinput.addEventListener('input', ()=>{
    if(villeinput.value === ""){
        WeatherContainer.innerHTML=""
    }
})


