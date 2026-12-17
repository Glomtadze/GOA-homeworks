//1
const div1 = document.getElementById("div1")
const btn1 = document.getElementById("btn1")
btn1.addEventListener('click', (event) => {
    setTimeout(function () {
        div1.style.backgroundColor = 'blue'
    }, 2000)
})

//2
const p1=document.getElementById("p1")
function hide(){
    setTimeout(function(){
        p1.style.display = 'none'
    }, 5000)
}
hide()
//3
const btn2 = document.getElementById("btn2")
const p2 = document.getElementById("p2")
btn2.addEventListener('click', (event) => {
    p2.style.display = "block"
    setTimeout(function () {
        p2.textContent = "Data Loaded Successfully!"
    }, 3000)
})

//4
const btn3 = document.getElementById("btn3")
btn3.addEventListener('click', (event) => {
    btn3.disabled = true
    setTimeout(function () {
        btn3.disabled = false
    }, 3000)
})

//5
const btn4 = document.getElementById("btn4")
const img1 = document.getElementById("img1")
btn4.addEventListener('click', (event) => {
    setTimeout(function () {
        img1.style.display = "block"
    }, 2000)
})

//6
const div2 = document.getElementById("div2")
const btn5 = document.getElementById("btn5")
btn5.addEventListener('click', (event) => {
    setTimeout(function () {
        div2.style.backgroundColor = "red"
    }, 1000)
    setTimeout(function () {
        div2.style.backgroundColor = "yellow"
    }, 2000)
    setTimeout(function () {
        div2.style.backgroundColor = "green"
    }, 3000)
})