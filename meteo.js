import {getCity} from "./api.js";

const villeinput = document.getElementById('ville');
villeinput.addEventListener('input', ()=>{
    const ville = villeinput.value;
    // console.log(ville)
    getCity(ville)
})
