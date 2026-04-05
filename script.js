let inputValue
const convertBtn = document.getElementById("convert-btn")
const length = document.getElementById("length")
const volume = document.getElementById("volume")
const mass = document.getElementById("mass")
let meter
let feet
let liter
let gallon
let kilogram
let pound


convertBtn.addEventListener("click", function(){
    inputValue = Number(document.getElementById("input-el").value)
    meter = (inputValue/3.281).toFixed(2)
    feet = (inputValue*3.281).toFixed(2)
    liter = (inputValue/0.264).toFixed(2)
    gallon = (inputValue*0.264).toFixed(2)
    kilogram = (inputValue/2.204).toFixed(2)
    pound = (inputValue*2.204).toFixed(2)
    render()
})

function render(){
    length.textContent = `${inputValue} meters = ${feet} feets | ${inputValue} feets = ${meter} meters`
    volume.textContent = `${inputValue} liters = ${gallon} gallons | ${inputValue} gallons = ${liter} liters`
    mass.textContent = `${inputValue} kilos = ${pound} pounds | ${inputValue} pounds = ${kilogram} kilos`
}