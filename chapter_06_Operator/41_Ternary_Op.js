// let rajkumar_age = 18;
// let rj_will_go_to_goa = rajkumar_age > 18 ? "RJ will go to goa" : "RJ will not go to goa";
// console.log(rj_will_go_to_goa);

// let a = 10;
// a += 10;
// // a = - 10;

// let actualStatusCode = 200;
// let expectedStatusCode = 200;
// let testResults = actualStatusCode === expectedStatusCode ? "Test Passed" : "Test Failed";
// console.log(testResults); // Test Passed

// let environment = "staging ";
// let baseurl = environment === "production" ? "https://api.production.com" : "https://api.staging.com";
// console.log(baseurl); // https://api.staging.com   


// let isCI = true;
// let browserMode = isCI ? "headless" : "headed";
// console.log("Launching browser in :", browserMode, "mode"); // headless

// let responseTime = 1200; //ms
// let sla = 1000; //ms
// let slaStatus = responseTime <= sla ? "within SLA" : "SLA Breached";
// console.log('Response time is :" ${responseTime}ms -  ${slaStatus}'); // Response time is : 1200 ms and it is  SLA Breached


// let condition = true;
// let isSKMale = condition ? true : false;
// console.log(isSKMale); // true  

// let temp = 35;
// let feel = (temp >= 40) ? "extremely hot" :
//     (temp >= 35) ? "hot" :
//         (temp >= 20) ? "warm" :
//             (temp >= 10) ? "cool" : "cold";
// console.log("Temperature:", temp, "| Feel :", feel);

// Maximum number between two numbers, okay, by using the ternary operator

let a = 30, b = 20;
let max = (a > b) ? a : b;
console.log(max);  // Output: 30

// And maximum between the three numbers also by using turnery over 
let a = 100, b = 125, c = 150;
let max = (a > b) ? ((a > c) ? a : c) : ((b > c) ? b : c);
console.log(max);  // Output: 150

let a = 5;
console.log(a++ + ++a - --a + a-- + ++a);
// 5 + 7 - 6 + 6 + 6 = 18 output ->18
console.log(a);
//Output -> 6
