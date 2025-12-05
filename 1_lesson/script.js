let bgColor = prompt("Введите цвет фона (например red, #000):");
if(bgColor) document.body.style.backgroundColor = bgColor;

let color = prompt("Введите цвет светофора (red, yellow, green):").toLowerCase();

let red = document.querySelector("#red");
let yellow = document.querySelector("#yellow");
let green = document.querySelector("#green");
let statusBox = document.querySelector("#status"); 

red.style.background = "white";
yellow.style.background = "white";
green.style.background = "white";

if(color === "red") {
    red.style.background = "red";
    statusBox.textContent = "STOP";
} else if(color === "yellow") {
    yellow.style.background = "yellow";
    statusBox.textContent = "WAIT";
} else if(color === "green") {
    green.style.background = "green";
    statusBox.textContent = "GO";
} else {
    statusBox.textContent = "Неверный цвет!";
}
