//1
const inp1 = document.getElementById("inp1")
const par1 = document.getElementById("par1")
inp1.addEventListener("change", () => {
    par1.innerHTML = inp1.value
})

//2
const inp2 = document.getElementById("inp2")
const par2 = document.getElementById("par2")
inp2.addEventListener("change", () => {
    par2.innerHTML = inp2.value
})

//3
const inp3 = document.getElementById("inp3")
const par3 = document.getElementById("par3")
inp3.addEventListener("change", () => {
    par3.style.fontSize = `${inp3.value}px`
})

//4
const inp4 = document.getElementById("inp4")
const check = document.getElementById("pass")
check.addEventListener("change", () => {
    // inp4.type = check.checked ? "text" : "password";
    if(check.checked==true){
        inp4.type="text"
    }
    else{
        inp4.type="password"
    }
})

//5
const colors = document.getElementById("colors")
const par4 = document.getElementById("par4")
colors.addEventListener("change", () => {
    par4.style.color = colors.value
})

//6
const box=document.getElementById("box")
const par5=document.getElementById("par5")
box.addEventListener("click",() =>{
    if (par5.style.display=="none") {
        par5.style.display="block"
    } 
    else{
        par5.style.display="none"
    }
})

//7
const sel2=document.getElementById("sel2")
const par6=document.getElementById("par6")
sel2.addEventListener("change" , ()=>{
    par6.innerHTML=`${sel2.value} score`
})

//8
const num1=document.getElementById("num1")
const num2=document.getElementById("num2")
const par7=document.getElementById("par7")
num1.addEventListener("change" , () =>{
    par7.innerHTML=Number(num1.value)+Number(num2.value)
})
num2.addEventListener("change" , () =>{
    par7.innerHTML=Number(num1.value)+Number(num2.value)
})