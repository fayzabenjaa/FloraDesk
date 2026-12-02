import { getPlanets } from "./data.js";

const plantsCountainer = document.getElementById('plantsCountainer');
const references = document.getElementById('references');
const QuantiteGlobale = document.getElementById('QuantiteGlobale');
const ValeurTotale= document.getElementById('ValeurTotale');
const search = document.getElementById('search');
const categorie = document.getElementById('categorie');
const trie = document.getElementById('trie');
const alert = document.getElementById('alert');

let plantList = []
let quantit = []
let valeur = []

function total(){
    const total = quantit.reduce((a, b)=> a + b);
    QuantiteGlobale.innerHTML +=`${total}`;
}
function globale(){
    const global = valeur.reduce((a, b)=> a + b);
    ValeurTotale.innerHTML= `${global}`;
}

function displayPlant(PlantsArray){
    plantsCountainer = "";
    PlantsArray.forEach(plant => {
        plantsCountainer.innerHTML+=`
        <article class=" bg-white rounded-2xl p-5 m-5 transition-all duration-300 hover:-translate-y-2 ${plant.quantity <= 5 ? `border border-red-500`: ""}">
        ${plant.quantity <= 5 ? `<p class="bg-red-700 text-red-200 rounded-2xl p-1 w-26">stock critique</p>` : ""}
        ${plant.image ? `<img src="${plant.image}" alt="${plant.scientificName}" class="w-50 h-50 lg:w-70 lg:h-60 flex justify-center items-center m-1 rounded-2xl">` : ""}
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
                <button class="text-green-200 border border-green-800 bg-green-700 hover:bg-green-600 rounded-2xl p-1">modifie</button>
                <button class="text-red-200 border border-red-800 bg-red-700 hover:bg-red-600 rounded-2xl p-1">delet</button>
            </div>
        </article>
        `;})
}

async function Plants() {
    const plants = await getPlanets()
    plantList = plants

    references.innerHTML=""
    QuantiteGlobale.innerHTML ="";
    ValeurTotale.innerHTML ="";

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
        references.innerHTML = `${plantList.length}`;
        quantit.push(plant.quantity)
        valeur.push(plant.price * plant.quantity)
        
    });
    
    total()
    globale()

}
Plants()

 search.addEventListener('input', ()=>{
    const value = search.value.toLowerCase()

    const filterPlants = plantList.filter(plant=>{
        return plant.name.toLowerCase().includes(value);
    })
    plantsCountainer.innerHTML = ""
    alert.innerHTML =""
    if(filterPlants.length === 0){
        alert.innerHTML+=`
        <div class="flex justify-center items-center m-20">
             <p class="text-red-800 font-bold text-4xl">aucun article avec se nom</p>
        </div>
        `;
    }
    filterPlants.forEach((plant)=>{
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
    })

})

