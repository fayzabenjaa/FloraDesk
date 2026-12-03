export function AllPlants(){
      return JSON.parse(localStorage.getItem("plants")) || [];
  }
export function savePlayer(plantList) {
    localStorage.setItem("players", JSON.stringify(plantList));
  }