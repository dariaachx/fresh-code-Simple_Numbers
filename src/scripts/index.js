'use strict'


// i и j начинаются с 2, это первое простое число 
outside: for (let i = 2; i <= 100; i++) {
    // j < i, если j = i будет неправильный вывод
    for (let j = 2; j < i; j++) {
        if (i % j === 0) continue outside;
    }
    // выводим не сумму, j + i. делаем проверку if
    console.log(i); 
}