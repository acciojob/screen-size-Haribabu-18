//your JS code here. If required.
const divEle = document.getElementById("sizeInfo");

divEle.innerHTML = `<h1>Width: ${window.innerWidth} and Height: ${window.innerHeight}</h1>`

window.addEventListener("resize", () => {
    divEle.innerHTML = `<h1>Width: ${window.innerWidth} and Height: ${window.innerHeight}</h1>`
})