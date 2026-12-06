export function AllPlants(){
      return JSON.parse(localStorage.getItem("plants")) || [];
  }
export function savePlayer(plantList) {
    localStorage.setItem("plants", JSON.stringify(plantList));
  }