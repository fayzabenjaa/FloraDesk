import { getPlanets } from "./data.js";
import { tableauDeBord } from "./TableauDeBord.js";
import { AllPlants, savePlayer } from "./localstorage.js";

let plantList = AllPlants();
const plantsCountainer = document.getElementById("PlantsCards");

const addPlant = document.getElementById("addPlant");
const nom = document.getElementById("nom");
const addCategorie = document.getElementById("addCategorie");
const scientificName = document.getElementById("scientificName");
const quantity = document.getElementById("quantity");
const price = document.getElementById("price");
const watering = document.getElementById("watering");
const exposition = document.getElementById("exposition");
const img = document.getElementById('img')
const error = document.getElementById('error')

function displayPlants() {
  if (!plantsCountainer) return;

  plantsCountainer.innerHTML = "";

  plantList.forEach((plant) => {
    plantsCountainer.innerHTML += `
            <article class="bg-white rounded-2xl p-5 m-5 ${plant.quantity <= 5 ? "border border-red-500" : ""}">
                ${plant.quantity <= 5 ? '<p class="bg-red-700 text-red-200 rounded-2xl p-1 w-26">stock critique</p>' : ""}

                ${plant.image ? `<img src="${plant.image}" alt="${plant.scientificName}" class="w-50 h-50 lg:w-70 lg:h-60 m-1 rounded-2xl">` : ""}

                <div class="flex flex-row gap-5">
                    <div>
                        <p class="text-gray-900 font-bold">${plant.name}</p>
                        <p class="text-gray-600"><em>${plant.scientificName}</em></p>
                    </div>

                    <p class="${plant.quantity <= 5 ? "text-red-700" : "text-green-700"} font-bold ml-auto">
                        ${plant.quantity} article
                    </p>
                </div>

                <p class="text-gray-600">${plant.category} . ${plant.exposition}</p>

                <div class="flex flex-row gap-5">
                    <p class="text-gray-600">watering : ${plant.watering}</p>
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

async function initPlants() {
  if (plantList.length === 0) {
    const plants = await getPlanets();
    plantList = plants;
    savePlayer(plantList);
  }

  displayPlants();
  tableauDeBord(plantList);
}

initPlants();

if (addPlant) {
  addPlant.addEventListener("click", (e) => {
    const plant = {
      id: `plt-${Date.now()}`,
      name: nom.value.trim(),
      scientificName: scientificName.value.trim(),
      category: addCategorie.value,
      exposition: exposition.value,
      watering: watering.value,
      quantity: Number(quantity.value),
      price: Number(price.value),
    };

    if (
      !plant.name ||
      !plant.scientificName ||
      !plant.quantity ||
      !plant.price
    ) {
      return;
    }

    plantList.push(plant);

    savePlayer(plantList);
    displayPlants();
    tableauDeBord(plantList);

    window.location.href = "plants.html";
  });
}

plantsCountainer.addEventListener("click", (e) => {
  const buttonDelete = e.target.closest(".delet");

  if (!buttonDelete) return;

  if (!confirm("Supprimer cette plante ?")) return;

  const deleteId = buttonDelete.dataset.id;

  plantList = plantList.filter((plant) => plant.id !== deleteId);

  savePlayer(plantList);
  displayPlants();
  tableauDeBord(plantList);
});

const bgblur = document.getElementById("bgblur");
const plantForm = document.getElementById("plantForm");

plantForm.addEventListener("click", (e) => {
  const buttonClose = e.target.closest(".closepopup");

  if (!buttonClose) return;

  bgblur.classList.add("hidden");
});

let editId = null;
let currentUserCard = null;
plantsCountainer.addEventListener("click", (e) => {
  const buttonEdit = e.target.closest(".modifie");

  if (!buttonEdit) return;

  bgblur.classList.remove("hidden");
  editId = String(buttonEdit.dataset.id);
  currentUserCard = buttonEdit.closest('article')
  console.log(editId, currentUserCard)
});


plantForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const plant = {
        id: editId !== null ? editId : `plt-${Date.now()}`,
        name: nom.value.trim(),
        scientificName: scientificName.value.trim(),
        category: addCategorie.value,
        exposition: exposition.value,
        watering: watering.value,
        quantity: Number(quantity.value),
        price: Number(price.value),
        image: img.value.trim()
    };

    if (!plant.name || !plant.scientificName || quantity.value === "" || price.value === "") {
        error.innerHTML = "Complete la formule";
        return;
    }
    error.innerHTML = "";

    if (editId !== null) {
        plantList = plantList.map(p =>
            String(p.id) === editId ? plant : p
        );
    } else {
        plantList.push(plant);
    }
    savePlayer(plantList);

    displayPlants();
    tableauDeBord(plantList);

    bgblur.classList.add("hidden");

    plantForm.reset();
    editId = null;
    currentUserCard = null;

});
