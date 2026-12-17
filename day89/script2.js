//7
const div1 = document.getElementById("div1")
const btn1 = document.getElementById("btn1")
function show() {
    setTimeout(function () {
        div1.style.display = "flex"
    }, 4000)
}
btn1.addEventListener('click', (event) => {
    div1.style.display = "none"
})
show()

//8
const red = document.getElementById("btn2")
const blue = document.getElementById("btn3")
let time
function change(color) {
    clearTimeout(time)
    time = setTimeout(function () {
        document.body.style.backgroundColor = color
    }, 2000)
}
red.addEventListener("click", function () {
    change("red")
})
blue.addEventListener("click", function () {
    change("blue")
})