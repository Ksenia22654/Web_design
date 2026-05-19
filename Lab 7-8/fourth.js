// ========== 1. Массив из 14 элементов ==========
// Заполнение по формуле sin(x), где x = i (от 0 до 13)
let arr = [];
for (let i = 0; i < 14; i++) {
    arr.push(Math.sin(i));
}

console.log("Исходный массив:", arr.map(v => v.toFixed(4)));

// Сортировка по возрастанию
arr.sort((a, b) => a - b);

console.log("Отсортированный массив (по возрастанию):", arr.map(v => v.toFixed(4)));

// ========== 2. Текущая дата ==========
// Формат: Год, месяц, день
let now = new Date();
let year = now.getFullYear();
let month = String(now.getMonth() + 1).padStart(2, '0');
let day = String(now.getDate()).padStart(2, '0');
console.log(`\nТекущая дата в формате "год-месяц-день": ${year}-${month}-${day}`);

// 2.1 DataParse (в JS аналог - Date.parse)
let milliseconds = Date.parse(now); // миллисекунд с 01.01.1970
console.log(`Миллисекунд с 01.01.1970: ${milliseconds}`);

// 2.2 getTime -> секунды
let seconds = Math.floor(now.getTime() / 1000);
console.log(`Секунд с 01.01.1970: ${seconds}`);

// 2.3 День рождения (пример: 15 мая 1995)
let birthDate = new Date(1995, 4, 15); // месяц 4 = май (0-11)
let birthDayNumber = birthDate.getDay(); // 0=воскресенье ... 6=суббота
let daysOfWeek = ["воскресенье", "понедельник", "вторник", "среда", "четверг", "пятница", "суббота"];
console.log(`День рождения (15.05.1995): номер дня недели = ${birthDayNumber} (${daysOfWeek[birthDayNumber]})`);

// ========== 3. Вычислить площадь усеченного конуса ==========
// Формула: S = π * (R^2 + r^2 + R*r) * sqrt(h^2 + (R-r)^2) — это площадь боковой поверхности + оснований?
// Обычно "площадь усеченного конуса" = боковая поверхность + два основания
// Боковая поверхность: π * (R + r) * l, где l = sqrt(h^2 + (R-r)^2)
// Полная площадь: π * (R^2 + r^2 + (R+r)*l)
// Возьмем конкретные числа: R=5, r=3, h=7

let R = 5, r = 3, h = 7;
let l = Math.sqrt(h * h + (R - r) * (R - r)); // образующая
let lateralArea = Math.PI * (R + r) * l;
let baseArea = Math.PI * (R * R + r * r);
let totalArea = lateralArea + baseArea;

console.log(`\nПлощадь усеченного конуса (R=${R}, r=${r}, h=${h}): ${totalArea.toFixed(4)}`);