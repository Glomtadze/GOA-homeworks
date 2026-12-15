// 1.
const btn = document.querySelectorAll("#btn1, #btn2, #btn3, #btn4, #btn5")
for (let i = 0; i < btn.length; i++) {
    btn[i].addEventListener("click", (event) => {
        btn[i].innerHTML = "Clicked!"
    })
}

// 2.
const score = document.querySelectorAll("#p1, #p2, #p3, #p4, #p5")
for (let i = 0; i < score.length; i++) {
    const number = Number(score[i].innerHTML)
    if (number > 50) {
        score[i].style.color = "green"
    } else {
        score[i].style.color = "red"
    }
}

// 3.
const images = document.querySelectorAll("#img1, #img2, #img3, #img4")
for (let i = 0; i < images.length; i++) {
    images[i].style.width = "180px"
    images[i].style.height = "180px"
    if (i % 2 === 0) {
        images[i].style.border = "2px solid red"
    }
    else {
        images[i].style.border = "2px solid green"
    }
}

// 4.
const list = document.querySelectorAll("li")
for (let i = 0; i < list.length; i++) {
    list[i].addEventListener("click", (event) => {
        if (list[i].style.textDecoration === "line-through") {
            list[i].style.textDecoration = "none"
        }
        else {
            list[i].style.textDecoration = "line-through"
        }
    })
}

// 5.
const even = document.querySelectorAll(".prod")
const btn2 = document.querySelector("#btn6")
btn2.addEventListener("click", (event) => {
    for (let i = 0; i < even.length; i++) {
        if (i % 2 === 0) {
            even[i].style.display = "none"
        }
    }
})

// 6. 
const images2 = document.querySelectorAll("#img5, #img6, #img7, #img8, #img9")
for (let i = 0; i < images2.length; i++) {
    images2[i].addEventListener("click", (event) => {
        for (let i2 = 0; i2 < images2.length; i2++) {
            images2[i2].style.border = "none"
        }
        images2[i].style.border = "3px solid red"
    })
}

// 7.
const produ = document.querySelectorAll(".pr")
const btnl = document.querySelector("#btnl")
btnl.addEventListener("click", (event) => {
    for (let i = 0; i < produ.length; i++) {
        const current = Number(produ[i].textContent)
        const discounted = current * 0.8
        produ[i].textContent = discounted
    }
})


// 8.
const Par = document.querySelectorAll(".size")
const small = document.querySelector("#small")
const medium = document.querySelector("#medium")
const large = document.querySelector("#large")
function changeAllParagraphsSize(size) {
    for (let i = 0; i < Par.length; i++) {
        Par[i].style.fontSize = size
    }
}
small.addEventListener("click", (event) => {
    changeAllParagraphsSize("small")
})
medium.addEventListener("click", (event) => {
    changeAllParagraphsSize("medium")
})
large.addEventListener("click", (event) => {
    changeAllParagraphsSize("large")
})