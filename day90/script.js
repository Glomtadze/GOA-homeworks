let body = document.body
let resultText = document.querySelector(".resultboxtext")
let allButtons = document.querySelectorAll("button")
let toggle = document.querySelector(".toggle")
let toggleBall = document.querySelector(".toggleball")
let mainBg = document.querySelector(".mainbackground")
let resultBg = document.querySelector(".resultboxbackground")
let title = document.querySelector("h1")
let themeText = document.querySelector(".themetext")
let themeNumbers = document.querySelectorAll(".themenumbers")
let whiteButtons = document.querySelectorAll(".whitebutton")
let blueButton = document.querySelector(".bluebutton")
let resetButton = document.querySelector(".resetbutton")
let redButton = document.querySelector(".redbutton")
resultText.textContent = "0"
let current = ""
for (let i = 0; i < allButtons.length; i++) {
    let btn = allButtons[i]
    btn.onclick = function () {
        let value = btn.textContent
        if (value === "RESET") {
            current = ""
            resultText.textContent = "0"
            return
        }
        if (value === "DEL") {
            let newCurrent = ""
            for (let j = 0; j < current.length - 1; j++) {
                newCurrent = newCurrent + current[j]
            }
            current = newCurrent
            if (current === "") {
                resultText.textContent = "0"
            } else {
                resultText.textContent = current
            }
            return
        }
        //replaceAll("x", "*") ცვლის გამრავლების სიმბოლო x - ს JavaScript - ის ოპერატორ * -ით.
        //eval(expr) ასრულებს ტექსტში ჩაწერილ მათემატიკურ გამოსახულებას(მაგ. "12*3" -> 36).
        if (value === "=") {
            let expr = current.replaceAll("x", "*")
            let ans = eval(expr)
            current = String(ans)
            resultText.textContent = current
            return
        }
        current = current + value
        resultText.textContent = current
    }
}
let theme = 1
toggle.style.justifyContent = "flex-start"
toggle.style.padding = "0 5px"
toggle.addEventListener("click", (event) => {
    if (theme === 1) {
        theme = 2
        toggle.style.justifyContent = "center"
        toggle.style.backgroundColor = "rgb(210, 205, 205)"
        toggleBall.style.backgroundColor = "rgb(200, 84, 2)"
        body.style.backgroundColor = "rgb(230, 230, 230)"
        mainBg.style.backgroundColor = "rgb(210, 205, 205)"
        resultBg.style.backgroundColor = "rgb(238, 238, 238)"
        resultText.style.color = "rgb(54, 54, 44)"
        title.style.color = "rgb(54, 54, 44)"
        themeText.style.color = "rgb(54, 54, 44)"
        for (let i = 0; i < themeNumbers.length; i++) {
            themeNumbers[i].style.color = "rgb(54, 54, 44)"
        }
        for (let i = 0; i < whiteButtons.length; i++) {
            whiteButtons[i].style.backgroundColor = "rgb(229, 228, 225)"
            whiteButtons[i].style.color = "rgb(54, 54, 44)"
        }
        blueButton.style.backgroundColor = "rgb(55, 129, 135)"
        resetButton.style.backgroundColor = "rgb(55, 129, 135)"
        redButton.style.backgroundColor = "rgb(200, 84, 2)"
        redButton.style.color = "white"
    } else {
        theme = 1
        toggle.style.justifyContent = "flex-start"
        toggle.style.backgroundColor = "rgb(36, 45, 68)"
        toggleBall.style.backgroundColor = "rgb(208, 63, 47)"
        body.style.backgroundColor = "rgb(58, 71, 100)"
        mainBg.style.backgroundColor = "rgb(36, 45, 68)"
        resultBg.style.backgroundColor = "rgb(24, 31, 51)"
        resultText.style.color = "white"
        title.style.color = "white"
        themeText.style.color = "white"
        for (let i = 0; i < themeNumbers.length; i++) {
            themeNumbers[i].style.color = "white"
        }
        for (let i = 0; i < whiteButtons.length; i++) {
            whiteButtons[i].style.backgroundColor = "rgb(234, 227, 220)"
            whiteButtons[i].style.color = "rgb(67, 74, 89)"
        }
        blueButton.style.backgroundColor = "rgb(100, 113, 152)"
        resetButton.style.backgroundColor = "rgb(100, 113, 152)"
        redButton.style.backgroundColor = "rgb(208, 63, 47)"
        redButton.style.color = "white"
    }
})