let lang = "рус"; 

let days;
if (lang === "рус") {
    days = ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота", "Воскресенье"];
} else if (lang === "анг") {
    days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
} else if (lang === "бел") {
    days = ["Панядзелак", "Аўторак", "Серада", "Чацвер", "Пятніца", "Субота", "Нядзеля"];
} else if (lang === "нем") {
    days = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
} else {
    days = ["Ошибка: неизвестный язык"];
}

console.log("Задача 1. Массив дней недели на русском:", days);

let str = "abcde12345";
let k = 2; 
if (k < 0 || k >= str.length) {
    console.log("Задача 2. Ошибка: k выходит за пределы строки");
} else {
    let char = str[k];
    let isLetter = /[a-zA-Zа-яА-ЯёЁ]/.test(char);
    
    let digitsSum = 0;
    for (let i = 0; i < str.length; i++) {
        if (!isNaN(parseInt(str[i]))) {
            digitsSum += parseInt(str[i]);
        }
    }
    let isSumEven = digitsSum % 2 === 0;
    
    console.log(`Задача 2. Символ с номером ${k}: "${char}"`);
    console.log(`Буква? ${isLetter}`);
    console.log(`Сумма цифр в строке: ${digitsSum}, четная? ${isSumEven}`);
    console.log(`Результат: символ буква и сумма цифр четна? ${isLetter && isSumEven}`);
}

let day = 15;
let month = 3;  
let year = 2024;

let season;
if (month === 12 || month === 1 || month === 2) season = "Зима";
else if (month >= 3 && month <= 5) season = "Весна";
else if (month >= 6 && month <= 8) season = "Лето";
else season = "Осень";

let decade;
if (day >= 1 && day <= 10) decade = "Первая декада";
else if (day >= 11 && day <= 20) decade = "Вторая декада";
else decade = "Третья декада";

let isLeap = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);

console.log("Задача 3.");
console.log(`Дата: ${day}.${month}.${year}`);
console.log(`Время года: ${season}`);
console.log(`Декада месяца: ${decade}`);
console.log(`Високосный год? ${isLeap ? "Да" : "Нет"}`);

let arr = [];
for (let i = 0; i < 25; i++) {
    arr.push(Math.floor(Math.random() * 201) - 100); 
}
console.log("Задача 4. Массив:", arr);

let sumEven = 0;
for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) sumEven += arr[i];
}

let productOddIndex = 1;
let hasOddIndex = false;
for (let i = 0; i < arr.length; i++) {
    if (i % 2 !== 0) { 
        productOddIndex *= arr[i];
        hasOddIndex = true;
    }
}
if (!hasOddIndex) productOddIndex = 0; 

console.log(`СЧЭ (сумма четных элементов): ${sumEven}`);
console.log(`ПЭНН (произведение элементов с нечетными номерами): ${productOddIndex}`);