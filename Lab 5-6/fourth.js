let arr = [];
for (let i = 0; i < 14; i++) {
    arr.push(Math.sin(i));
}

console.log("Исходный массив:", arr.map(v => v.toFixed(4)));

arr.sort((a, b) => a - b);

console.log("Отсортированный массив (по возрастанию):", arr.map(v => v.toFixed(4)));

let now = new Date();
let year = now.getFullYear();
let month = String(now.getMonth() + 1).padStart(2, '0');
let day = String(now.getDate()).padStart(2, '0');
console.log(`\nТекущая дата в формате "год-месяц-день": ${year}-${month}-${day}`);

let milliseconds = Date.parse(now); 
console.log(`Миллисекунд с 01.01.1970: ${milliseconds}`);

let seconds = Math.floor(now.getTime() / 1000);
console.log(`Секунд с 01.01.1970: ${seconds}`);

let birthDate = new Date(1995, 4, 15); 
let birthDayNumber = birthDate.getDay();
let daysOfWeek = ["воскресенье", "понедельник", "вторник", "среда", "четверг", "пятница", "суббота"];
console.log(`День рождения (15.05.1995): номер дня недели = ${birthDayNumber} (${daysOfWeek[birthDayNumber]})`);

let R = 5, r = 3, h = 7;
let l = Math.sqrt(h * h + (R - r) * (R - r)); 
let lateralArea = Math.PI * (R + r) * l;
let baseArea = Math.PI * (R * R + r * r);
let totalArea = lateralArea + baseArea;

console.log(`\nПлощадь усеченного конуса (R=${R}, r=${r}, h=${h}): ${totalArea.toFixed(4)}`);