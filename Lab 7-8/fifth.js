// ========== Задание 1 ==========
// Исходный массив R из k элементов (k=3)
let R = ['a', 'b', 'c'];
console.log("1. Исходный массив R:", R);

// Добавляем m=2 числовых элементов в начало
let m1 = 2;
for (let i = m1; i > 0; i--) {
    R.unshift(i); // добавляем числа 2, 1 в начало
}
console.log("После добавления 2 чисел в начало:", R);

// Добавляем n=4 текстовых элементов в конец
let n1 = 4;
let textElements = ['x', 'y', 'z', 'w'];
for (let i = 0; i < n1; i++) {
    R.push(textElements[i]);
}
console.log("После добавления 4 текстовых элементов в конец:", R);
console.log("Конечный массив R (длина должна быть 3+2+4=9):", R);

// ========== Задание 2 ==========
// Двухмерный массив размерностью m × n (2 × 4)
let m2 = 2, n2 = 4;
let matrix = [];

// Заполняем случайными равномерно распределенными числами (от 0 до 100)
for (let i = 0; i < m2; i++) {
    let row = [];
    for (let j = 0; j < n2; j++) {
        row.push(Math.floor(Math.random() * 101)); // целые числа 0..100
    }
    matrix.push(row);
}

console.log("\n2. Исходная матрица 2×4:");
console.table(matrix);

// Сортируем строки с четными номерами (индексы: 0, 2, 4...)
// В данном случае m=2, четные индексы строк: 0
for (let i = 0; i < matrix.length; i++) {
    if (i % 2 === 0) {
        matrix[i].sort((a, b) => a - b); // по возрастанию
        console.log(`Строка ${i} отсортирована по возрастанию`);
    }
}

console.log("Матрица после сортировки четных строк:");
console.table(matrix);

// ========== Задание 3 ==========
// Двухмерный массив размерностью k × m (3 × 2)
let k3 = 3, m3 = 2;
let mixedArray = [];

// Создаем смешанный массив (числа и строки)
for (let i = 0; i < k3; i++) {
    let row = [];
    for (let j = 0; j < m3; j++) {
        if ((i + j) % 2 === 0) {
            row.push(Math.floor(Math.random() * 100)); // число
        } else {
            row.push(`text_${i}_${j}`); // строка
        }
    }
    mixedArray.push(row);
}

console.log("\n3. Исходный смешанный массив 3×2:");
console.table(mixedArray);

// Преобразуем все числовые элементы в строки с помощью join
let stringifiedArray = mixedArray.map(row =>
    row.map(cell => String(cell))
);
console.log("После преобразования чисел в строки (все элементы — строки):");
console.table(stringifiedArray);

// Изменяем порядок следования элементов массива на обратный
let reversedArray = [...stringifiedArray].reverse();
console.log("Массив с обратным порядком строк:");
console.table(reversedArray);

// ========== Задание 4 ==========
// Двухмерный текстовый массив размерностью m × k (2 × 3)
let m4 = 2, k4 = 3;
let textMatrix = [];

// Создаем исходный текстовый массив
for (let i = 0; i < m4; i++) {
    let row = [];
    for (let j = 0; j < k4; j++) {
        row.push(`str_${i}_${j}`);
    }
    textMatrix.push(row);
}

console.log("\n4. Исходный текстовый массив 2×3:");
console.table(textMatrix);

// Добавляем (k - 4) строк в начало массива (k4=3, k4-4 = -1)
// Внимание: k - 4 = -1, значит, ничего не добавляем, но по логике задания:
// Если значение отрицательное — либо пропускаем, либо берем модуль.
// Интерпретирую как "добавить 1 строку" (поскольку 3-4=-1, но обычно берут |k-4|)
let rowsToAdd = Math.abs(k4 - 4); // |3-4| = 1
for (let i = 0; i < rowsToAdd; i++) {
    textMatrix.unshift([`new_start_row_${i}_a`, `new_start_row_${i}_b`, `new_start_row_${i}_c`]);
}
console.log(`После добавления ${rowsToAdd} строк в начало (unshift):`);
console.table(textMatrix);

// Удаляем (m - 3) строк из конца (m4=2, m4-3 = -1)
let rowsToRemove = Math.abs(m4 - 3); // |2-3| = 1
for (let i = 0; i < rowsToRemove; i++) {
    textMatrix.pop(); // удаляем из конца
}
console.log(`После удаления ${rowsToRemove} строк из конца (pop):`);
console.table(textMatrix);

// Дополнительно: демонстрация shift() и pop() по заданию
// (в задании сказано: "добавить строки с помощью unshift/push, удалить с помощью shift/pop")
console.log("\nДемонстрация shift() и pop():");
let demoArray = ['первый', 'второй', 'третий', 'четвертый'];
console.log("Исходный массив:", demoArray);
let removedFromStart = demoArray.shift();
console.log(`shift() удалил: "${removedFromStart}", осталось:`, demoArray);
let removedFromEnd = demoArray.pop();
console.log(`pop() удалил: "${removedFromEnd}", осталось:`, demoArray);