//1
// let age = 990;

// if (age >= 18) {
//     console.log("Взрослый");
// } else {
//     console.log("Несовершеннолетний");
// }

//2
// let number = -78;

// if (number > 0) {
//     console.log("Положительное");
// } else if (number < 0) {
//     console.log("Отрицательное");
// } else {
//     console.log("Ноль");
// }

//3
// let number = 728363;

// if (number % 2 === 0 ) {
//     console.log("Чётное");
// } else {
//     console.log("Нечётное");
// }

//4
// let temperature = 30;

// if (temperature >= 30) {
//     console.log("Очень жарко");
// } else if (temperature >= 20 && temperature <= 30) {
//     console.log("Тепло");
// } else {
//     console.log("Холодно");
// }

//5
// let password = 12345;
// let correctPassword = "12345";

// if (password === correctPassword) {
//     console.log("Доступ разрешён");
// } else {
//     console.log("Неверный пароль");
// }

//6
// let a = '200';
// let b = 200;

// if (a > b) {
//     console.log(a);
// } else if (b > a) {
//     console.log(b);
// } else {
//     console.log("Числа равны");
// }

//7
// let score = 'gy';

// if (score < 0 || score > 100) {
//     console.log("Неверная оценка");
// } else if (score >= 90) {
//     console.log("Отлично");
// } else if (score >= 70) {
//     console.log("Хорошо");
// } else if (score >= 50) {
//     console.log("Удовлетворительно");
// } else {
//     console.log("Не сдал");
// }

//8
// let a = 19;
// let b = 100;
// let operator = "3rq";
// if (operator === "+") {
//     console.log(a + b);
// } else if (operator === "-") {
//     console.log(a - b);
// } else if (operator === "*") {
//     console.log(a * b);
// } else if (operator === "/") {
//     if (b === 0) {
//         console.log("На ноль делить нельзя");
//     } else {
//         console.log(a / b);
//     }
// } else {
//     console.log("Неизвестная операция");
// }

// //9
// let money = 5000;
// let price = 3500;
// let delivery = 200;
// let discount = 500;

// let total = price + delivery - discount;

// if (discount > price || price < 0) {
//     console.log("Ошибка цены");
// } else if (money >= total) {
//     console.log("Покупка успешна");
//     console.log("Итоговая стоимость:", total);
// } else {
//     console.log("Недостаточно денег");
//     console.log("Не хватает:", total - money);
// }

// // 10.
// let a = 5;
// let b = 5;
// let c = 5;

// if (a + b <= c || a + c <= b || b + c <= a) {
//     console.log("Треугольник не существует");
// } else if (a === b && b === c) {
//     console.log("Равносторонний");
// } else if (a === b && a === c && b === c) {
//     console.log("Равнобедренный");
// } else {
//     console.log("Разносторонний");
// }

// // 11
// let year = 2024;

// if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
//     console.log("Високосный");
// } else {
//     console.log("Невисокосный");
// }

// 12

// let username = "admin";
// let password = '12345';

// let enteredUsername = "admin";
// let enteredPassword = "12345";

// if (enteredUsername === username && enteredPassword === password) {
//     console.log("Добро пожаловать");
// } else if (enteredUsername !== username && enteredPassword !== password) {
//     console.log("Логин и пароль неверные");
// } else if (enteredUsername !== username) {
//     console.log("Неверный логин");
// } else {
//     console.log("Неверный пароль");
// }

//13

// let balance = 10000;
// let withdraw = 3000;
// let pin = 1234;
// let enteredPin = 1234;

// if (enteredPin !== pin) {
//     console.log("Неверный PIN");
// } else if (withdraw <= 0) {
//     console.log("Неверная сумма");
// } else if (withdraw > balance) {
//     console.log("Недостаточно денег");
// } else {
//     balance = balance - withdraw;
//     console.log("Остаток:", balance);
// }

// 14
// let age = 16;
// let hasTicket = true;
// let isBlocked = false;

// if (isBlocked) {
//     console.log("Доступ запрещён");
// } else if (age < 12) {
//     console.log("Необходим взрослый сопровождающий");
// } else if (hasTicket) {
//     console.log("Вход разрешён");
// } else {
//     console.log("Нет билета");
// }

//15
// let salary = "Free";
// let bonus = 'Nothing';
// let tax = 10;

// let total = salary + bonus;
// let finalSalary = total - (total * tax / 100);

// if (finalSalary < 2000) {
//     console.log("Низкая зарплата");
// } else if (finalSalary <= 5000) {
//     console.log("Средняя зарплата");
// } else {
//     console.log("Высокая зарплата");
// }

//16

// let orderPrice = 2500;
// let distance = 8;
// let isPremium = false;

// let delivery = 200;

// if (distance > 10) {
//   delivery = 500;
// } else if (orderPrice >= 3000 || isPremium) {
//   delivery = 0;
// }

// console.log("Итоговая стоимость:", orderPrice + delivery);

//17

// let math = 90;
// let english = 85;
// let programming = 95;

// let average = (math + english + programming) / 3;

// if (math < 50  english < 50 
//  programming < 50) {
//     console.log("Экзамен не сдан");
// } else if (math >= 90 && english >= 90 && programming >= 90) {
//     console.log("Отличник");
// } else if (average >= 70) {
//     console.log("Хороший результат");
// } else {
//     console.log("Нужно больше учиться");
// }

//18

// let totalPrice = 7000;
// let isStudent = true;
// let isMember = false;

// let discount = 0;

// if (totalPrice >= 5000) {
//     discount = discount + 10;
// }

// if (isStudent) {
//     discount = discount + 5;
// }

// if (isMember) {
//     discount = discount + 7;
// }

// if (discount > 20) {
//     discount = 20;
// }

// let finalPrice = totalPrice - (totalPrice * discount / 100);

// console.log("Скидка:", discount + "%");
// console.log("Итоговая стоимость:", finalPrice);

//19
// let hour = 15;

// if (hour < 0 || hour > 23) {
//     console.log("Неверное время");
// } else if (hour >= 5 && hour <= 11) {
//     console.log("Утро");
// } else if (hour >= 12 && hour <= 16) {
//     console.log("День");
// } else if (hour >= 17 && hour <= 20) {
//     console.log("Вечер");
// } else {
//     console.log("Ночь");
// }

// if (hour >= 8 && hour <= 18) {
//     console.log("Рабочее время");
// }

// 20

// let money = 5000;
// let phonePrice = 4200;
// let storage = 512;
// let phoneColor = "Orange";
// let isAvailable = true;
// let isBlocked = false;
// if (isAvailable === false) {
//     console.log("Телефон отсутствует");
// } else if (isBlocked === true) {
//     console.log("Покупка запрещена");
// } else if (money < phonePrice) {
//     console.log("Недостаточно денег");
// } else if (storage !== 512) {
//     console.log("Неверная версия телефона");
// } else if (phoneColor !== "Orange") {
//     console.log("Неверный цвет");
// } else {
//     console.log("iPhone успешно куплен!");
//     console.log("Остаток денег:", money - phonePrice);
// }
