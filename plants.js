import { getPlanets } from "./data.js";
import { tableauDeBord } from "./TableauDeBord.js";

const plantsCountainer = document.getElementById('PlantsCards');

let plantList = []

async function Plants() {
    const plants = await getPlanets()
    plantList = plants


     if(plantsCountainer){
        plantsCountainer.innerHTML=""
        plants.forEach(plant => {
        plantsCountainer.innerHTML+=`
        <article class=" bg-white rounded-2xl p-5 m-5 transition-all duration-300 hover:-translate-y-2 ${plant.quantity <= 5 ? `border border-red-500`: ""}">
        ${plant.quantity <= 5 ? `<p class="bg-red-700 text-red-200 rounded-2xl p-1 w-26">stock critique</p>` : ""}
        <img src="${plant.image}" alt="${plant.scientificName}" class="w-50 h-50 lg:w-70 lg:h-60 flex justify-center items-center m-1 rounded-2xl">
            <div class="flex flex-row gap-5">
                <div>
                    <p class="text-gray-900 font-bold">${plant.name}</p>
                    <p class="text-gray-600"><em>${plant.scientificName}</em></p>
                </div>
                <p class="${plant.quantity <= 5 ? `text-red-700`:""} text-gray-900 font-bold ml-auto justify-end text-green-700 ">${plant.quantity} article</p>
            </div>
            <p class="text-gray-600">${plant.category} . ${plant.exposition}</p>
            <div class="flex flex-row gap-5">
                <p class="text-gray-600">watering : ${plant.watering}</p>
                <p class="text-gray-900 font-bold ml-auto justify-end">${plant.price} DH</p>
            </div>
            <div class="grid grid-cols-2 gap-2 m-2">
                <button data-id="${plant.id}" class="modifie text-green-200 border border-green-800 bg-green-700 hover:bg-green-600 rounded-2xl p-1">modifie</button>
                <button data-id="${plant.id}" class="delet text-red-200 border border-red-800 bg-red-700 hover:bg-red-600 rounded-2xl p-1">delet</button>
            </div>
        </article>
        `;
        
    });
     }
    tableauDeBord(plantList)
    


}
Plants()