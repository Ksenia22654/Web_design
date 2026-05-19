// ========== ЗАДАНИЕ 1 ==========
        // Исходное число (в таблице 278,785 – заменяем запятую на точку)
        let originalNumber = 278.785;
        
        // 1. Вычисляем модуль числа (Math.abs)
        let absValue = Math.abs(originalNumber);
        
        // 2. Округление до n = 1 знака в дробной части с помощью Math.round
        let n1 = 1;
        let multiplier = Math.pow(10, n1);
        let roundedValue = Math.round(absValue * multiplier) / multiplier;
        
        // Выводим результат первого задания
        let task1Div = document.getElementById('task1Result');
        task1Div.innerHTML = `
            Исходное число: ${originalNumber}<br>
            Модуль числа (Math.abs): ${absValue}<br>
            Округление до ${n1} знака (Math.round): <strong>${roundedValue}</strong>
        `;
        
        // ========== ЗАДАНИЕ 2 ==========
        // Создаём массив из n = 8 вещественных чисел
        let n2 = 8;
        let numbersArray = [];
        
        // Заполняем массив случайными вещественными числами от -50 до 100 для наглядности
        for (let i = 0; i < n2; i++) {
            // Генерируем число с двумя знаками после запятой для красоты
            let randomValue = (Math.random() * 150 - 50).toFixed(2);
            numbersArray.push(parseFloat(randomValue));
        }
        
        // Можно также задать конкретный массив, если не нужна случайность (раскомментировать при желании):
        // numbersArray = [12.5, -3.2, 8.7, 0.4, -15.9, 23.1, 7.3, -0.8];
        
        // Находим минимальный элемент с помощью Math.min
        // Math.min не принимает массив напрямую, поэтому используем spread-оператор
        let minValue = Math.min(...numbersArray);
        
        // Выводим результат второго задания
        let task2Div = document.getElementById('task2Result');
        task2Div.innerHTML = `
            Массив из ${n2} вещественных чисел:<br>
            [ ${numbersArray.join(', ')} ]<br>
            Минимальный элемент (Math.min): <strong>${minValue}</strong>
        `;
        
        // Дополнительный вывод в консоль для проверки
        console.log('Задание 1 - Модуль:', absValue, 'Округлённый:', roundedValue);
        console.log('Задание 2 - Массив:', numbersArray, 'Минимум:', minValue);