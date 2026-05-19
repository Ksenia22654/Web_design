 let originalNumber = 278.785;
        
        let absValue = Math.abs(originalNumber);

        let n1 = 1;
        let multiplier = Math.pow(10, n1);
        let roundedValue = Math.round(absValue * multiplier) / multiplier;
        
        let task1Div = document.getElementById('task1Result');
        task1Div.innerHTML = `
            Исходное число: ${originalNumber}<br>
            Модуль числа (Math.abs): ${absValue}<br>
            Округление до ${n1} знака (Math.round): <strong>${roundedValue}</strong>
        `;

        let n2 = 8;
        let numbersArray = [];
        
        for (let i = 0; i < n2; i++) {
            let randomValue = (Math.random() * 150 - 50).toFixed(2);
            numbersArray.push(parseFloat(randomValue));
        }
    
        let minValue = Math.min(...numbersArray);
        
        let task2Div = document.getElementById('task2Result');
        task2Div.innerHTML = `
            Массив из ${n2} вещественных чисел:<br>
            [ ${numbersArray.join(', ')} ]<br>
            Минимальный элемент (Math.min): <strong>${minValue}</strong>
        `;
        
        console.log('Задание 1 - Модуль:', absValue, 'Округлённый:', roundedValue);
        console.log('Задание 2 - Массив:', numbersArray, 'Минимум:', minValue);