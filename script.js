// 1. Вік і категорія
let age = 25;

if (age < 0) {
  console.log("Некоректні дані");
} else if (age <= 11) {
  console.log("Дитина");
} else if (age <= 17) {
  console.log("Підліток");
} else if (age <= 59) {
  console.log("Дорослий");
} else {
  console.log("Пенсіонер");
}


// 2. Число 0–9 → спецсимвол
let digit = 3;
let symbols = [")", "!", "@", "#", "$", "%", "^", "&", "*", "("];
console.log(symbols[digit]);


// 3. Сума чисел у діапазоні
let start = 1;
let end = 10;
let sum = 0;

for (let i = start; i <= end; i++) {
  sum += i;
}
console.log(sum);


// 4. НСД двох чисел
let a = 48;
let b = 18;

while (b !== 0) {
  let temp = b;
  b = a % b;
  a = temp;
}
console.log(a);


// 5. Усі дільники числа
let number = 12;
let divisors = [];

for (let i = 1; i <= number; i++) {
  if (number % i === 0) {
    divisors.push(i);
  }
}
console.log(divisors.join(" "));



// 1. П’ятизначне число — паліндром
let num = "12321";

if (num === num.split("").reverse().join("")) {
  console.log("Паліндром");
} else {
  console.log("Не паліндром");
}


// 2. Сума зі знижкою
let price = 450;
let discount = 0;

if (price >= 200 && price < 300) {
  discount = 0.03;
} else if (price >= 300 && price < 500) {
  discount = 0.05;
} else if (price >= 500) {
  discount = 0.07;
}

let finalPrice = price - price * discount;
console.log(finalPrice);


// 3. Статистика 10 чисел
let numbers = [5, -3, 0, 8, -1, 4, 0, 7, -6, 2];

let positive = 0;
let negative = 0;
let zeros = 0;
let even = 0;
let odd = 0;

for (let n of numbers) {
  if (n > 0) positive++;
  else if (n < 0) negative++;
  else zeros++;

  if (n % 2 === 0) even++;
  else odd++;
}

console.log(positive, negative, zeros, even, odd);


// 4. Дні тижня (без confirm — просто вивід)
let days = ["Понеділок", "Вівторок", "Середа", "Четвер", "Пʼятниця", "Субота", "Неділя"];

for (let day of days) {
  console.log(day);
}