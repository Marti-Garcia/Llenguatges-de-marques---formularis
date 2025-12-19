// Declaracion de variables
let punts1=0
let punts2=0

const marcador1=document.getElementById('punts1')
const marcador2=document.getElementById('punts2')

const equip1=document.getElementById('equip1')
const equip2=document.getElementById('equip2')

const historial=document.getElementById('llista-historial')

const botons=document.querySelectorAll("button[data-equip]")

const local = document.getElementById('local')
const visitant = document.getElementById('visitant')

const resetBtn = document.getElementById('reset')

// Noms dels equips
document.getElementById('form-noms').addEventListener('submit', function(e){
    e.preventDefault()

    const nou1=document.getElementById('input1').value.trim()
    const nou2=document.getElementById('input2').value.trim()

    if(nou1 !== ""){
        equip1.querySelector('.nom').textContent=nou1
    }

    if(nou2 !== ""){
        equip2.querySelector('.nom').textContent=nou2
    }
})

// Sumar punts
botons.forEach(boton => {
    boton.addEventListener("click", function(e){
        const eq = boton.dataset.equip
        const suma = parseInt(boton.dataset.suma)

        if(eq === "1"){
            punts1 += suma
            marcador1.textContent = punts1
        } else {
            punts2 += suma
            marcador2.textContent = punts2
        }
        // actualitzar lider
        actualitzarlider()
        // actualizar historial
        afegirhistorial(eq, suma)
    })
})

function actualitzarlider(){
local.classList.remove('lider')
visitant.classList.remove('lider')

    if (punts1 > punts2){
        local.classList.add('lider')
    } else if (punts2 > punts1){
        visitant.classList.add('lider')
    }
}

//historial
function afegirhistorial(eq, punts){
    const li = document.createElement('li')
    const nom = eq === "1"
    ? equip1. querySelector('.nom').textContent
    : equip2.querySelector('.nom').textContent

    li.textContent = `${nom} ha anotat ${punts}`

    historial.prepend(li)
}

//reset
resetBtn.addEventListener('click', ()=>{
    punts1=0
    punts2=0
    marcador1.textContent=0
    marcador2.textContent=0

    actualitzarlider()

    const li = document.createElement('li')
    li.textContent='Marcador resetejat'
    historial.prepend(li)
})