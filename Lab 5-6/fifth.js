let R = ['a', 'b', 'c'];
console.log("1. Исходный массив R:", R);

let m1 = 2;
for (let i = m1; i > 0; i--) {
    R.unshift(i); 
}
console.log("После добавления 2 чисел в начало:", R);

let n1 = 4;
let textElements = ['x', 'y', 'z', 'w'];
for (let i = 0; i < n1; i++) {
    R.push(textElements[i]);
}
console.log("После добавления 4 текстовых элементов в конец:", R);
console.log("Конечный массив R (длина должна быть 3+2+4=9):", R);

let m2 = 2, n2 = 4;
let matrix = [];

for (let i = 0; i < m2; i++) {
    let row = [];
    for (let j = 0; j < n2; j++) {
        row.push(Math.floor(Math.random() * 101)); 
    }
    matrix.push(row);
}

console.log("\n2. Исходная матрица 2×4:");
console.table(matrix);

for (let i = 0; i < matrix.length; i++) {
    if (i % 2 === 0) {
        matrix[i].sort((a, b) => a - b);
        console.log(`Строка ${i} отсортирована по возрастанию`);
    }
}

console.log("Матрица после сортировки четных строк:");
console.table(matrix);

let k3 = 3, m3 = 2;
let mixedArray = [];

for (let i = 0; i < k3; i++) {
    let row = [];
    for (let j = 0; j < m3; j++) {
        if ((i + j) % 2 === 0) {
            row.push(Math.floor(Math.random() * 100)); 
        } else {
            row.push(`text_${i}_${j}`); 
        }
    }
    mixedArray.push(row);
}

console.log("\n3. Исходный смешанный массив 3×2:");
console.table(mixedArray);

let stringifiedArray = mixedArray.map(row =>
    row.map(cell => String(cell))
);
console.log("После преобразования чисел в строки (все элементы — строки):");
console.table(stringifiedArray);

let reversedArray = [...stringifiedArray].reverse();
console.log("Массив с обратным порядком строк:");
console.table(reversedArray);
let m4 = 2, k4 = 3;
let textMatrix = [];

for (let i = 0; i < m4; i++) {
    let row = [];
    for (let j = 0; j < k4; j++) {
        row.push(`str_${i}_${j}`);
    }
    textMatrix.push(row);
}

console.log("\n4. Исходный текстовый массив 2×3:");
console.table(textMatrix);

let rowsToAdd = Math.abs(k4 - 4); 
for (let i = 0; i < rowsToAdd; i++) {
    textMatrix.unshift([`new_start_row_${i}_a`, `new_start_row_${i}_b`, `new_start_row_${i}_c`]);
}
console.log(`После добавления ${rowsToAdd} строк в начало (unshift):`);
console.table(textMatrix);

let rowsToRemove = Math.abs(m4 - 3); 
for (let i = 0; i < rowsToRemove; i++) {
    textMatrix.pop();
}
console.log(`После удаления ${rowsToRemove} строк из конца (pop):`);
console.table(textMatrix);

console.log("\nДемонстрация shift() и pop():");
let demoArray = ['первый', 'второй', 'третий', 'четвертый'];
console.log("Исходный массив:", demoArray);
let removedFromStart = demoArray.shift();
console.log(`shift() удалил: "${removedFromStart}", осталось:`, demoArray);
let removedFromEnd = demoArray.pop();
console.log(`pop() удалил: "${removedFromEnd}", осталось:`, demoArray);