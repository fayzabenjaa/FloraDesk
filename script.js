import { AllPlants } from "./localstorage.js";
import { getPlanets } from "./data.js";
let plantList = AllPlants();

const plantsCountainer = document.getElementById('PlantsCards');
const search = document.getElementById('search');
const categorie = document.getElementById('categorie');
const trie = document.getElementById('trie');
const alertBox = document.getElementById('alert');

function renderPlants(plants) {
    if (!plantsCountainer) return;

    plantsCountainer.innerHTML = "";

    if (plants.length === 0) {
        if (alertBox) {
            alertBox.innerHTML = `
                <p class="text-red-800 font-bold text-xl text-center m-10">
                    Aucun article trouvé
                </p>
            `;
        }
        return;
    }

    if (alertBox) alertBox.innerHTML = "";

    plants.forEach(plant => {
        plantsCountainer.innerHTML += `
            <article class="bg-white rounded-2xl p-5 m-5 ${plant.quantity <= 5 ? 'border border-red-500' : ''}">
                ${plant.quantity <= 5 ? '<p class="bg-red-700 text-red-200 rounded-2xl p-1">Stock critique</p>' : ''}

                ${plant.image ? `<img src="${plant.image}" alt="${plant.scientificName}" class="w-50 h-50 lg:w-70 lg:h-60 rounded-2xl m-1">` : ''}

                <div class="flex flex-row gap-5">
                    <div>
                        <p class="text-gray-900 font-bold">${plant.name}</p>
                        <p class="text-gray-600"><em>${plant.scientificName}</em></p>
                    </div>
                    <p class="font-bold ml-auto ${plant.quantity <= 5 ? 'text-red-700' : 'text-green-700'}">
                        ${plant.quantity} article
                    </p>
                </div>

                <p class="text-gray-600">${plant.category} . ${plant.exposition}</p>

                <div class="flex flex-row gap-5">
                    <p class="text-gray-600">Watering : ${plant.watering}</p>
                    <p class="font-bold ml-auto">${plant.price} DH</p>
                </div>

                <div class="grid grid-cols-2 gap-2 m-2">
                    <button data-id="${plant.id}" class="modifie bg-green-700 text-white rounded-2xl p-1">Modifier</button>
                    <button data-id="${plant.id}" class="delet bg-red-700 text-white rounded-2xl p-1">Supprimer</button>
                </div>
            </article>
        `;
    });
}

async function filterAndSort() {
    const plants = await getPlanets();
            plantList = plants;
    const searchValue = search ? search.value.toLowerCase().trim() : "";
    const categoryValue = categorie ? categorie.value : "toutes";
    const sortValue = trie ? trie.value : "";
    console.log(search.value, categorie.value)
    console.log(plantList)

    let result = plantList.filter(plant => {
        const matchName = plant.name.toLowerCase().includes(searchValue);

        const matchCategory = categoryValue === "toutes" ||
            plant.category === categoryValue;

        return matchName && matchCategory;
    });

    if (sortValue === "nom (A-Z)") {
        result.sort((a, b) => a.name.localeCompare(b.name));
    }else if(sortValue === "nom (Z-A)"){
        result.sort((a, b) => b.name.localeCompare(a.name));
    }
    else if (sortValue === "prix croissant") {
        result.sort((a, b) => Number(a.price) - Number(b.price));
    }else if (sortValue === "prix décroissant") {
        result.sort((a, b) => Number(b.price) - Number(a.price));
    }else if (sortValue === "quantité croissant"){
        result.sort((a, b)=> Number(a.quantity) - Number(b.quantity));
    }else if ( sortValue === "quantité décroissant"){
        result.sort((a, b)=> Number(b.quantity) - Number(a.quantity));
    }

    renderPlants(result);
}

if (search) {
    search.addEventListener('input', filterAndSort);
}

if (categorie) {
    categorie.addEventListener('change', filterAndSort);
}

if (trie) {
    trie.addEventListener('change', filterAndSort);
}

filterAndSort();