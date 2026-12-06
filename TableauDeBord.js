const references = document.getElementById('references');
const QuantiteGlobale = document.getElementById('QuantiteGlobale');
const ValeurTotale= document.getElementById('ValeurTotale');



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
function reference(){
    references.innerHTML = `${plantList.length}`;
}

 export function tableauDeBord(plantList){
    if(references && QuantiteGlobale && ValeurTotale){
        
        references.innerHTML=""
    QuantiteGlobale.innerHTML ="";
    ValeurTotale.innerHTML ="";
    plantList.forEach((plant)=>{
        references.innerHTML = `${plantList.length}`;
        quantit.push(plant.quantity)
        valeur.push(plant.price * plant.quantity)
    })
    total()
    globale()
    }
    
}