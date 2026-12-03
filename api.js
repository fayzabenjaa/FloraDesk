export async function getCity(ville) {
    try{
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=en&format=json`);
        if(!response.ok){
            throw new Error("error HTTP : " + response.status)
        }
        const position = await response.json();
        console.log(position)
        return position
    }catch(error){
        console.log("Error", error.message)
    }   
}