export async function getCity(ville) {
    try{
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=en&format=json`);
        if(!response.ok){
            throw new Error("error HTTP : " + response.status)
        }
        const position = await response.json();

        if (!position.results || position.results.length === 0) {
            const WeatherContainer = document.getElementById('Weather')
            WeatherContainer.innerHTML = "";
      WeatherContainer.innerHTML+= `
      <p class="text-red-500 font-bold ">ville introvable</p>
      `; 
            throw new Error("Ville introuvable au Maroc.");
        }

        const cityData = position.results[0];
        return cityData
    }catch(error){
        console.log("Error", error.message)
    }   
}
export async function getmeteo(ltt, lng) {
    try {
        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${ltt}&longitude=${lng}&current=temperature_2m,precipitation,wind_speed_10m,weather_code&timezone=auto`
        );

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const weather = await response.json();
        return weather.current;
        

    } catch (error) {
        console.error("Error fetching weather:", error.message);
        throw error;
    }
}