export async function getPlanets() {
    try {
        const response = await fetch("./plants.json");

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();
        return data.plants;

    } catch (error) {
        console.error("Error loading plants:", error);
        return [];
    }
}
export async function getWeather() {
    try{
        const response = await fetch("weather.json")
        const data = await response.json()
        const weather = data.weather
        console.log(weather)
        return weather;
    }catch(error){
        console.error('error :', error)
    }
}

