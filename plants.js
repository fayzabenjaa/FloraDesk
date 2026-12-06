import { getPlanets } from "./data.js";
import { tableauDeBord } from "./TableauDeBord.js";
import { AllPlants, savePlayer } from "./localstorage.js";

let plantList = AllPlants();
const plantsCountainer = document.getElementById("PlantsCards");

const addPlant = document.getElementById("addPlant");
const nomedit = document.getElementById("nomedit");
const name = document.getElementById('name')
const addCategorie = document.getElementById("addCategorie");
const scientificName = document.getElementById("scientificName");
const scientificNameEdit = document.getElementById('scientificNameEdit')
const quantity = document.getElementById("quantity");
const quantityEdit = document.getElementById('quantityEdit')
const price = document.getElementById("price");
const priceEdit = document.getElementById('priceEdit')
const watering = document.getElementById("watering");
const wateringEdit = document.getElementById('wateringEdit')
const exposition = document.getElementById("exposition");
const expositionEdit = document.getElementById('expositionEdit')
const img = document.getElementById('img')
const imgEdit = document.getElementById('imgEdit')
const errorEdit = document.getElementById('errorEdit')
const error = document.getElementById('error')

const nameRegex = /\d/;

function displayPlants() {
  if (!plantsCountainer) return;

  plantsCountainer.innerHTML = "";

  plantList.forEach((plant) => {
    plantsCountainer.innerHTML += `
            <article class="bg-white rounded-2xl p-5 m-5 transition-all duration-300 hover:-translate-y-2 ${plant.quantity <= 5 ? "border border-red-500" : ""}">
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
  if(plantList.length === 0){
    const plants = await getPlanets();
    if(plants && plants.length >0){
      plantList = plants;
    savePlayer(plantList);
    }
  }


  displayPlants();
  tableauDeBord(plantList);
}

initPlants();

if (addPlant) {
  addPlant.addEventListener("click", (e) => {
    const plant = {
      id: `plt-${Date.now()}`,
      name: name.value.trim(),
      scientificName: scientificName.value.trim(),
      category: addCategorie.value,
      exposition: exposition.value,
      watering: watering.value,
      quantity: Number(quantity.value),
      price: Number(price.value),
    };

    console.log(nameRegex.test(plant.name.trim()))

    if ( !plant.name.trim() || !plant.scientificName.trim() || !plant.quantity || !plant.price) {
      error.innerHTML = `Compléter le formulaire`
      return;
    }
    if (nameRegex.test(plant.name.trim())){
      error.innerHTML = `Le nom ne doit pas contenir de chiffres`;
      return;
    }
    if (nameRegex.test(plant.scientificName.trim())){
      error.innerHTML = `Le nom ne doit pas contenir de chiffres`;
      return;
    }
    
    error.innerHTML = "";

    plantList.push(plant);

    savePlayer(plantList);
    displayPlants();
    tableauDeBord(plantList);

    window.location.href = "plants.html";
  });
}

if(plantsCountainer){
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
}

const bgblur = document.getElementById("bgblur");
const plantForm = document.getElementById("plantForm");

if(plantForm){
  plantForm.addEventListener("click", (e) => {
  const buttonClose = e.target.closest(".closepopup");

  if (!buttonClose) return;

  bgblur.classList.add("hidden");
});
}

let editId = null;
let currentUserCard = null;
if(plantsCountainer){
  plantsCountainer.addEventListener("click", (e) => {
  const buttonEdit = e.target.closest(".modifie");

  if (!buttonEdit) return;

  bgblur.classList.remove("hidden");
  editId = String(buttonEdit.dataset.id);
  currentUserCard = buttonEdit.closest('article')
  console.log(editId, currentUserCard)
});
}


if(plantForm){
  plantForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const plantEdited = {
        id: editId !== null ? editId : `plt-${Date.now()}`,
        name: nomedit.value.trim(),
        scientificName: scientificNameEdit.value.trim(),
        category: addCategorie.value,
        exposition: expositionEdit.value,
        watering: wateringEdit.value,
        quantity: Number(quantityEdit.value),
        price: Number(priceEdit.value),
        image: imgEdit.value.trim()
    };
    console.log(nameRegex.test(plantEdited.name))

    if (!plantEdited.name || !plantEdited.scientificName || quantityEdit.value === "" || priceEdit.value === "") {
        errorEdit.innerHTML = "Compléter le formulaire";
        return;
    }else if(nameRegex.test(plantEdited.name.trim())){
      errorEdit.innerHTML = "Le nom ne doit pas contenir de chiffres"
      return;
    }else if(nameRegex.test(plantEdited.scientificName.trim())){
      errorEdit.innerHTML = "Le nom ne doit pas contenir de chiffres"
      return;
    }
    errorEdit.innerHTML = "";

    if (editId !== null) {
        plantList = plantList.map(p =>
            String(p.id) === editId ? plantEdited : p
        );
    } else {
        plantList.push(plantEdited);
    }
    savePlayer(plantList);

    displayPlants();
    tableauDeBord(plantList);

    bgblur.classList.add("hidden");

    plantForm.reset();
    editId = null;
    currentUserCard = null;

});
}