categorie.addEventListener("change", (e) => {
    plantsCountainer.innerHTML=""
    console.log(e.target.value)
    const categorieWanted = e.target.value
    if(categorieWanted === "toutes"){
        plantList.forEach(plant=>{
            plantsCountainer.innerHTML+=`
        <article class=" bg-white rounded-2xl p-5 m-5 transition-all duration-300 hover:-translate-y-1 ${plant.quantity <= 5 ? `border border-red-500`: ""}">
        ${plant.quantity <= 5 ? `<p class="bg-red-700 text-red-200 rounded-2xl p-1 w-26">stock critique</p>` : ""}
        ${plant.image ? `<img src="${plant.image}" alt="${plant.scientificName}" class="w-50 h-50 lg:w-70 lg:h-60 flex justify-center items-center m-1 rounded-2xl">` : ""}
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
        })
    }
        
        const planteInterieur = plantList.filter(plant => {
            return plant.category === categorieWanted
        })
        console.log(planteInterieur)
        planteInterieur.forEach(plant=>{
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
        })
})

trie.addEventListener('change', (e)=>{
    const triepar = e.target.value
    if(triepar === "nom (A-Z)"){
        const AZ = [...plantList].sort(
            (a, b)=> a.name.localeCompare(b.name)
        )
        plantsCountainer.innerHTML ="";
        AZ.forEach(plant => {
        plantsCountainer.innerHTML+=`
        <article class=" bg-white rounded-2xl p-5 m-5 transition-all duration-300 hover:-translate-y-2 ${plant.quantity <= 5 ? `border border-red-500`: ""}">
        ${plant.quantity <= 5 ? `<p class="bg-red-700 text-red-200 rounded-2xl p-1 w-26">stock critique</p>` : ""}
        ${plant.image ? `<img src="${plant.image}" alt="${plant.scientificName}" class="w-50 h-50 lg:w-70 lg:h-60 flex justify-center items-center m-1 rounded-2xl">` : ""}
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
        `;})

    }else if (triepar === "prix croissant"){
        const croissant  = [...plantList].sort(
            (a, b)=> a.price - b.price
        )
        plantsCountainer.innerHTML = "";
        croissant.forEach(plant => {
        plantsCountainer.innerHTML+=`
        <article class=" bg-white rounded-2xl p-5 m-5 transition-all duration-300 hover:-translate-y-2 ${plant.quantity <= 5 ? `border border-red-500`: ""}">
        ${plant.quantity <= 5 ? `<p class="bg-red-700 text-red-200 rounded-2xl p-1 w-26">stock critique</p>` : ""}
        ${plant.image ? `<img src="${plant.image}" alt="${plant.scientificName}" class="w-50 h-50 lg:w-70 lg:h-60 flex justify-center items-center m-1 rounded-2xl">` : ""}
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
        `;})
    }else if(triepar === "prix décroissant"){
        const décroissant = [...plantList].sort(
            (a, b)=> b.price - a.price
        )
        plantsCountainer.innerHTML = "";
        décroissant.forEach(plant => {
        plantsCountainer.innerHTML+=`
        <article class=" bg-white rounded-2xl p-5 m-5 transition-all duration-300 hover:-translate-y-2 ${plant.quantity <= 5 ? `border border-red-500`: ""}">
        ${plant.quantity <= 5 ? `<p class="bg-red-700 text-red-200 rounded-2xl p-1 w-26">stock critique</p>` : ""}
        ${plant.image ? `<img src="${plant.image}" alt="${plant.scientificName}" class="w-50 h-50 lg:w-70 lg:h-60 flex justify-center items-center m-1 rounded-2xl">` : ""}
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
        `;})
    }
})


const addPlant = document.getElementById('addPlant')
const nom = document.getElementById('nom');
const addCategorie = document.getElementById('addCategorie');
const scientificName = document.getElementById('scientificName');
const quantity = document.getElementById('quantity');
const price = document.getElementById('price');
const watering = document.getElementById('watering');
const exposition = document.getElementById('exposition');

const error = document.getElementById('error');

addPlant.addEventListener('click', (e)=>{
    e.preventDefault()
    // if(nom.value || scientificName.value || quantity.value || price.value === ""){
    //     error.textContent = `completer la formul`;
    //     nom.classList.add('border-red-500')
    //     scientificName.classList.add('border-red-500')
    //     addCategorie.classList.add('border-red-500')
    //     exposition.classList.add('border-red-500')
    //     watering.classList.add('border-red-500')
    //     quantity.classList.add('border-red-500')
    //     price.classList.add('border-red-500')
    //     return
    // }

    //  error.textContent = ""
    //     nom.classList.remove('border-red-500')
    //     scientificName.classList.remove('border-red-500')
    //     addCategorie.classList.remove('border-red-500')
    //     exposition.classList.remove('border-red-500')
    //     watering.classList.remove('border-red-500')
    //     quantity.classList.remove('border-red-500')
    //     price.classList.remove('border-red-500')


    const plant = {
      name: nom.value,
      scientificName: scientificName.value,
      category: addCategorie.value,
      exposition: exposition.value,
      watering: watering.value,
      quantity: quantity.value,
      price: price.value
    }
    console.log(plant)  
    plantList.push(plant)
    
    plantsCountainer.innerHTML=""
    references.innerHTML=""
    QuantiteGlobale.innerHTML ="";
    ValeurTotale.innerHTML ="";

        plantList.forEach(plant => {
        plantsCountainer.innerHTML+=`
        <article class=" bg-white rounded-2xl p-5 m-5 transition-all duration-300 hover:-translate-y-1 ${plant.quantity <= 5 ? `border border-red-500`: ""}">
        ${plant.quantity <= 5 ? `<p class="bg-red-700 text-red-200 rounded-2xl p-1 w-26">stock critique</p>` : ""}
        ${plant.image ? `<img src="${plant.image}" alt="${plant.scientificName}" class="w-50 h-50 lg:w-70 lg:h-60 flex justify-center items-center m-1 rounded-2xl">` : ""}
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
        references.innerHTML = `${plantList.length}`;
        quantit.push(plant.quantity)
        valeur.push(plant.price * plant.quantity)
        
    });

    total()
    globale()
})


plantsCountainer.addEventListener('click', (e)=>{
    const buttondelet = e.target.closest('.delet')
    if(!buttondelet) return;
    if (!confirm("Supprimer cet plant ?")) return;
    const deletPlant = buttondelet.dataset.id

    plantList.forEach((plant, index)=>{
        if(plant.id === deletPlant){
            plantList.splice(index, 1)
            references.innerHTML = `${plantList.length}`;
            const newQuantity = QuantiteGlobale.textContent
            QuantiteGlobale.innerHTML = `${newQuantity - plant.quantity}`
            const newValue = ValeurTotale.textContent
            console.log(newValue - plant.price)
            ValeurTotale.innerHTML = `${newValue - plant.price} `
        }
    })

    plantsCountainer.innerHTML=""
    plantList.forEach(plant => {
        plantsCountainer.innerHTML+=`
        <article class=" bg-white rounded-2xl p-5 m-5 transition-all duration-300 hover:-translate-y-1 ${plant.quantity <= 5 ? `border border-red-500`: ""}">
        ${plant.quantity <= 5 ? `<p class="bg-red-700 text-red-200 rounded-2xl p-1 w-26">stock critique</p>` : ""}
        ${plant.image ? `<img src="${plant.image}" alt="${plant.scientificName}" class="w-50 h-50 lg:w-70 lg:h-60 flex justify-center items-center m-1 rounded-2xl">` : ""}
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
    })

})
let editId = null 
let oldPlant = null
plantsCountainer.addEventListener('click', (e)=>{
    const buttonEdit = e.target.closest('.modifie')
    if(!buttonEdit) return;
    editId = buttonEdit.dataset.id
    oldPlant = buttonEdit.closest("article")

})
