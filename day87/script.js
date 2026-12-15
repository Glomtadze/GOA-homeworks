const body = document.body
const p5 = document.getElementById("p5")
//1
const inputb = document.getElementById("first-name")
const p1 = document.getElementById("p1")
const btn = document.getElementById("btn")
const form = document.getElementById("form")
const img = document.getElementById("error")

//2
const input2 = document.getElementById("last-name")
const p2 = document.getElementById("p2")
const img2 = document.getElementById("error2")

//3
const input3 = document.getElementById("email")
const p3 = document.getElementById("p3")
const img3 = document.getElementById("error3")

//4
const input4 = document.getElementById("password")
const p4 = document.getElementById("p4")
const img4 = document.getElementById("error4")

form.addEventListener("submit", (event) => {
    if (inputb.value === "") {
        event.preventDefault()
        p1.style.display = "flex"
        p1.style.color = "red"
        p1.style.fontSize = "11px"
        p1.style.textAlign = "center"
        p1.style.marginLeft = "200px"
        p1.style.marginTop = "5px"
        inputb.placeholder = ""
        img.style.display = "flex"
        inputb.style.borderColor = "red"
        img.style.position = "absolute"
        img.style.left = "290px"
    }
    else {
        p1.style.display = "none"
        img.style.display = "none"
        inputb.style.borderColor = "#DEDEDE"
    }
    if (input2.value === "") {
        event.preventDefault()
        p2.style.display = "flex"
        p2.style.color = "red"
        p2.style.fontSize = "11px"
        p2.style.textAlign = "center"
        p2.style.marginLeft = "200px"
        p2.style.marginTop = "5px"
        input2.placeholder = ""
        img2.style.display = "flex"
        input2.style.borderColor = "red"
        img2.style.position = "absolute"
        img2.style.left = "290px"
    }
    else {
        p2.style.display = "none"
        img2.style.display = "none"
        input2.style.borderColor = "#DEDEDE"
    }

    if (input3.value === "") {
        event.preventDefault()
        p3.style.display = "flex"
        p3.style.color = "red"
        p3.style.fontSize = "11px"
        p3.style.textAlign = "center"
        p3.style.marginLeft = "200px"
        p3.style.marginTop = "5px"
        input3.placeholder = ""
        img3.style.display = "flex"
        input3.style.borderColor = "red"
        img3.style.position = "absolute"
        img3.style.left = "290px"
        p5.style.position = "absolute"
        p5.style.display = "flex"
        p5.style.color = "red"
        p5.style.marginLeft = "20px"
        p5.style.fontSize = "14px"
    }
    else {
        p3.style.display = "none"
        img3.style.display = "none"
        input3.style.borderColor = "#DEDEDE"
        p5.style.display = "none"
    }
    if (input4.value === "") {
        event.preventDefault()
        p4.style.display = "flex"
        p4.style.color = "red"
        p4.style.fontSize = "11px"
        p4.style.textAlign = "center"
        p4.style.marginLeft = "200px"
        p4.style.marginTop = "5px"
        input4.placeholder = ""
        img4.style.display = "flex"
        input4.style.borderColor = "red"
        img4.style.position = "absolute"
        img4.style.left = "290px"

    }
    else {
        p4.style.display = "none"
        img4.style.display = "none"
        input4.style.borderColor = "#DEDEDE"
    }
})

