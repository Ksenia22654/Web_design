const rusAlphabet = 'абвгдеёжзийклмнопрстуфх'; 

        const indexes = [1, 3, 5, 6, 8, 9]; 
        const variantNumber = 1;

        let selectedLetters = indexes.map(i => rusAlphabet[i-1]);

        let alertStr = '';
        for (let i = 0; i < selectedLetters.length; i++) {
            alertStr += selectedLetters[i];
            if (i !== selectedLetters.length - 1) {
                alertStr += `-${variantNumber}-`;
            } else {
                alertStr += `-${variantNumber}`;
            }
        }
        alert(`Задание 1: ${alertStr}`);


        let digitsStr = indexes.map(i => i.toString().padStart(2, '0')).join('');
        console.log("Строка из цифр:", digitsStr); 

        let threeDigitNumbers = [];
        for (let i = 0; i < 4; i++) {
            let start = i * 3;
            let numStr = digitsStr.substring(start, start + 3);
            threeDigitNumbers.push(parseInt(numStr, 10));
        }
      
        let nums = [];
        for (let i = 0; i <= 9; i += 3) {
            let triplet = digitsStr.substr(i, 3);
            nums.push(parseInt(triplet, 10));
        }

        let a1 = nums[0]; 
        let b1 = nums[1]; 
        let c1 = nums[2]; 
        let d1 = nums[3]; 
        let operation1 = '+';
        let operation2 = '*';
        let result2;
        let sum = a1 + b1;     
        let product = sum * c1; 
        result2 = product + d1;  
        alert(`Задание 2: Результат выражения (${a1} + ${b1}) * ${c1} + ${d1} = ${result2}`);

        let lettersString = selectedLetters.join('');
        let container = document.getElementById('resultContainer');
        container.innerHTML = `<p><strong>Задание 3:</strong> Строка из букв: ${lettersString}</p>`;
        let a = 2, b = 3, c = 4, d = 10, e = 2, f = 5;
        
        let userConfirmed = confirm("Выберите: Да — вычислить y, Нет — вычислить f");
        
        let result4;
        let expressionName = "";
        if (userConfirmed) {
            result4 = Math.pow(a + b, 2) / c;
            expressionName = "y = (a+b)² / c";
        } else {
            let denominator = f - e / 2;
            if (denominator === 0) {
                result4 = "Деление на ноль";
            } else {
                result4 = d / denominator;
            }
            expressionName = "f = d / (f - e/2)";
        }
        
        document.write(`<p><strong>Задание 4:</strong> Вы выбрали ${userConfirmed ? "Да" : "Нет"}. ${expressionName} = ${result4}</p>`);
        
        console.log("Задание 4 результат:", result4);