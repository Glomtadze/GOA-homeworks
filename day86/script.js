// 1)შექმენი product ობიექტი.
// დაამატე:
// name
// price
// quantity
// გაზარდე რაოდენობა 10 - ით.
// შეამცირე ფასი 20 - ით.
// გამოიტანე საბოლოო მონაცემები.
const product = {
    name: "bread",
    price: 50,
    quantity: 5,
}
product.quantity += 10
product.price -= 20
console.log(product)

// 2)შექმენი user ობიექტი.
//     დაამატე:
// username
// email
// age
// isOnline
// შეცვალე isOnline მნიშვნელობა.
// დაამატე country property.
const user = {
    username: "gio",
    email: "test@gmail.com",
    age: 16,
    isOnline: true,
}
user.isOnline = false
user.country = "georgia"
console.log(user)

// 3)შექმენი pet ობიექტი.
//     დაამატე:
// name
// type
// age
// color
// შეცვალე ცხოველის ასაკი.
// წაშალე color property.
const pet = {
    name: "doberman",
    type: "dog",
    age: 2,
    color: "black"
}
delete pet.color
pet.age = 3
console.log(pet)

// 4)შექმენი student ობიექტი შემდეგი თვისებებით:
// name
// age
// grade
// შექმენი მეთოდი getInfo(), რომელიც this - ის გამოყენებით დააბრუნებს წინადადებას:
// "My name is Giorgi, I am 16 years old and I study in grade 10."
const student = {
    name: "Giorgi",
    age: 16,
    grade: 10,
    getInfo: function () {
        return `My name is ${this.name}, I am ${this.age} years old and I study in grade ${this.grade}.`
    }
}
console.log(student.getInfo())

// 5)შექმენი car ობიექტი:
// brand
// model
// year
// color
// შექმენი მეთოდი getCarInfo(), რომელიც გამოიტანს მანქანის სრულ ინფორმაციას this - ის გამოყენებით.
const car = {
    brand: "Aston Martin",
    model: "dbx707",
    year: 2025,
    color: "black",
    getcarinfo: function () {
        return `brand is ${this.brand} model is ${this.model} year is ${this.year} and it is in ${this.color}`
    }
}
console.log(car.getcarinfo())

// 6)შექმენი phone ობიექტი:
// brand
// model
// price
// შექმენი მეთოდი getPrice(), რომელიც დააბრუნებს ტელეფონის ფასს.
// შექმენი მეთოდი increasePrice(), რომელიც ტელეფონის ფასს 100 - ით გაზრდის.
const phone = {
    brand: "iphone",
    model: "18Pro max",
    price: 1500,
    getPrice: function () {
        return this.price
    },
    increasePrice: function () {
        return this.price = this.price + 100
    }
}
console.log(phone.increasePrice())
// 7) შექმენი player ობიექტი:
// name
// team
// goals
// assists
// შექმენი მეთოდი getStats(), რომელიც გამოიტანს ფეხბურთელის სახელს, გუნდს, გოლებისა და ასისტების რაოდენობას.
const player = {
    name: "ronaldo",
    team: "Al-Nassr",
    goals: 988,
    assists: 291,
    getstats: function () {
        return `name is ${this.name} playing in ${this.team} have ${this.goals} goals and ${this.assists} assists`
    }
}
console.log(player.getstats())

// 8) შექმენი bankAccount ობიექტი:
// owner
// balance
// შექმენი ორი მეთოდი:
// deposit(amount) – ანგარიშზე დაამატოს მიღებული თანხა.
//     withdraw(amount) – ანგარიშს გამოაკლოს მიღებული თანხა.
// ორივე მეთოდში გამოიყენე this.balance.
const bankAccount = {
    owner: "gio",
    balance: 150000,
    deposit: function (amount) {
        this.balance = this.balance + amount
    },
    withdraw: function (amount) {
        this.balance = this.balance - amount
    }
}

// 9) შექმენი book ობიექტი:
// title
// author
// pages
// currentPage
// შექმენი მეთოდი readPages(number), რომელიც currentPage - ს გაზრდის მიღებული რიცხვით.
// შექმენი მეთოდი getProgress(), რომელიც გამოიტანს წაკითხული გვერდების რაოდენობას.
const book = {
    title: "1984",
    author: "George Orwell",
    pages: 330,
    currentpage: 200,
    readpages: function (number) {
        this.currentpage = this.currentpage + number
    },
    getprogress: function () {
        return this.currentpage
    }
}

// 10) შექმენი product ობიექტი:
// name
// price
// quantity
// შექმენი მეთოდი sell(amount), რომელიც გაყიდული პროდუქციის რაოდენობას გამოაკლებს მარაგს.

// შექმენი მეთოდი getTotalPrice(), რომელიც დააბრუნებს დარჩენილი პროდუქციის საერთო ღირებულებას.
const product2={
    name:"chocolate",
    price:30,
    quantity:3,
    sell:function(amount){
        this.quantity=this.quantity-amount
    },
    gettotalprice:function(){
        return this.quantity*this.price
    }
}