import { getPlanets } from "./data.js";

const plantsCountainer = document.getElementById('plantsCountainer')

async function plants() {
    const plants = await getPlanets()
    plantsCountainer.innerHTML=""
    plants.forEach(plant => {
        plantsCountainer.innerHTML+=`
        <article class="bg-white rounded-2xl p-5 m-5">
            <div class="flex flex-row gap-5">
                <div>
                    <p class="text-gray-900 font-bold">${plant.name}</p>
                    <p class="text-gray-600"><em>${plant.scientificName}</em></p>
                </div>
                <p class="text-gray-900 font-bold ml-auto justify-end text-green-700">${plant.quantity} article</p>
            </div>
            <p class="text-gray-600">${plant.category} . ${plant.exposition}</p>
            <div class="flex flex-row gap-5">
                <p class="text-gray-600">watering : ${plant.watering}</p>
                <p class="text-gray-900 font-bold ml-auto justify-end">${plant.price} DH</p>
            </div>
            <div class="grid grid-cols-2 gap-2 m-2">
                <button class="text-green-200 border border-green-800 bg-green-700 hover:bg-green-600 rounded-2xl p-1">modifie</button>
                <button class="text-red-200 border border-red-800 bg-red-700 hover:bg-red-600 rounded-2xl p-1">delet</button>
            </div>
        </article>
        `;
    });
}
plants()