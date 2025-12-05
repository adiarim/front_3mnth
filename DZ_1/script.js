let x = 0;

const buttonElement = document.querySelector("#increment")
const buttonElement2 = document.querySelector("#decrement")
const number = document.querySelector("#number")
// console.log(buttonElement)
// console.log(buttonElement2)

buttonElement.addEventListener("click", (event) => {
    number.innerText = Number (number.innerText) +1;
    number.style.color = "green"
    console.log(number)
});

buttonElement2.addEventListener("click", (event) => {
    if (Number(number.innerText) > 0) {
    number.innerText = Number (number.innerText) -1;
    number.style.color = "red"
    }
});

const blockElement = document.querySelector(".block")
blockElement.addEventListener("mousemove", (event) => 
    console.log(event.clientX, event.clientY)
)

const inputElement = document.querySelector(".myInput");

inputElement.addEventListener("input", () => {
    document.body.style.backgroundColor = inputElement.value
});





