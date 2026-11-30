async function getPlanets() {
    try{
        const response = await fetch("plants.json")
        const data = await response.json()
        const plants = data.plants
        console.log(plants)
        
    }catch(error){
        console.error('error :', error)
    }
}
getPlanets()
