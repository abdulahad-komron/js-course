//1
// let age = 81;
// let proverca = age >= 18 ? "Adult":
//        age >=80 ? "murd": "Minor";
// console.log(proverca);

//2
// let number = 1;
// let a = number > 0 ? "Positive" : "Negative";
// console.log(a);

//3
// let number = 8;
// let otvet = number % 2 == 0 ? "Even" : "Odd";
// console.log(otvet);

//4
// let score = 1000;
// let f = score >= 50 && score<=100  ? "Passed":
// score > 100 ? "no" : "Failed";
// console.log(f);

//5
// let a = 1;
// let b = 5;
// let k = a > b ? "A is bigger" : b > a ? "B is bigger" : "Equal";
// console.log(k);

//6
// let temperature = 3;
// let Temperature = temperature > 25 ? "Hot" : "Cold";
// console.log(Temperature);

//7
// let day = new Date().getDay();
// switch (day) {
//     case 1:
//         console.log("Monday");
//         break;

//     case 2:
//         console.log("Tuesday");
//         break;

//     case 3:
//         console.log("Wednesday");
//         break;

//     case 4:
//         console.log("Thursday");
//         break;

//     case 5:
//         console.log("Friday");
//         break;

//     default:
//         console.log("Invalid day");
// }

//8
// let number = 51;
// let Number  = number >= 10 && number <= 50 ? "Inside" : "Outside";
// console.log(Number);

//9
// let username = "admin";
// let password = "12345";
// let a =
//   username === "admin" && password === "1235"
//     ? "Login successful"
//     : "Wrong username or password";
// console.log(a);

//10
// let score = 100;
// if (score>=90) {
//   console.log("A");
// } else if (score >= 80) {
//   console.log("B");
// } else if (score >= 70) {
//   console.log("C");
// } else if (score >= 50) {
//   console.log("D");
// } else if (score >= 1) {
//   console.log("F");
// } else {
//   score > 100 || score < 0;
//   console.log("Invalid score");
// }

//11
// let a = 30;
// let b = 20;
// let c = 10;

// if (a === b && b === c) {
//     console.log("All numbers are equal");
// }
// else if (a >= b && a >= c) {
//     console.log("a");
// }
// else if (b >= a && b >= c) {
//     console.log("d");
// }
// else {
//     console.log("c");
// }

//12
// let age = 20;
// let hasTicket = false;
// let a = age >= 18 && hasTicket === true? "Access granted": "Access denied";
// console.log(a);

//13
// let a = 5;
// let b = 1;
// let operator = "+";

// switch (operator) {
//     case "+":
//         console.log(a + b);
//         break;

//     case "-":
//         console.log(a - b);
//         break;

//     case "*":
//         console.log(a * b);
//         break;

//     case "/":
//         console.log(a / b);
//         break;

//     default:
//         console.log("Неверный оператор");
// }

//14
// let hour = 43;
// if  (hour >= 6 && hour <= 11) {
//     console.log("Good morning");
// }
// else if (hour >= 12 && hour <= 17) {
//     console.log("Good afternoon");
// }
// else if (hour >= 18 && hour <= 21) {
//     console.log("Good evening");
// }
// else if (hour >= 22 && hour <= 23.59) {
//     console.log("Good night");
// }
// else {
//     (hour < 0 || hour > 24)
//     console.log("Invalid hour");
//}

//15
// let year = 2024;
// if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
//     console.log("Leap year");
// } else {
//     console.log("Not a leap year");
// }

//16
// let price = 1200;
// let discount;

// if (price >= 1000) {
//     discount = 20;
// }
// else if (price >= 500) {
//     discount = 10;
// }
// else {
//     discount = 0;
// }
// let result = price - (price * discount / 100);
// console.log(result);

//17
// let a = 5;
// let b = 6;
// let c = 7;

//18
// let username = "admin";
// let password = "123456789";
// let isBlocked = false;

// if (isBlocked === true) {
//     console.log("Account blocked");
// }
// else if (username !== "admin") {
//     console.log("Wrong username");
// }
// else if (password !== "123456789"  ) {
//     console.log("Password too short");
// }
// else{
//     console.log("Welcome admin");

// }

//19
// let grade = "A";
// switch (grade) {
//   case "A":
//     console.log("Excellent");
//     break;
//   case "B":
//     console.log("Very good");
//     break;
//   case "C":
//     console.log("Very good");
//     break;
//   case "D":
//     console.log("Very good");
//     break;
//   case "F":
//     console.log("Very good");
//     break;
//      default:
//        console.log("Invalid day");

// }

//20
// let product = "phone";
// let balance = 500;
// let isAvailable = true;

// if (isAvailable === false) {
//   console.log("Product unavailable");
// } else if (balance < 500) {
//   console.log("Not enough money");
// } else if (product !== "phone") {
//   console.log("Unknown product");
// } else {
//   console.log("Purchase successful");
// }
