//condition

// let cooler = 3
   
// if(cooler > 3 ){
//     return console.log("ov xurdan");
// }
// else{
//     return console.log("pr kadan")
// }


// let year = 2010
// if(year % 4 == 0){
//     console.log("leap year");
// }
// else{
//     console.log("not leap year");   
// }



//1
// let age = 18
// if (age >= 18){
//     console.log("Совершеннолетний");
// }
// else{
//     console.log("Несовершеннолетний");
// }


//2
// let number = 5
// if (number > 0){
//     console.log("Положительное число");
// }
// else{
//     console.log("Отрицательное число");
// }


//3
// let grade = 5
// if (grade >=5){
//     console.log("Сдал");
// }
// else{
//     console.log("Не сдал");
// }



//4
// let temperature = 25
// if (temperature >= 25){
//     console.log("Жарко");
// }
// else{
//     console.log("Холодно");
// }


//5
// let password = "12345"
// if (password == "12345"){
//     console.log("Доступ разрешён");
// }
// else{
//     console.log("Пароль неверный");
// }

//6
// let balance = 1000
// if (balance >= 1000){
//     console.log("Можно купить");
// }
// else{
//     console.log("Недостаточно денег");
// }


//7
// let number = 10
// if (number % 2 == 0){
//     console.log("Четное");
// }   
// else{
//     console.log("Нечетное");
// }



//8
// let speed = 80
// if (speed > 60){
//     console.log("Слишком быстро");
// }
// else{
//     console.log("Нормальная скорость");
// }


//9
// let water = 50
// if (water < 50){
//     console.log("Недостаточно воды");
// }
// else{
//     console.log("Достаточно воды");
// }



//10
// let money = 5000
// let price = 4000
// if (money >= price){
//     console.log("Можно купить");
// }

// else {
//     console.log("Недостаточно денег");
// }




//1
// let score = 0
// if (score >= 90){
//     console.log("Отлично-A+");
// }
// else if (score >= 80){
//     console.log("Хорошо-A");
// }
// else if (score >= 60){
//     console.log("Удовлетворительно-C");
// }
// else if (score >= 50){
//     console.log("Неудовлетворительно-D");
// }
// else{
//     console.log("Плохо-F");
// }

//2
// let balance = 5000;
// let withdraw = 3000;
// let pin = 1234;
// if (pin < 1235) {
//     console.log("Неверный пин-код");
// }
// else {
//     if (withdraw <= balance) {
//         console.log("Вы можете снять деньги");
//     }
//     else if (balance >= withdraw) {
//         console.log("Операция успешна");
//     }
//     else {
//         console.log("Недостаточно средств на счете");
//     }
// }



//3
// let money = 1500;
// let price = 1200;
// let delivery = 100;
// let discount = 200;

// if (price < 0 || delivery < 0) {
//     console.log("Ошибка цены");
// } else if (discount > price) {
//     console.log("Неверная скидка");
// } else if (money >= price - discount + delivery) {
//     console.log("Покупка успешна");
// } else {
//     console.log("Недостаточно денег");
// }

// console.log(price - discount + delivery);

//4
// let username = "admin";
// let password = "12345";
// let enteredUsername = "admin";
// let enteredPassword = "12345";
// let isBlocked = false;
// if (isBlocked) {
//     console.log("Аккаунт заблокирован");
// }
// else if (enteredUsername === username && enteredPassword === password) {
//     console.log("Вход выполнен успешно");
// }
// else if (enteredUsername !== username) {
//     console.log("Неверное имя пользователя");
// }
// else {
//     console.log("Неверный пароль");
// }