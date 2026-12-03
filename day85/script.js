// 1. 
//  გამოიყენე while.
//  დაბეჭდე რიცხვები 1-დან 10-ის ჩათვლით.
let i = 1
while (i <= 10) {
    console.log(i)
    i = i + 1
}

// 2. 
//  დაბეჭდე ყველა ლუწი რიცხვი 2 - დან 20 - მდე.
//  გამოიყენე while.
let i2 = 2
while (i2 < 22) {
    console.log(i2)
    i2 = i2 + 2
}

// 3. 
//  შექმენი ცვლადი num = 10.
//  დაბეჭდე რიცხვები 10-დან 1-მდე.
let num = 10
do {
    console.log(num)
    num = num - 1
} while (num >= 1);

// 4. 
//  შექმენი ცვლადი sum = 0.
//  იპოვე რიცხვების ჯამი 1-დან 50-მდე.
let sum = 0
let i3 = 1
while (i3 <= 50) {
    sum = sum + i3
    i3 = i3 + 1
}
console.log(sum)

// 5. 
//  დაბეჭდე 1-დან 100-მდე ყველა რიცხვი, რომელიც 5-ზე უნაშთოდ იყოფა.
let i4 = 1
while (i4 <= 100) {
    if (i4 % 5 == 0) {
        console.log(i4)
    }
    i4 = i4 + 1
}

// 6.
//  გამოიყენე do while.
//  დაბეჭდე ყველა რიცხვი 1-დან 15-მდე.
let i5 = 1
do {
    console.log(i5)
    i5 = i5 + 1
} while (i5 <= 15);

// 7. 
//  იპოვე 1-დან 20-მდე არსებული ყველა ლუწი რიცხვის ჯამი.
let sum2 = 0
let i6 = 1
while (i6 <= 20) {
    sum2 = sum2 + i6
    i6 = i6 + 1
}
console.log(sum2)

// 8. 
// დაბეჭდე რიცხვები 20-დან 1-მდე.
let i7 = 20
do {
    console.log(i7)
    i7 = i7 - 1
} while (i7 >= 1);

// 9. 
//  შექმენი ცვლადი num = 3.
// ყოველ გამეორებაზე დაამატე 3.
//  დაბეჭდე რიცხვები 3 - დან 30 - მდე.
let num2 = 3
while (num2 <= 30) {
    console.log(num2)
    num2 = num2 + 3
}

// 10. 
// შექმენი ცვლადი num = 1.
// გამოიყენე do while.
// ციკლში შეამოწმე, იყოფა თუ არა რიცხვი 7 - ზე.
// დაბეჭდე შესაბამისი შეტყობინება.
let num3 = 1
do {
    if (num3 % 7 == 0) {
        console.log(true)
    }
    else {
        console.log(false)
    }
    num3 = num3 + 1
} while (num3 <= 50);

// 11. 
//  შექმენი მასივი:
// let numbers = [10, 20, 30, 40, 50];
// while ციკლით გადაუარე მასივს.
// დაბეჭდე ყველა ელემენტი.
let numbers = [10, 20, 30, 40, 50];
let i8 = 0
while (numbers[i8]) {
    console.log(numbers[i8])
    i8 = i8 + 1
}

// 12.
//  შექმენი მასივი:
// let numbers = [3, 8, 12, 5, 17, 20, 9];
// გადაუარე მასივს while-ით.
// დაბეჭდე მხოლოდ ლუწი რიცხვები.
let numbers2 = [3, 8, 12, 5, 17, 20, 9];
let i9 = 0
while (numbers2[i9]) {
    if (numbers2[i9] % 2 == 0) {
        console.log(numbers2[i9])
    }
    i9 = i9 + 1
}

// 13. 
// შექმენი მასივი:
// let numbers = [4, 15, 7, 22, 9, 30, 2];
// დაბეჭდე მხოლოდ ის რიცხვები, რომლებიც 10 - ზე მეტია.
let numbers3 = [4, 15, 7, 22, 9, 30, 2];
let i10 = 0
while (numbers3[i10]) {
    if (numbers3[i10] > 10) {
        console.log(numbers3[i10])
    }
    i10 = i10 + 1
}

// 14. 
// შექმენი მასივი:
// let numbers = [-5, 10, -2, 7, 0, 15, -8];
//  დაითვალე რამდენი დადებითი რიცხვია მასივში.
//  ბოლოს დაბეჭდე რაოდენობა.
let numbers4 = [-5, 10, -2, 7, 0, 15, -8];
let i11 = 0
let count = 0
while (i11 < numbers4.length) {
    if (numbers4[i11] > 0) {
        count = count + 1
    }
    i11 = i11 + 1
}
console.log(count)

// 15. 
// შექმენი მასივი:
// let numbers = [2, 8, 12, 5, 19, 30];
// შეამოწმე, არის თუ არა მასივში რიცხვი 5.
// თუ იპოვი, დაბეჭდე "ვიპოვე!".
let numbers5 = [2, 8, 12, 5, 19, 30];
let i12 = 0
while (numbers5[i12]) {
    if (numbers5[i12] == 5) {
        console.log("ვიპოვე!")
    }
    i12 = i12 + 1
}

// 16. 
// შექმენი მასივი:
// let fruits = ["ვაშლი", "ბანანი", "მსხალი", "ატამი"];
// do while ციკლით დაბეჭდე ყველა ხილი.
let fruits = ["ვაშლი", "ბანანი", "მსხალი", "ატამი"];
let i13 = 0
do {
    console.log(fruits[i13])
    i13 = i13 + 1
} while (fruits[i13]);

// 17. 
// შექმენი მასივი:
// let names = ["ნიკა", "გიორგი", "ანა", "მარიამი"];
// შეამოწმე, არის თუ არა მასივში სახელი "ანა".
// თუ იპოვი, დაბეჭდე "სახელი არსებობს".
let names = ["ნიკა", "გიორგი", "ანა", "მარიამი"];
let i14 = 0
while (names[i14]) {
    if (names[i14] == "ანა") {
        console.log("სახელი არსებობს")
    }
    i14 = i14 + 1
}

// 18. 
// შექმენი მასივი:
// let numbers = [45, 120, 80, 250, 60, 300];
// დაბეჭდე მხოლოდ 100 - ზე დიდი რიცხვები.
let numbers6 = [45, 120, 80, 250, 60, 300];
let i15 = 0
while (numbers6[i15]) {
    if (numbers6[i15] > 100) {
        console.log(numbers6[i15])
    }
    i15 = i15 + 1
}

// 19. 
// შექმენი მასივი:
// let numbers = [-3, 5, -8, 10, -2, 7];
// დაითვალე რამდენი უარყოფითი რიცხვია მასივში.
let numbers7 = [-3, 5, -8, 10, -2, 7];
let i16 = 0
let count2 = 0
while (numbers7[i16]) {
    if (numbers7[i16] < 0) {
        count2 = count2 + 1
    }
    i16 = i16 + 1
}
console.log(count2)

// 20. 
// შექმენი მასივი:
// let colors = ["red", "blue", "green", "yellow"];
// შეამოწმე, არის თუ არა "green" მასივში.
// თუ არსებობს, დაბეჭდე "Green არსებობს მასივში".
// სხვა შემთხვევაში დაბეჭდე "Green ვერ მოიძებნა".
let colors = ["red", "blue", "green", "yellow"];
let i17=0
while(colors[i17]){
    if(colors[i17]=="green"){
        console.log("Green არსებობს მასივში")
    }
    else{
        console.log("Green ვერ მოიძებნა")
    }
    i17=i17+1
}
